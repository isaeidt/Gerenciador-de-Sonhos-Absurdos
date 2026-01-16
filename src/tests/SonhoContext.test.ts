// @vitest-environment jsdom 
// // usando isso para simular um navegador poder testar essas funções 
import { describe, it, expect, beforeEach } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useContext } from "react";
import { SonhoProvider, SonhoContext, type SonhoContextType } from "../context/SonhoContext";
import type {  DadosDoFormulario } from "../types";

// fiz esse hook só pro teste conseguir pegar o contexto 
const useTestContext = () => {
  return useContext(SonhoContext) as SonhoContextType;
}

describe("Teste do Contexto (SonhoContext)", () => {
    beforeEach(() => {
    window.localStorage.clear();
  });

  // dados simulados pra preencher o formulário
  const dadosFormulario: DadosDoFormulario = {
    titulo: "Sonho Maluco no Espaço",
    descricao: "Eu estava flutuando e comendo pizza",
    nivelAbsurdo: 5, 
    categorias: ["Flutuante", "Comida"],
    impactoEmocional: "Eufórico",
    qualidade: "bomSonho",
  };

  it("Deve adicionar um sonho e aumentar o tamanho do array", () => {
    const { result } = renderHook(() => useTestContext(), {
      wrapper: SonhoProvider,
    });
    expect(result.current.sonhos).toHaveLength(0);
    act(() => {
      result.current.criarSonho(dadosFormulario); //chama a funcao e usa o mock pra testar
    });
    expect(result.current.sonhos).toHaveLength(1);
    expect(result.current.sonhos[0].titulo).toBe("Sonho Maluco no Espaço");
    expect(result.current.sonhos[0].nivelAbsurdo).toBe(5); //repsostas esperadas
  });

  it("Deve alterar o status de favorito ", () => {
    const { result } = renderHook(() => useTestContext(), {
      wrapper: SonhoProvider,
    });
    act(() => {
      result.current.criarSonho(dadosFormulario);
    });
    const idReal = result.current.sonhos[0].id;
    act(() => {
      result.current.favoritarSonho(idReal);
    });
    expect(result.current.sonhos[0].isFavorito).toBe(true);
    act(() => {
      result.current.favoritarSonho(idReal);
    });
    expect(result.current.sonhos[0].isFavorito).toBe(false);
  });

  it("Deve remover um sonho da lista", () => {
    const { result } = renderHook(() => useTestContext(), {
      wrapper: SonhoProvider,
    });
    act(() => {
      result.current.criarSonho(dadosFormulario);
    });
    expect(result.current.sonhos).toHaveLength(1);
    const idReal = result.current.sonhos[0].id;
    act(() => {
      result.current.excluirSonho(idReal);
    });
    expect(result.current.sonhos).toHaveLength(0);
  });
});