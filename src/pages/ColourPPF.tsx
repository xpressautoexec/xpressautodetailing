import { useState } from "react";
import CustomFilmPage from "@/components/ppf/CustomFilmPage";
import ColourStudio from "@/components/ppf/ColourStudio";
import { initialDesign, shadeName, type Design } from "@/components/ppf/studio";
import { hexShade, readShade } from "@/components/ppf/paint";
import QuoteForm from "@/components/QuoteForm";
import { COLOUR_GUIDE } from "@/data/copy";
import { CUSTOM_FILM } from "@/data/pricing";

export default function ColourPPF() {
  const [selection, setSelection] = useState<Design>();
  const design = selection ?? initialDesign;
  const hex = hexShade(design.shade);
  const colour = shadeName(hex);
  const project = selection
    ? [CUSTOM_FILM.colour.name, colour, hex, design.finish, design.coverage].filter(Boolean).join(" · ")
    : CUSTOM_FILM.colour.name;

  return (
    <CustomFilmPage
      kind="colour"
      selected={selection ? [colour || hex] : []}
      onPick={label => {
        const option = COLOUR_GUIDE.options.find(item => item.label === label);
        if (option) setSelection({ ...design, shade: readShade(option.hex) });
        document.getElementById("colour-preview")?.scrollIntoView();
      }}
      controls={<ColourStudio design={design} update={setSelection} />}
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
