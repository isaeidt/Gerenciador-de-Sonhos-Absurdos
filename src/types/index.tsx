export type NivelAbsurdo = 1 | 2 | 3 | 4 | 5;
export type ImpactoEmocional = 'Eufórico' | 'Confuso' | 'Assustado' | 'Neutro';
export type QualidadeSonho = 'pesadelo' | 'bomSonho';

export interface SonhoBase {
  id: string;
  titulo: string;
  descricao: string;
  data: string;
  nivelAbsurdo: NivelAbsurdo;
  categorias: string[];
  impactoEmocional: ImpactoEmocional;
  qualidade: QualidadeSonho;
}

export interface SonhoPrivado extends SonhoBase {
  isFavorito: boolean;
  isArquivado: boolean;
}

export interface AutorExterno {
  nome: string;
  foto: string;
}

export interface SonhoPublico extends SonhoBase {
  autor: AutorExterno;
}

export interface DadosDoFormulario {
  titulo: string;
  descricao: string;
  nivelAbsurdo: NivelAbsurdo;
  categorias: string[];
  impactoEmocional: ImpactoEmocional;
  qualidade: QualidadeSonho;
}

export const CATEGORIAS_POSSIVEIS = [
  "Flutuante",
  "Cores Vivas",
  "Diálogo Sem Sentido",
  "Perseguição Lenta",
  "Dentes Caindo",
  "Voar",
  "Animais Falantes",
  "Pesadelo",
  "Sonho Lúcido"
];