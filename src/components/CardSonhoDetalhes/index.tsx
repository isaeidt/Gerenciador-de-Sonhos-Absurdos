import type { ReactNode } from "react";
import { BiHappy, BiDizzy, BiArrowBack } from "react-icons/bi";
import type { SonhoPrivado, SonhoPublico } from "../../types";

/**
 * card responsável por exibir os detalhes completos de um sonho
 * permite ações extras via children
 */
interface CardSonhoDetalhesProps {
  sonho: SonhoPrivado | SonhoPublico;
  onVoltar: () => void;
  children?: ReactNode;
}

export default function CardSonhoDetalhes({
  sonho,
  onVoltar,
  children,
}: CardSonhoDetalhesProps) {
  return (
    <div className="fundo-bege-arredondado">
      <div className="card card-branco shadow-sm card-detalhes-sonho">

        <h2 className="titulo-sonho mb-1">{sonho.titulo}</h2>

        <p className="text-muted mb-4">
          Criado em: {new Date(sonho.data).toLocaleString("pt-BR")}
        </p>

        {/* autor (se for público) */}
        {"autor" in sonho && (
          <div className="d-flex align-items-center mb-4">
            <img
              src={sonho.autor.foto}
              alt={sonho.autor.nome}
              className="rounded-circle me-2"
              style={{ width: 42, height: 42, objectFit: "cover" }}
            />
            <span className="texto-base fw-medium">
              {sonho.autor.nome}
            </span>
          </div>
        )}

        <h5 className="titulo-sonho">Descrição</h5>
        <p className="texto-base">{sonho.descricao}</p>

        <h5 className="titulo-sonho mt-3">Nível de Absurdo</h5>
        <p className="texto-base">{sonho.nivelAbsurdo} / 5</p>

        {sonho.categorias.length > 0 && (
          <>
            <h5 className="titulo-sonho mt-3">Categorias</h5>
            <div className="d-flex gap-2 flex-wrap">
              {sonho.categorias.map((categoria: string) => (
                <span
                  key={categoria}
                  className="badge badge-laranja"
                >
                  {categoria}
                </span>
              ))}
            </div>
          </>
        )}

        {sonho.impactoEmocional && (
          <>
            <h5 className="titulo-sonho mt-3">Impacto Emocional</h5>
            <p className="texto-base">{sonho.impactoEmocional}</p>
          </>
        )}

        <h5 className="titulo-sonho mt-3">Qualidade do Sonho</h5>
        <span
          className={`badge ${
            sonho.qualidade === "bomSonho"
              ? "badge-bom-sonho"
              : "badge-pesadelo"
          }`}
        >
          {sonho.qualidade === "bomSonho" ? (
            <>
              <BiHappy size={18} /> Bom sonho
            </>
          ) : (
            <>
              <BiDizzy size={18} /> Pesadelo
            </>
          )}
        </span>

        <hr className="my-4" />

        <div className="d-flex justify-content-between align-items-center flex-wrap gap-3">
          <button
            className="btn btn-outline-secondary rounded-pill btn-hover-soft d-flex align-items-center gap-2 px-3"
            onClick={onVoltar}
          >
            <BiArrowBack size={18} />
            Voltar
          </button>

          {/* botões extras renderizados dinamicamente */}
          {children}
        </div>

      </div>
    </div>
  );
}
