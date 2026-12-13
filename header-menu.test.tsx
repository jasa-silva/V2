import { fireEvent, render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";

// The header is rendered without a router here, so only Link is stubbed: no other module in
// the header graph imports from @tanstack/react-router.
vi.mock("@tanstack/react-router", () => ({
  Link: ({ children, ...rest }: { children?: ReactNode } & Record<string, unknown>) => (
    <a {...rest}>{children}</a>
  ),
}));

const { Header } = await import("@/components/site/Header");

describe("menu móvel", () => {
  it("não mostra Agendar reunião dentro do painel de navegação", () => {
    render(<Header />);
    fireEvent.click(screen.getByLabelText("Abrir menu"));

    const menu = document.getElementById("menu-movel");
    expect(menu).not.toBeNull();
    expect(menu?.textContent).not.toContain("Agendar reunião");
    expect(menu?.textContent).toContain("Pedir proposta");
    expect(menu?.textContent).toContain("Recrutamento");
  });

  it("mantém Agendar reunião no cabeçalho", () => {
    render(<Header />);
    expect(document.querySelector("header")?.textContent).toContain("Agendar reunião");
  });
});
