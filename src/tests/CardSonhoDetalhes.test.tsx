// @vitest-environment jsdom
import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import CardSonhoDetalhes from "../components/CardSonhoDetalhes";
import type { SonhoPrivado } from "../types";

describe("Teste do CardSonhoDetalhes", () => {
  const sonhoDetalhadoMock: SonhoPrivado = {
    id: "99",
    titulo: "Sonho Detalhado",
    descricao: "Texto longo com detalhes...",
    data: new Date().toISOString(),
    nivelAbsurdo: 5,
    categorias: ["Terror", "Escuro"],
    impactoEmocional: "Assustado",
    qualidade: "pesadelo",
    isFavorito: true,
    isArquivado: false,
  };

  it("Deve exibir todas as informações do sonho", () => {
    const onVoltarMock = vi.fn();

    render(
      <CardSonhoDetalhes 
        sonho={sonhoDetalhadoMock} 
        onVoltar={onVoltarMock} 
      />
    );

    // conferindo se titulo e impacto aparecem
    expect(screen.getByText("Sonho Detalhado")).toBeInTheDocument();
    expect(screen.getByText("Assustado")).toBeInTheDocument();
    
    // vendo se renderizou as categorias certinho
    expect(screen.getByText("Terror")).toBeInTheDocument();
    expect(screen.getByText("Escuro")).toBeInTheDocument();
  });

  it("Deve chamar a função de voltar ao clicar no botão", () => {
    const onVoltarMock = vi.fn();

    render(
      <CardSonhoDetalhes 
        sonho={sonhoDetalhadoMock} 
        onVoltar={onVoltarMock} 
      />
    );

    // clica no botao de voltar
    fireEvent.click(screen.getByText("Voltar"));

    // verifica se a funcao foi chamada mesmo
    expect(onVoltarMock).toHaveBeenCalledTimes(1);
  });
});