import type { OrdenacaoState } from "../types/filtros";

// função pra padronizar a criação do estado de ordenação
export function criarOrdenacao(
  criterio: OrdenacaoState["criterio"],
  direcao: OrdenacaoState["direcao"]
): OrdenacaoState {
  return { criterio, direcao };
}