// @vitest-environment jsdom
import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { MemoryRouter } from "react-router-dom";
import { SonhoContext, type SonhoContextType } from "../context/SonhoContext";
import Formulario from "../components/forms";

describe("Teste do Formulário de Criação", () => {
  it("Deve preencher os campos e chamar a função criarSonho", () => {
    // criando um mock da função criarSonho pra saber se ela foi chamada
    const criarSonhoMock = vi.fn();

    // mockando o contexto inteiro pq o formulario precisa dele pra funcionar
    const contextoMock: SonhoContextType = {
      sonhos: [],
      criarSonho: criarSonhoMock,
      editarSonho: vi.fn(),
      excluirSonho: vi.fn(),
      favoritarSonho: vi.fn(),
      arquivarSonho: vi.fn(),
    };

    render(
      <SonhoContext.Provider value={contextoMock}>
        <MemoryRouter>
          <Formulario modo="novo" />
        </MemoryRouter>
      </SonhoContext.Provider>
    );

    // preenchendo o titulo e a descricao
    fireEvent.change(screen.getByLabelText("Título do Sonho"), {
      target: { value: "Sonho Teste Formulario" },
    });
    fireEvent.change(screen.getByLabelText("Descrição Detalhada"), {
      target: { value: "Estava testando o input de texto..." },
    });

    // mudando o nivel de absurdo e impacto
    fireEvent.change(screen.getByLabelText("Nível de absurdo"), {
      target: { value: "5" },
    });
    fireEvent.change(screen.getByLabelText("Impacto emocional"), {
      target: { value: "Eufórico" },
    });

    // testando adicionar uma categoria
    // primeiro seleciona a categoria no dropdown
    fireEvent.change(screen.getByDisplayValue("Selecione uma categoria..."), {
        target: { value: "Voar" }
    });
    
    // clica no botao de adicionar 
    fireEvent.click(screen.getByText("ADD"));
    
    // verifica se a categoria apareceu como badge
    expect(screen.getByText("Voar")).toBeInTheDocument();

    // seleciona qualidade
    fireEvent.click(screen.getByLabelText("Bom Sonho"));

    // submete o formulario
    const botaoSalvar = screen.getByText("SALVAR SONHO");
    fireEvent.click(botaoSalvar);

    expect(criarSonhoMock).toHaveBeenCalledTimes(1);
    
    // verificando se os dados passados batem com o que eu digitei
    // o expect.objectContaining verifica se essas propriedades estao dentro do objeto passado
    expect(criarSonhoMock).toHaveBeenCalledWith(
      expect.objectContaining({
        titulo: "Sonho Teste Formulario",
        descricao: "Estava testando o input de texto...",
        nivelAbsurdo: 5,
        impactoEmocional: "Eufórico",
        categorias: ["Voar"], // array com a categoria que eu adicionei
        qualidade: "bomSonho",
      })
    );
  });
});