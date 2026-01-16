import type { FiltrosState, NivelAbsurdoFiltro } from "../types/filtros";

// função genérica para atualizar qualquer campo dos filtros e evitar ter que repetir lógica
export function atualizarFiltro(
  prev: FiltrosState,
  name: keyof FiltrosState,
  value: string
): FiltrosState {
  return {
    ...prev,
    [name]:
      name === "nivelAbsurdo"
        ? (Number(value) as NivelAbsurdoFiltro)
        : value,
  };
}