import { useParams, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { SonhoContext, type SonhoContextType } from "../../context/SonhoContext";
import CardSonhoDetalhes from "../../components/CardSonhoDetalhes";

import {
  BiStar,
  BiSolidStar,
  BiPencil,
  BiTrash,
  BiArchiveIn,
  BiArchiveOut,
} from "react-icons/bi";

/**
 * tela responsável por exibir os detalhes de um sonho privado
 * o usuário pode visualizar, favoritar, editar, arquivar ou excluir o sonho
 */
export default function DetalhesSonhoPrivado() {
  // pega o id do sonho a partir da URL
  const { id } = useParams();

  // navegação
  const navigate = useNavigate();

  // hook que fornece os sonhos privados e as ações possíveis
  const { sonhos, favoritarSonho, excluirSonho, arquivarSonho } = useContext(SonhoContext) as SonhoContextType;

  // busca o sonho correspondente ao id da rota
  const sonho = sonhos.find((s) => s.id === id);

  // caso o sonho não exista, exibe mensagem de erro
  if (!sonho) {
    return (
      <div className="fundo-bege d-flex align-items-center justify-content-center">
        <p className="text-danger">Sonho não encontrado.</p>
      </div>
    );
  }

  return (
    <div className="container">
      {/* componente reutilizável que mostra os detalhes do sonho
        as ações extras são passadas via children
      */}
      <CardSonhoDetalhes
        sonho={sonho}
        onVoltar={() => navigate("/meus-sonhos")}
      >
        <div className="d-flex gap-3 flex-wrap">
          {/* botão de favoritar / desfavoritar */}
          <button
            className={`btn rounded-pill btn-hover-soft d-flex align-items-center gap-2 px-3 ${
              sonho.isFavorito ? "btn-warning" : "btn-outline-warning"
            }`}
            onClick={() => favoritarSonho(sonho.id)}
          >
            {sonho.isFavorito ? (
              <BiSolidStar size={18} />
            ) : (
              <BiStar size={18} />
            )}
            {sonho.isFavorito ? "Favorito" : "Favoritar"}
          </button>

          {/* botão de arquivar ou desarquivar dependendo do estado atual */}
          <button
            className="btn btn-outline-secondary rounded-pill btn-hover-soft d-flex align-items-center gap-2 px-3"
            onClick={() => {
              arquivarSonho(sonho.id);
              navigate("/meus-sonhos");
            }}
          >
            {/* muda o ícone e o texto dinamicamente */}
            {sonho.isArquivado ? (
              <BiArchiveOut size={18} />
            ) : (
              <BiArchiveIn size={18} />
            )}
            {sonho.isArquivado ? "Desarquivar" : "Arquivar"}
          </button>

          {/* botão de favoritar / desfavoritar */}
          <button
            className="btn btn-outline-secondary rounded-pill btn-hover-soft d-flex align-items-center gap-2 px-3"
            onClick={() => navigate(`/editar/${sonho.id}`)}
          >
            <BiPencil size={18} />
            Editar
          </button>

          {/* botão para excluir o sonho */}
          <button
            className="btn btn-outline-danger rounded-pill btn-hover-soft d-flex align-items-center gap-2 px-3"
            onClick={() => {
              excluirSonho(sonho.id);
              navigate("/meus-sonhos");
            }}
          >
            <BiTrash size={18} />
            Excluir
          </button>
        </div>
      </CardSonhoDetalhes>
    </div>
  );
}