// @vitest-environment jsdom
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import "@testing-library/jest-dom/vitest";
import NavBar from "../components/navbar";

describe("Teste da Navbar", () => {
  it("Deve renderizar o logo e os links de navegação", () => {
    render(
      <MemoryRouter>
        <NavBar />
      </MemoryRouter>
    );

    // conferindo se o nome do site ta lá
    expect(screen.getByText("Sonhos")).toBeInTheDocument();
    expect(screen.getByText("Absurdos")).toBeInTheDocument();

    // testando se os botoes do menu aparecem
    expect(screen.getByText("Home")).toBeInTheDocument();
    expect(screen.getByText("Meus Sonhos")).toBeInTheDocument();
    expect(screen.getByText("Sonhos Públicos")).toBeInTheDocument();
  });
});