import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import CustomFilmPage from "@/components/ppf/CustomFilmPage";
import { NAP } from "@/data/copy";
import { CUSTOM_FILM } from "@/data/pricing";
import { supabase } from "@/integrations/supabase/client";
import { trackLead } from "@/lib/tracking";

const input = "mt-2 block min-h-12 w-full rounded-lg border border-line bg-canvas px-3 py-2 text-base font-normal focus:border-action focus:ring-2 focus:ring-action/20";
const formType = "quote:residential-ppf";

export default function ResidentialPPF() {
  const [surfaces, setSurfaces] = useState<string[]>([]);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const toggle = (label: string) => setSurfaces((list) =>
    list.includes(label) ? list.filter((item) => item !== label) : [...list, label],
  );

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
    const message = [
      CUSTOM_FILM.residential.name,
      `Area: ${field("city")}`,
      `Surfaces: ${surfaces.join(", ") || "See project details"}`,
      `Material: ${field("material") || "Unknown"}`,
      field("details"),
    ].join("\n");
    setStatus("sending");
    try {
      const { error } = await supabase.from("contact_submissions").insert({
        form_type: formType, name, email, phone: phone || null, message,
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
              We’ll follow up about the surface and measurements. To add photos, email {NAP.email} with the same name you used here.
            </p>
          </div>
        ) : (
          <form onSubmit={submit} className="grid gap-5 text-sm font-semibold text-ink" aria-label="Residential film quote">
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
            <label>Project details and rough measurements
              <textarea className={input} rows={4} name="details" maxLength={2000} required
                onChange={(e) => e.target.setCustomValidity(e.target.value.trim() ? "" : "Describe your project.")}
                placeholder="One island, 84 × 40 inches, one sink and two waterfall ends. Unsure of the finish." />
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
              {status === "sending" ? "Sending…" : "Get a quote"}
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
