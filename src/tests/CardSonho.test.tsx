// @vitest-environment jsdom
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import CardSonho from "../components/CardSonho";
import type { SonhoPrivado } from "../types";
import "@testing-library/jest-dom";

describe("Teste do Componente CardSonho", () => {
  // criei um mock de sonho pra ver se o card renderiza as infos certas
  const sonhoMock: SonhoPrivado = {
    id: "1",
    titulo: "Sonho de Teste",
    descricao: "Descrição do sonho de teste",
    data: new Date().toISOString(),
    nivelAbsurdo: 3,
    categorias: ["Teste"],
    impactoEmocional: "Neutro",
    qualidade: "bomSonho",
    isFavorito: false,
    isArquivado: false,
  };

  it("Deve renderizar o título e a descrição corretamente", () => {
    // usando memory router pq o card tem links dentro
    render(
      <MemoryRouter>
        <CardSonho 
          sonho={sonhoMock} 
          linkDetalhes="/detalhes/1" 
        />
      </MemoryRouter>
    );

    // verifica se o titulo apareceu na tela
    expect(screen.getByText("Sonho de Teste")).toBeInTheDocument();
    
    // verifica se a descricao apareceu
    expect(screen.getByText("Descrição do sonho de teste")).toBeInTheDocument();
  });

  it("Deve mostrar a badge de Bom Sonho", () => {
    render(
      <MemoryRouter>
        <CardSonho 
          sonho={sonhoMock} 
          linkDetalhes="/detalhes/1" 
        />
      </MemoryRouter>
    );

    // vendo se o texto da badge ta lá
    expect(screen.getByText("Bom sonho")).toBeInTheDocument();
  });
});