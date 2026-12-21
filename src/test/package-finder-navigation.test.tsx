import { describe, it, expect } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, useLocation } from "react-router-dom";
import PackageFinder from "@/components/home/PackageFinder";
import { finderPickFor } from "@/lib/finderHandoff";

function Destination() {
  const { pathname, search, hash } = useLocation();
  return <output data-testid="destination">{pathname}{search}{hash}</output>;
}

describe("See price & package", () => {
  it.each([
    {
      choices: ["SUV / crossover", "Paint protection film", "Gravel roads and mountain trips"],
      destination: "/paint-protection-film?ppf=suv&pkg=track-pack#pkg-track-pack",
    },
    {
      choices: ["Pickup truck", "Detailing", "Pet hair", "Interior only"],
      destination: "/detailing?size=truck&pkg=showroom&io=1#pkg-showroom",
    },
    {
      choices: ["Car / coupe", "Paint correction / ceramic coating", "White or silver", "Nothing, it's new or unprotected", "2 years"],
      destination: "/ceramic-coating?size=sedan&pkg=essential#pkg-essential",
    },
    {
      choices: ["3-row SUV / minivan", "Windshield protection film", "Lots of highway driving"],
      destination: "/windshield-ppf?pkg=fullsize#pricing",
    },
    {
      choices: ["Car / coupe", "Headlight restoration", "Headlights and fog lights"],
      destination: "/headlight-restoration?fog=1#pricing",
    },
    {
      choices: ["RV / trailer", "A little chalky or faded"],
      destination: "/rv-trailer?pkg=oxiseal&ft=25#pkg-oxiseal",
    },
  ])("shows $destination before booking", ({ choices, destination }) => {
    localStorage.clear();
    render(<MemoryRouter><PackageFinder /><Destination /></MemoryRouter>);
    const button = () => screen.getByRole("button", { name: "See price & package" });
    expect(button()).toBeDisabled();
    for (const name of choices) fireEvent.click(screen.getByRole("button", { name }));
    expect(button()).toBeEnabled();
    fireEvent.click(button());
    expect(screen.getByTestId("destination").textContent).toBe(destination);
    expect(finderPickFor(destination.split(/[?#]/)[0])?.rec.book).toBeTruthy();
  });
});
