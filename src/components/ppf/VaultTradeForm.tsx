import { useState, type FormEvent } from "react";
import { ArrowRight, Check } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { trackLead } from "@/lib/tracking";
import { VAULT } from "@/data/pricing";
import { NAP, VAULT_COPY as copy } from "@/data/copy";

const field = "mt-1.5 h-12 w-full rounded-lg border border-line bg-surface px-3 text-base font-normal text-ink focus:border-action focus:ring-1 focus:ring-action";
const contacts = [
  ["company", "Shop name", "organization"],
  ["name", "Contact name", "name"],
  ["email", "Work email", "email"],
  ["city", "City", "address-level2"],
];

export default function VaultTradeForm() {
  const [status, setStatus] = useState<"ready" | "sending" | "sent" | "error">("ready");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const data = new FormData(event.currentTarget);
    const read = (key: string) => String(data.get(key) ?? "").trim();
    const email = read("email");
    const formType = "vault-ppf-retailer";
    setStatus("sending");
    try {
      const { error } = await supabase.from("contact_submissions").insert({
        form_type: formType,
        company_name: read("company"),
        name: read("name"),
        email,
        message: [
          VAULT.name + " — retailer roll enquiry",
          "City: " + read("city"),
          "Rolls: " + read("rolls"),
          "Finish: " + read("finish"),
          "Application: " + read("method"),
          "Warranty: " + read("warranty"),
          read("notes"),
        ].filter(Boolean).join("\n"),
      });
      if (error) throw error;
    } catch {
      setStatus("error");
      return;
    }
    setStatus("sent");
    trackLead({ formType, email });
  }

  if (status === "sent") {
    return <p role="status" data-quote-form className="rounded-card bg-canvas p-8 text-xl text-ink"><Check className="mb-4 text-action" />{copy.received}</p>;
  }

  return (
    <form data-quote-form onSubmit={submit} className="rounded-card bg-canvas p-5 text-ink sm:p-8">
      <h3 className="mb-5 font-heading text-2xl font-bold">{copy.shopForm}</h3>
      <fieldset disabled={status === "sending"} className="grid min-w-0 gap-4 text-sm font-semibold sm:grid-cols-2">
        {contacts.map(([name, label, autoComplete]) => (
          <label key={name}>{label}
            <input required name={name} autoComplete={autoComplete} type={name === "email" ? "email" : "text"}
              pattern={name === "email" ? undefined : ".*\\S.*"} maxLength={180} className={field} />
          </label>
        ))}
        <label>Number of rolls
          <input required type="number" min="1" step="1" defaultValue="1" name="rolls" className={field} />
        </label>
        <label>Film
          <select name="finish" className={field}>
            <option>Help me choose</option>
            {VAULT.finishes.map(f => <option key={f}>{f}</option>)}
            <option>Multiple finishes</option>
          </select>
        </label>
        <label>Application
          <select name="method" className={field}><option>Either method</option><option>Dry apply</option><option>Wet apply</option></select>
        </label>
        <label>Warranty preference
          <select name="warranty" className={field}><option>Compare both</option><option>8 years</option><option>10 years</option></select>
        </label>
        <label className="sm:col-span-2">Colour, roll size or other details (optional)
          <textarea name="notes" className={field + " min-h-20 py-3"} maxLength={1500} />
        </label>
        {status === "error" && <p role="alert" className="text-destructive sm:col-span-2">{copy.failed} <a className="underline" href={NAP.emailHref}>{NAP.email}</a>.</p>}
        <button className="pill-action inline-flex min-h-12 items-center justify-center gap-3 bg-action text-primary-foreground hover:bg-ink disabled:opacity-60 sm:col-span-2">
          {status === "sending" ? "Sending…" : copy.tradeLabel}<ArrowRight size={18} aria-hidden="true" />
        </button>
      </fieldset>
      <p className="mt-3 text-center text-xs text-muted-ink">We use your details to reply to this request. <a href="/privacy-policy" className="underline">Privacy policy</a></p>
    </form>
  );
}
