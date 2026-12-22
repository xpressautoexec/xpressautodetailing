import { describe, expect, it } from "vitest";
import { CAR_PPF, CAR_PPF_SIZES, VAULT, carPpfPrice, vaultPricing } from "@/data/pricing";
import { contactCustomer, contactStaff } from "../../supabase/functions/_shared/templates";
import { PROTECTION_LINKS, SEARCH_LINKS } from "@/data/navigation";

describe("The Vault PPF", () => {
  it("applies the package discount after the vehicle adjustment and leaves custom prices open", () => {
    for (const pkg of CAR_PPF) {
      for (const size of CAR_PPF_SIZES) {
        const prices = vaultPricing(pkg.price, size.id);
        if ("quoteOnly" in size) {
          expect(prices).toBeNull();
        } else {
          const full = carPpfPrice(pkg.price, size.id);
          expect(prices?.regular).toBe(full);
          expect(prices?.discounted).toBeCloseTo(full * 0.8, 2);
        }
      }
    }
  });

  it("keeps the page discoverable in search and the protection links", () => {
    for (const links of [SEARCH_LINKS, PROTECTION_LINKS]) {
      expect(links.some(item => item.href === VAULT.href)).toBe(true);
    }
  });

  it("routes shop enquiries without the general vehicle booking reply", () => {
    const lead = { form_type: "vault-ppf-retailer", name: "Test", company_name: "Sample shop", message: "Rolls: 3", created_at: new Date().toISOString() };
    const staff = contactStaff(lead);
    expect(staff.subject).toContain("The Vault PPF");
    expect(staff.subject).toContain(lead.company_name);
    const reply = contactCustomer(lead);
    expect(reply.html).toContain(lead.message);
    expect(reply.html).toContain("Roll pricing");
    expect(reply.html).not.toContain("Book online");
  });
});
