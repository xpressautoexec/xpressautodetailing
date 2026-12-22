import bmw from "@/assets/ppf/coverage-full.webp";
import audi from "@/assets/ppf/suv/coverage-full.webp";
import ford from "@/assets/ppf/truck/coverage-full.webp";
import ferrari from "@/assets/ppf/exotic/coverage-full.webp";
import { COLOUR_GUIDE } from "@/data/copy";
import { readShade, type Finish } from "./paint";

export const cars = [
  { name: "BMW M4", image: bmw, glass: "M126 60 Q166 19 188 18 Q233 13 288 17 L278 61 Z M27 114L33 95L60 109L52 119Z M151 110L237 94L246 99L225 117L174 122Z" },
  { name: "Audi RS Q8", image: audi, glass: "M119 68 Q145 41 164 31 Q222 22 269 27 L250 68Z M151 94L216 88L209 104L170 107Z M40 105L48 90L65 95L53 106Z" },
  { name: "Ford F-150", image: ford, glass: "M99 74 Q129 45 151 40 L217 39 L194 72Z M108 93L147 92L139 125L108 125Z M110 138L137 137L134 149L110 149Z" },
  { name: "Ferrari 458", image: ferrari, glass: "M123 72 Q168 21 266 35 L256 74Z M155 119L215 82L225 82L173 119Z M35 110L53 89L55 101Z" },
];

export const initialDesign = { shade: readShade("#861531"), finish: "Gloss" as Finish, coverage: "Discuss coverage" };
export type Design = typeof initialDesign;
export const swatches = [...COLOUR_GUIDE.options, { label: "Pearl white", hex: "#f5f4ed" }, { label: "Onyx", hex: "#20232b" }];

export const shadeName = (hex: string) => swatches.find(s => s.hex === hex.toLowerCase())?.label;
