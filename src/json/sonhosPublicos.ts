import type { QualidadeSonho, ImpactoEmocional, NivelAbsurdo } from '../types';
import { CATEGORIAS_POSSIVEIS } from "../types";

interface SonhoFicticioBase {
    titulo: string;
    descricao: string;
    nivelAbsurdo: NivelAbsurdo;
    qualidade: QualidadeSonho;
    impactoEmocional: ImpactoEmocional;
    categorias: string[];
}

export const SONHOS_PUBLICOS_FICTICIOS: SonhoFicticioBase[] = [
    { 
        titulo: 'A Convocação do Gato Falante', 
        descricao: 'O gato estava em cima de uma nuvem, me chamando para uma reunião secreta.', 
        nivelAbsurdo: 5 as NivelAbsurdo, 
        qualidade: 'bomSonho' as QualidadeSonho, 
        impactoEmocional: 'Eufórico' as ImpactoEmocional ,
        categorias: [
            CATEGORIAS_POSSIVEIS[6], 
            CATEGORIAS_POSSIVEIS[2],
          ],
    },
    { 
        titulo: 'Labirinto de Pasta de Dente', 
        descricao: 'Tentei achar a saída, mas tudo estava escorregadio e cheirava a menta. Foi um momento de pânico.', 
        nivelAbsurdo: 3 as NivelAbsurdo, 
        qualidade: 'pesadelo' as QualidadeSonho, 
        impactoEmocional: 'Confuso' as ImpactoEmocional,
        categorias: [
            CATEGORIAS_POSSIVEIS[3], 
            CATEGORIAS_POSSIVEIS[7], 
          ], 
    },
    { 
        titulo: 'A Bicicleta Aquática', 
        descricao: 'Descobri uma bicicleta que funciona embaixo d\'água, e fui debaixo do mar fazer entregas de pizza.', 
        nivelAbsurdo: 4 as NivelAbsurdo, 
        qualidade: 'bomSonho' as QualidadeSonho, 
        impactoEmocional: 'Neutro' as ImpactoEmocional,
        categorias: [
            CATEGORIAS_POSSIVEIS[5], 
            CATEGORIAS_POSSIVEIS[0], 
          ], 
    },
    { 
        titulo: 'O Grande Vazio Cinza', 
        descricao: 'Tudo estava cinza, sem som, e eu não conseguia me mexer. Um tédio assustador e uma sensação de aprisionamento.', 
        nivelAbsurdo: 1 as NivelAbsurdo, 
        qualidade: 'pesadelo' as QualidadeSonho, 
        impactoEmocional: 'Assustado' as ImpactoEmocional,
        categorias: [
            CATEGORIAS_POSSIVEIS[7], 
            CATEGORIAS_POSSIVEIS[1], 
          ], 
    },
    { 
        titulo: 'O Tribunal das Geladeiras', 
        descricao: 'Fui julgado por um grupo de geladeiras falantes que piscavam luzes e discutiam minha vida.', 
        nivelAbsurdo: 5 as NivelAbsurdo, 
        qualidade: 'bomSonho' as QualidadeSonho, 
        impactoEmocional: 'Confuso' as ImpactoEmocional,
        categorias: [
            CATEGORIAS_POSSIVEIS[6],
            CATEGORIAS_POSSIVEIS[2],
        ],
    },
    { 
        titulo: 'Queda Infinita em Câmara Lenta', 
        descricao: 'Eu caía lentamente por um vazio sem fim enquanto sentia meus dentes caírem.', 
        nivelAbsurdo: 4 as NivelAbsurdo, 
        qualidade: 'pesadelo' as QualidadeSonho, 
        impactoEmocional: 'Assustado' as ImpactoEmocional,
        categorias: [
            CATEGORIAS_POSSIVEIS[4],
            CATEGORIAS_POSSIVEIS[3],
        ],
    },
      
];