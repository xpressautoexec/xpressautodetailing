import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { BRAND, FROM_CUSTOMER, FROM_LEADS, isRealEmail, sendEmail } from "../_shared/email.ts";
import { quoteCustomer, quoteStaff } from "../_shared/templates.ts";

/**
 * Emails each new quote request to support@ (photos attached and linked, signed links valid
 * 30 days) and sends the customer a branded confirmation. Called only by the quote_requests
 * insert trigger, which sends the shared vault secret.
 */

const TO = [BRAND.email];
const BUCKET = "quote-photos";
const LINK_TTL = 60 * 60 * 24 * 30;

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });

serve(async (req) => {
  if (req.method !== "POST") return json({ success: false }, 405);

  try {
    const provided = req.headers.get("x-notify-secret");
    const SUPABASE_URL = Deno.env.get("SUPABASE_URL");
    const SERVICE_ROLE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");
    if (!provided) return json({ success: false, error: "Unauthorized" }, 401);
    if (!SUPABASE_URL || !SERVICE_ROLE_KEY || !RESEND_API_KEY) {
      console.error("Missing env: SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY / RESEND_API_KEY");
      return json({ success: false, error: "Internal error" }, 500);
    }
    const auth = { apikey: SERVICE_ROLE_KEY, Authorization: `Bearer ${SERVICE_ROLE_KEY}`, "Content-Type": "application/json" };

    const secretRes = await fetch(`${SUPABASE_URL}/rest/v1/rpc/get_notify_contact_secret`, {
      method: "POST",
      headers: auth,
      body: "{}",
    });
    const expected = secretRes.ok ? await secretRes.json() : null;
    if (typeof expected !== "string" || !expected || provided !== expected) {
      return json({ success: false, error: "Unauthorized" }, 401);
    }

    const { record: r } = await req.json();
    if (!r?.id) return json({ success: false, error: "No record" }, 400);

    // Signed links for each photo.
    const paths: string[] = Array.isArray(r.photo_paths) ? r.photo_paths.slice(0, 6) : [];
    const photos: { name: string; url: string }[] = [];
    for (const p of paths) {
      const res = await fetch(
        `${SUPABASE_URL}/storage/v1/object/sign/${BUCKET}/${p.split("/").map(encodeURIComponent).join("/")}`,
        { method: "POST", headers: auth, body: JSON.stringify({ expiresIn: LINK_TTL }) },
      );
      if (!res.ok) {
        console.error("Sign failed", p, res.status, await res.text());
        continue;
      }
      const { signedURL } = await res.json();
      if (signedURL) photos.push({ name: p.split("/").pop() ?? "photo.jpg", url: `${SUPABASE_URL}/storage/v1${signedURL}` });
    }

    // Internal lead alert.
    const staff = quoteStaff(r, photos);
    const res = await sendEmail(RESEND_API_KEY, {
      from: FROM_LEADS,
      to: TO,
      reply_to: isRealEmail(r.email) ? r.email : undefined,
      subject: staff.subject,
      html: staff.html,
      attachments: photos.map((p) => ({ filename: p.name, path: p.url })),
    });

    // Customer confirmation. A failure here never blocks the internal lead email.
    let customerConfirmed = false;
    if (isRealEmail(r.email)) {
      const mail = quoteCustomer(r);
      const c = await sendEmail(RESEND_API_KEY, {
        from: FROM_CUSTOMER,
        to: [String(r.email)],
        reply_to: BRAND.email,
        subject: mail.subject,
        html: mail.html,
      });
      if (c.ok) customerConfirmed = true;
      else console.error(`Customer confirmation failed [${c.status}]:`, await c.text());
    }

    // Forward to Xpress Hub lead intake (best effort, 3 tries with backoff).
    // Never blocks or fails the existing Resend emails above.
    const HUB_URL = Deno.env.get("HUB_LEAD_INTAKE_URL")?.trim();
    const HUB_KEY = Deno.env.get("HUB_LEAD_INTAKE_KEY")?.trim();
    if (HUB_URL && HUB_KEY) {
      const services = Array.isArray(r.services) && r.services.length
        ? r.services.map(String)
        : r.need ? [String(r.need)] : [];
      const ymm = [r.vehicle_year, r.vehicle_make, r.vehicle_model].filter(Boolean).join(" ");
      const category = String(r.vehicle_category || r.vehicle_type || "").trim();
      const vehicle = [ymm, category].filter(Boolean).join(" ") || undefined;
      const clickIds: Record<string, string> = {};
      for (const k of ["gclid", "gbraid", "wbraid", "fbclid"] as const) {
        if (typeof r[k] === "string" && r[k].trim()) clickIds[k] = r[k].trim();
      }
      const extraAnswers: Record<string, unknown> = {};
      if (r.fleet_size) extraAnswers["Fleet size"] = r.fleet_size;
      if (r.vehicle_color) extraAnswers["Colour"] = r.vehicle_color;
      if (r.area) extraAnswers["Area"] = r.area;
      if (r.heard_from) extraAnswers["How they heard"] = r.heard_from;
      if (r.source) extraAnswers["Website form"] = r.source;
      if (r.referrer) extraAnswers["Referrer"] = r.referrer;

      const hubPayload = {
        source: "website_form",
        external_id: String(r.id),
        name: r.name || undefined,
        phone: r.phone || undefined,
        email: isRealEmail(r.email) ? String(r.email) : undefined,
        company_name: r.company_name || undefined,
        service: services.join(", ") || undefined,
        vehicle,
        rv_length: r.length_ft ?? undefined,
        timing: r.timing || undefined,
        preferred_contact: r.contact_pref || undefined,
        location: r.location_pref || undefined,
        message: r.notes || undefined,
        photos: photos.map((p) => p.url),
        utm_source: r.utm_source || undefined,
        utm_medium: r.utm_medium || undefined,
        utm_campaign: r.utm_campaign || undefined,
        click_ids: Object.keys(clickIds).length ? clickIds : undefined,
        landing_page: r.landing_page || r.page_url || r.page_path || undefined,
        consent_at: r.created_at || undefined,
        event_at: r.created_at || undefined,
        already_confirmed: customerConfirmed,
        extra_answers: Object.keys(extraAnswers).length ? extraAnswers : undefined,
      };

      const delays = [0, 500, 1500];
      for (let attempt = 0; attempt < delays.length; attempt++) {
        if (delays[attempt] > 0) await new Promise((resolve) => setTimeout(resolve, delays[attempt]));
        try {
          const hubRes = await fetch(HUB_URL, {
            method: "POST",
            headers: {
              Authorization: `Bearer ${HUB_KEY}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify(hubPayload),
            signal: AbortSignal.timeout(8000),
          });
          if (hubRes.ok || (hubRes.status >= 400 && hubRes.status < 500)) {
            if (!hubRes.ok) console.error(`Hub intake refused [${hubRes.status}]:`, await hubRes.text());
            break;
          }
          console.error(`Hub intake retry ${attempt + 1} failed [${hubRes.status}]`);
        } catch (hubErr) {
          console.error(`Hub intake retry ${attempt + 1} error:`, hubErr);
        }
      }
    }

    if (!res.ok) {
      console.error(`Resend error [${res.status}]:`, await res.text());
      return json({ success: false, error: "Notification failed" }, 500);
    }
    return json({ success: true });
  } catch (e) {
    console.error("notify-quote error:", e);
    return json({ success: false, error: "Internal error" }, 500);
  }
});
