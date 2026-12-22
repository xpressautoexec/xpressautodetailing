import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import CustomFilmPage from "@/components/ppf/CustomFilmPage";
import { QuotePhotos } from "@/components/QuotePhotos";
import { quoteId, shrink, useQuotePhotos } from "@/hooks/useQuotePhotos";
import { HOME_FILM_GUIDE, NAP } from "@/data/copy";
import { CUSTOM_FILM } from "@/data/pricing";
import { supabase } from "@/integrations/supabase/client";
import { trackLead } from "@/lib/tracking";

const input = "mt-2 block min-h-12 w-full rounded-lg border border-line bg-canvas px-3 py-2 text-base font-normal focus:border-action focus:ring-2 focus:ring-action/20";
const formType = "quote:residential-ppf";

export default function ResidentialPPF() {
  const picker = useQuotePhotos();
  const [uploadError, setUploadError] = useState("");
  const [progress, setProgress] = useState("");
  const [surfaces, setSurfaces] = useState<string[]>([]);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const toggle = (label: string) => setSurfaces((list) =>
    list.includes(label) ? list.filter((item) => item !== label) : [...list, label],
  );

  const commercial = surfaces.some((label) => HOME_FILM_GUIDE.options.some(o => o.commercial && o.label === label));

  // The vehicle quote table requires a vehicle type. Use the existing emailed
  // contact form for homes so no household gets recorded as a car or fleet.
  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;
    const form = new FormData(event.currentTarget);
    const field = (key: string) => String(form.get(key) ?? "").trim();
    const name = field("name");
    const email = field("email");
    const phone = field("phone");
    const company = field("company");
    const id = quoteId();
    const files: string[] = [];
    setStatus("sending");
    setUploadError("");
    try {
      for (const [i, photo] of picker.photos.entries()) {
        setProgress(`Uploading photo ${i + 1} of ${picker.photos.length}…`);
        const { blob, ext, type } = await shrink(photo.file);
        if (!/^(jpg|jpeg|png|webp|heic|heif)$/.test(ext)) throw new Error("Unsupported image");
        const file = `${i + 1}.${ext}`;
        const { error } = await supabase.storage.from("quote-photos").upload(`${id}/${file}`, blob, { contentType: type, upsert: false });
        if (error) throw error;
        files.push(file);
      }
    } catch {
      setUploadError(`Photo ${files.length + 1} couldn’t upload. Retry, replace it with a JPEG or remove it to send your request.`);
      setStatus("idle");
      return;
    }
    setProgress("Sending…");
    const message = [
      files.length && `Project photos: ${files.join(", ")}`,
      CUSTOM_FILM.residential.name,
      `Area: ${field("city")}`,
      `Surfaces: ${surfaces.join(", ") || "See project details"}`,
      `Material: ${field("material") || "Unknown"}`,
      field("outline") && `Rough size: ${field("outline")}`,
      field("details"),
    ].filter(Boolean).join("\n");
    try {
      const { error } = await supabase.from("contact_submissions").insert({
        id, company_name: company || null, form_type: formType, name, email, phone: phone || null, message,
      });
      if (error) throw error;
    } catch {
      setStatus("error");
      return;
    }
    setStatus("sent");
    trackLead({ formType, email, phone });
  };

  return (
    <CustomFilmPage kind="residential" selected={surfaces} onPick={toggle}>
      <div data-quote-form className="rounded-card border border-line bg-tint p-5 sm:p-8">
        {status === "sent" ? (
          <div role="status">
            <Check className="mb-3 h-8 w-8 text-action" aria-hidden="true" />
            <h3 className="text-2xl text-ink">We received your request.</h3>
            <p className="mt-3 text-base text-ink-2">
              We’ll contact you to arrange a first visit. We’ll check the surface and take all measurements then.
            </p>
          </div>
        ) : (
          <form onSubmit={submit} className="grid gap-5 text-sm font-semibold text-ink" aria-label="Residential and commercial film quote">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-base">{surfaces.join(", ") || "Tell us about your surfaces"}</p>
              <a className="text-action underline underline-offset-4" href="#guide">Edit surfaces</a>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <label>City or community
                <input className={input} name="city" autoComplete="address-level2" required pattern=".*\S.*" maxLength={100} />
              </label>
              <label>Surface material (optional)
                <input className={input} name="material" placeholder="Marble, quartz…" maxLength={120} />
              </label>
            </div>
            <label>Business name (optional)
              <input className={input} name="company" autoComplete="organization" maxLength={160} />
            </label>
            <label>What would you like covered?
              <textarea className={input} rows={3} name="details" maxLength={2000}
                placeholder={commercial ? "12 café tables and a bar top. We’re closed Mondays." : "A kitchen island with a sink and two waterfall ends."} />
            </label>
            <QuotePhotos picker={picker} disabled={status === "sending"} help="Show the whole surface, then an edge or cutout. For matching tables or desks, one example is enough." />
            {uploadError && <p role="alert" className="text-destructive">{uploadError}</p>}
            <label>Rough size (optional)
              <span className="mt-1 block font-normal text-ink-2">Skip this if you’re unsure. We take all measurements at our first visit.</span>
              <input className={input} name="outline" maxLength={180} placeholder="About 6 ft long, or seats four" />
            </label>
            <label>Full name
              <input className={input} name="name" autoComplete="name" required pattern=".*\S.*" maxLength={120} />
            </label>
            <div className="grid gap-4 sm:grid-cols-2">
              <label>Email
                <input className={input} type="email" name="email" autoComplete="email" required maxLength={255} />
              </label>
              <label>Phone (optional)
                <input className={input} type="tel" name="phone" autoComplete="tel" maxLength={30} />
              </label>
            </div>
            {status === "error" && (
              <p role="alert" className="text-destructive">
                We couldn’t send that. Please retry or <a href={NAP.emailHref} className="underline">email {NAP.email}</a>.
              </p>
            )}
            <button type="submit" className="pill-action bg-action text-primary-foreground hover:bg-ink disabled:opacity-60" disabled={status === "sending"}>
              {status === "sending" ? progress : "Get a quote"}
            </button>
            <p className="text-xs font-normal text-ink-2">
              By submitting, you agree to our <Link className="underline" to="/privacy-policy">Privacy Policy</Link>.
            </p>
          </form>
        )}
      </div>
    </CustomFilmPage>
  );
}
