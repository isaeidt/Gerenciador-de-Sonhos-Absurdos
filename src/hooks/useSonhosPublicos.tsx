import { SONHOS_PUBLICOS_FICTICIOS } from "../json/sonhosPublicos";
import { useFetchAutores } from "./useFetchAutores";
import type { SonhoPublico } from "../types";

export const useSonhosPublicos = () => {
  const { autores, loading, error } = useFetchAutores(
    SONHOS_PUBLICOS_FICTICIOS.length
  );

  const sonhos: SonhoPublico[] = SONHOS_PUBLICOS_FICTICIOS.map(
    (sonho, index) => ({
      id: `publico-${index}`,
      titulo: sonho.titulo,
      descricao: sonho.descricao,
      qualidade: sonho.qualidade,
      nivelAbsurdo: sonho.nivelAbsurdo,
      impactoEmocional: sonho.impactoEmocional,
      categorias: sonho.categorias ?? [], 
      data: new Date().toISOString(),
      autor: autores[index] ?? {
        nome: "Anônimo",
        foto: "https://via.placeholder.com/150",
      },
    })
  );

  return { sonhos, loading, error };
};
