import { useState } from "react";
import CustomFilmPage from "@/components/ppf/CustomFilmPage";
import QuoteForm from "@/components/QuoteForm";
import { CUSTOM_FILM } from "@/data/pricing";

export default function ColourPPF() {
  const [colour, setColour] = useState("");
  const [finish, setFinish] = useState("");
  const [coverage, setCoverage] = useState("");
  const project = [CUSTOM_FILM.colour.name, colour, finish, coverage].filter(Boolean).join(" · ");
  return (
    <CustomFilmPage
      kind="colour"
      selected={colour ? [colour] : []}
      onPick={(label) => setColour(label === colour ? "" : label)}
      controls={
        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          <label className="text-sm font-semibold text-ink">
            Preferred finish
            <select value={finish} onChange={(e) => setFinish(e.target.value)} className="mt-2 block h-12 w-full rounded-lg border border-line bg-canvas px-3 text-base">
              <option value="">Help me choose</option>
              <option>Gloss</option>
              <option>Satin</option>
              <option>Matte</option>
              <option>Metallic</option>
            </select>
          </label>
          <label className="text-sm font-semibold text-ink">
            Coverage
            <select value={coverage} onChange={(e) => setCoverage(e.target.value)} className="mt-2 block h-12 w-full rounded-lg border border-line bg-canvas px-3 text-base">
              <option value="">Discuss coverage</option>
              <option>Full exterior</option>
              <option>Accent panels</option>
            </select>
          </label>
        </div>
      }
    >
      <QuoteForm
        source="colour-ppf"
        project={project}
        defaultServices={["Paint Protection Film"]}
        defaultLocation="shop"
      />
    </CustomFilmPage>
  );
}
