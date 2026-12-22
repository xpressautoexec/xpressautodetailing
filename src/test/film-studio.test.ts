import { describe, expect, it } from "vitest";
import { hexShade, readShade } from "@/components/ppf/paint";
import { COLOUR_GUIDE } from "@/data/copy";
import { contactCustomer, contactStaff, contactKind } from "../../supabase/functions/_shared/templates";

describe("Colour PPF studio", () => {
  it.each([...COLOUR_GUIDE.options.map(o => o.hex), "#000000", "#ffffff", "#808080"])("keeps the chosen shade %s in the quote", hex => {
    expect(hexShade(readShade(hex))).toBe(hex.toUpperCase());
  });

  it("maps the wheel angle and centre to hue and saturation", () => {
    expect(hexShade({ hue: 120, saturation: 1, value: 1 })).toBe("#00FF00");
    expect(hexShade({ hue: 240, saturation: 0, value: 1 })).toBe("#FFFFFF");
  });
});

describe("Surface quotes", () => {
  it("keeps private photo links in the staff notification", () => {
    const rec = { form_type: "quote:residential-ppf", name: "Example", message: "One island", created_at: new Date().toISOString() };
    const url = "https://example.com/private/photo.jpg";
    const staff = contactStaff(rec, [{ url }]);
    expect(staff.html).toContain(url);
    expect(staff.subject).toContain("Surface film");
    const customer = contactCustomer(rec);
    expect(customer.html).not.toContain(url);
    expect(customer.html).toContain("first visit");
    expect(customer.html).toContain("measure anything in advance");
    expect(customer.html).not.toContain("vehicle details");
    expect(contactKind("quote:other")).toBe("quote");
  });
});
