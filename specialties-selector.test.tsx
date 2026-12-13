import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SpecialtiesSelector } from "@/components/site/SpecialtiesSelector";
import { SPECIALTIES } from "@/lib/site";

describe("seletor de especialidades", () => {
  it("seleciona Soldadura por defeito", () => {
    render(<SpecialtiesSelector />);
    expect(screen.getByRole("button", { name: "Soldadura" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getAllByRole("button").filter((button) => button.getAttribute("aria-pressed") === "true")).toHaveLength(1);
  });

  it.each(SPECIALTIES)("seleciona $area e apresenta o respetivo conteúdo e fotografia local", (item) => {
    render(<SpecialtiesSelector />);
    fireEvent.click(screen.getByRole("button", { name: item.area }));
    expect(screen.getAllByRole("button").filter((button) => button.getAttribute("aria-pressed") === "true")).toHaveLength(1);
    expect(screen.getByRole("button", { name: item.area })).toHaveAttribute("aria-pressed", "true");
    const panel = within(screen.getByRole("region", { name: item.area }));
    expect(panel.getByText(item.role, { exact: true })).toBeVisible();
    expect(panel.getByText(item.text, { exact: true })).toBeVisible();
    expect(panel.getByRole("img").getAttribute("src")).toMatch(/^\/images\/(naval|metalo|reparacao|civil)\.webp$/);
  });
});