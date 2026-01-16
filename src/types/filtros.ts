import type { QualidadeSonho, NivelAbsurdo } from "./index";

// define o tipo aceito pelo filtro de nível absurdo
export type NivelAbsurdoFiltro = 0 | NivelAbsurdo; // 0 representa todos

export interface FiltrosState {
  textoBusca: string;
  qualidade: QualidadeSonho | "todos"; // bom sonho, pesadelo ou todos
  nivelAbsurdo: NivelAbsurdoFiltro;
}

export type OrdenacaoCriterio = "data" | "nivelAbsurdo";
export type OrdenacaoDirecao = "cres" | "decres"; // crescente ou decrescente

export interface OrdenacaoState {
  criterio: OrdenacaoCriterio;
  direcao: OrdenacaoDirecao;
}