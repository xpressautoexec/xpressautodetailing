import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Check, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BrandMark } from "@/components/ppf/brands/BrandBits";
import { quoteWith } from "@/lib/ppfPick";
import { FINDER_QUESTIONS, runFinder, type FinderAnswers } from "@/data/ppf-brands";
import { money } from "@/data/pricing";
import { trackEvent } from "@/lib/tracking";

const FINISH_LABEL: Record<string, string> = { gloss: "Clear gloss", enhanced: "Clear gloss", matte: "Matte", satin: "Satin", colour: "Colour PPF", specialty: "Specialty finish", unsure: "Unsure" };

const label = (q: string, id: string) => FINDER_QUESTIONS.find((x) => x.id === q)?.options.find((o) => o.id === id)?.label ?? id;
/** One line of the visitor's answers for whoever writes the quote. */
const summarise = (a: FinderAnswers) =>
  FINDER_QUESTIONS.map((q) => (a[q.id]?.length ? a[q.id].map((id) => label(q.id, id)).join(", ") : null))
    .filter(Boolean)
    .join("; ");

/** "Find your perfect PPF": seven short questions, then one or more recommended films with reasons. */
const FilmFinder = () => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<FinderAnswers>({});
  const done = step >= FINDER_QUESTIONS.length;
  const q = FINDER_QUESTIONS[Math.min(step, FINDER_QUESTIONS.length - 1)];
  const picked = answers[q.id] ?? [];

  const choose = (id: string) => {
    if (step === 0 && !Object.keys(answers).length) trackEvent("ppf_finder_start");
    if (q.multi) {
      setAnswers({ ...answers, [q.id]: picked.includes(id) ? picked.filter((p) => p !== id) : [...picked, id] });
      return;
    }
    const next = { ...answers, [q.id]: [id] };
    setAnswers(next);
    advance(next);
  };
  const advance = (a: FinderAnswers) => {
    const nextStep = step + 1;
    setStep(nextStep);
    if (nextStep >= FINDER_QUESTIONS.length) {
      const r = runFinder(a);
      trackEvent("ppf_finder_complete", {
        recommended: r.brands.map((b) => b.brand.id).join(","),
        products: r.brands.map((b) => b.product.id).join(","),
        alternative: r.alternative?.brand.id,
        coverage: r.coverage?.id,
        budget: a.budget?.[0],
        priorities: (a.matters ?? []).join(","),
      });
    }
  };
  const restart = () => {
    setAnswers({});
    setStep(0);
  };

  if (done) {
    const r = runFinder(answers);
    const finish = FINISH_LABEL[answers.finish?.[0] ?? "unsure"];
    const tie = r.brands.length > 1;
    return (
      <div className="rounded-card border border-line bg-surface p-6 sm:p-8" aria-live="polite">
        <p className="eyebrow">Your result</p>
        <h3 className="mt-2 font-heading text-2xl font-bold text-ink sm:text-3xl">
          {tie ? "Two films fit you equally well" : `We would start with ${r.brands[0].product.name}`}
        </h3>
        {r.coverage && (
          <p className="mt-3 text-[15px] text-ink-2">
            Coverage: <span className="font-semibold text-ink">{r.coverage.name}</span>
            {r.coverage.suggested ? ", our suggestion from how you drive." : ", as you chose."}
          </p>
        )}
        <div className={`mt-6 grid gap-5 ${tie ? "lg:grid-cols-2" : ""}`}>
          {r.brands.map(({ brand, product, reasons }) => (
            <div key={brand.id} className="rounded-card border border-line p-5 sm:p-6">
              <div className="flex h-8 items-center">
                <BrandMark id={brand.id} className="h-6" />
              </div>
              <p className="mt-4 font-heading text-xl font-bold text-ink">{product.name}</p>
              <p className="mt-1 text-[15px] leading-relaxed text-ink-2">{product.summary}</p>
              <ul className="mt-4 space-y-2 text-[15px] text-ink">
                {reasons.map((x) => (
                  <li key={x} className="flex gap-2.5">
                    <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-electric" aria-hidden />
                    <span>{x}</span>
                  </li>
                ))}
              </ul>
              <dl className="mt-4 space-y-2 border-t border-line pt-4 text-sm">
                <div>
                  <dt className="inline font-semibold text-ink">Warranty: </dt>
                  <dd className="inline text-ink-2">{product.warranty}</dd>
                </div>
                <div>
                  <dt className="inline font-semibold text-ink">Price: </dt>
                  <dd className="inline text-ink-2">
                    {brand.priced && r.suntekPrice && r.coverage
                      ? `${r.coverage.name} from ${money(r.suntekPrice)} before GST`
                      : "Quoted for your vehicle"}
                  </dd>
                </div>
                <div>
                  <dt className="inline font-semibold text-ink">Trade-off: </dt>
                  <dd className="inline text-ink-2">{brand.limits[0]}.</dd>
                </div>
              </dl>
              <Button
                variant="pill"
                className="mt-5"
                onClick={() => quoteWith(brand, "film_finder", { product: product.name, finish, coverage: r.coverage?.name, finder: summarise(answers) })}
              >
                Get my quote
              </Button>
            </div>
          ))}
        </div>
        {r.alternative && (
          <p className="mt-5 text-[15px] leading-relaxed text-ink-2">
            <span className="font-semibold text-ink">Also worth a look:</span> {r.alternative.product.name}. {r.alternative.brand.blurb}
          </p>
        )}
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-5 text-sm font-semibold">
          <Link to="/paint-protection-film#pricing" className="inline-flex items-center gap-1.5 text-action hover:underline hover:underline-offset-4">
            View coverage and prices <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
          <a href="#compare" className="text-action hover:underline hover:underline-offset-4">
            Compare these films
          </a>
          <button type="button" onClick={restart} className="inline-flex items-center gap-1.5 text-ink-2 hover:text-ink">
            <RotateCcw className="h-4 w-4" aria-hidden /> Start again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-card border border-line bg-surface p-6 sm:p-8">
      <div className="flex items-center justify-between gap-4">
        <p className="eyebrow">
          Question {step + 1} of {FINDER_QUESTIONS.length}
        </p>
        <div className="h-1.5 w-32 overflow-hidden rounded-full bg-line" role="progressbar" aria-valuemin={0} aria-valuemax={FINDER_QUESTIONS.length} aria-valuenow={step}>
          <div className="h-full bg-action transition-[width] duration-300 motion-reduce:transition-none" style={{ width: `${(step / FINDER_QUESTIONS.length) * 100}%` }} />
        </div>
      </div>
      <fieldset className="mt-4">
        <legend className="font-heading text-2xl font-bold text-ink">{q.title}</legend>
        {q.multi && <p className="mt-1 text-sm text-muted-ink">Pick as many as apply.</p>}
        <div className="mt-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {q.options.map((o) => {
            const on = picked.includes(o.id);
            return (
              <button
                key={o.id}
                type="button"
                aria-pressed={on}
                onClick={() => choose(o.id)}
                className={`min-h-[52px] rounded-lg border px-4 text-left text-[15px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric ${
                  on ? "border-action bg-action text-primary-foreground" : "border-line bg-surface text-ink hover:border-ink-2"
                }`}
              >
                {o.label}
              </button>
            );
          })}
        </div>
      </fieldset>
      <div className="mt-6 flex items-center justify-between">
        <button type="button" onClick={() => setStep(Math.max(0, step - 1))} disabled={step === 0} className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-ink-2 hover:text-ink disabled:opacity-40">
          <ArrowLeft className="h-4 w-4" aria-hidden /> Back
        </button>
        {q.multi ? (
          <Button variant="pill" onClick={() => advance(answers)}>
            Next <ArrowRight aria-hidden />
          </Button>
        ) : (
          <button type="button" onClick={() => advance(answers)} className="min-h-[44px] text-sm font-semibold text-ink-2 hover:text-ink">
            Skip
          </button>
        )}
      </div>
    </div>
  );
};

export default FilmFinder;
