import { Link } from "react-router-dom";

import {
  BiAbacus,         
  BiSolidCalendar,   
  BiHappy,          
  BiDizzy,          
  BiPencil,          
  BiTrash,           
  BiStar,            
  BiSolidStar,      
} from "react-icons/bi";

import type {
  SonhoPrivado,
  SonhoPublico,
} from "../../types";

/**
 * propriedades do CardSonho
 * flexível para ser usado tanto em listas públicas e privadas
 */
interface CardSonhoProps {
  sonho: SonhoPrivado | SonhoPublico;

  // rota para a página de detalhes
  linkDetalhes: string;

  // flags para controlar quais ações aparecem no card
  permitirEditar?: boolean;
  permitirExcluir?: boolean;
  permitirFavoritar?: boolean;

  // callbacks das ações
  onEditar?: () => void;
  onExcluir?: () => void;
  onFavoritar?: () => void;
}
const CardSonho = ({
  sonho,
  linkDetalhes,
  permitirEditar,
  permitirExcluir,
  permitirFavoritar,
  onEditar,
  onExcluir,
  onFavoritar,
}: CardSonhoProps) => {

  const dataFormatada = new Date(sonho.data).toLocaleDateString("pt-BR");

  return (
    // card inteiro é clicável, leva para os detalhes do sonho
    <Link to={linkDetalhes} className="text-decoration-none text-reset">

      <div className="card card-branco shadow-sm h-100 rounded-4 hover-card position-relative">
        <div className="card-body">

          {/* se for sonho público mostra a foto e o nome do autor */}
          {"autor" in sonho && sonho.autor && (
            <div className="d-flex align-items-center mb-3">
              <img
                src={sonho.autor.foto}
                alt={`Foto de ${sonho.autor.nome}`}
                className="rounded-circle me-2"
                style={{ width: 40, height: 40, objectFit: "cover" }}
              />
              <h6 className="mb-0">{sonho.autor.nome}</h6>
            </div>
          )}

          <h5 className="card-title mb-2">{sonho.titulo}</h5>

          <p className="small d-flex gap-3 mb-2 opacity-75">

            <span>
              <BiSolidCalendar className="me-1" />
              {dataFormatada}
            </span>

            {"nivelAbsurdo" in sonho && sonho.nivelAbsurdo !== undefined && (
              <span>
                <BiAbacus className="me-1" />
                Absurdo: {sonho.nivelAbsurdo}/5
              </span>
            )}
          </p>

          <p>{sonho.descricao}</p>

          {/* badge que indica se é bom sonho ou pesadelo */}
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

          {/* área de ações, só aparece se pelo menos uma permissão estiver ativa */}
          {(permitirEditar || permitirExcluir || permitirFavoritar) && (
            <div className="acoes-card">

              {/* botão de favoritar (somente para sonho privado) */}
              {permitirFavoritar && "isFavorito" in sonho && (
                <button
                  className="acao-icon favorita"
                  onClick={(e) => {
                    // evita abrir os detalhes ao clicar
                    e.preventDefault();
                    onFavoritar?.();
                  }}
                >
                  {sonho.isFavorito ? <BiSolidStar /> : <BiStar />}
                </button>
              )}

              {permitirEditar && (
                <button
                  className="acao-icon editar"
                  onClick={(e) => {
                    e.preventDefault();
                    onEditar?.();
                  }}
                >
                  <BiPencil />
                </button>
              )}

              {permitirExcluir && (
                <button
                  className="acao-icon excluir"
                  onClick={(e) => {
                    e.preventDefault();
                    onExcluir?.();
                  }}
                >
                  <BiTrash />
                </button>
              )}
            </div>
          )}

        </div>
      </div>
    </Link>
  );
};

export default CardSonho;