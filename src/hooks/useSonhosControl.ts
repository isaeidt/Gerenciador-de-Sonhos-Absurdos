import { useState, useMemo } from "react";
import type { SonhoBase } from "../types";
import type { FiltrosState, OrdenacaoState } from "../types/filtros";

// hook responsável pela lógica de filtro + ordenação dos sonhos
export function useSonhosControl<T extends SonhoBase>(sonhos: T[]) {
  const [filtros, setFiltros] = useState<FiltrosState>({
    textoBusca: "",
    qualidade: "todos",
    nivelAbsurdo: 0,
  });

  const [ordenacao, setOrdenacao] = useState<OrdenacaoState>({
    criterio: "data",
    direcao: "decres",
  });

  // processa a lista de sonhos só quando sonhos, filtros ou ordenação mudarem
  const sonhosProcessados = useMemo(() => {
    const lista = sonhos.filter((sonho) => {

      // confere se o texto buscado bate com título ou descrição
      const textoMatch =
        sonho.titulo.toLowerCase().includes(filtros.textoBusca.toLowerCase()) ||
        sonho.descricao
          .toLowerCase()
          .includes(filtros.textoBusca.toLowerCase());

      // filtra pela qualidade
      const qualidadeMatch =
        filtros.qualidade === "todos" ||
        sonho.qualidade === filtros.qualidade;

      // filtra pelo nível de absurdo
      const absurdoMatch =
        filtros.nivelAbsurdo === 0 ||
        sonho.nivelAbsurdo === filtros.nivelAbsurdo;

      return textoMatch && qualidadeMatch && absurdoMatch;
    });

    // ordena a lista já filtrada
    lista.sort((a, b) => {
      const fator = ordenacao.direcao === "cres" ? 1 : -1;

      if (ordenacao.criterio === "nivelAbsurdo") {
        return (a.nivelAbsurdo - b.nivelAbsurdo) * fator;
      }

      return (
        (new Date(a.data).getTime() - new Date(b.data).getTime()) * fator
      );
    });

    return lista;
  }, [sonhos, filtros, ordenacao]);

  return {
    filtros,
    setFiltros,
    ordenacao,
    setOrdenacao,
    sonhosProcessados,
  };
}
