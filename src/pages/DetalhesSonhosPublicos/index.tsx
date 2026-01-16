import { useParams, useNavigate } from "react-router-dom";
import { useSonhosPublicos } from "../../hooks/useSonhosPublicos";

import CardSonhoDetalhes from "../../components/CardSonhoDetalhes";
import type { SonhoPublico } from "../../types";

/**
 * tela responsável por exibir os detalhes de um sonho público
 * não possui ações de editar e excluir
 */
export default function DetalhesSonhoPublico() {
  // estado de carregamento
  const { id } = useParams();

  // navegação
  const navigate = useNavigate();

  // hook que busca sonhos públicos
  const { sonhos, loading, error } = useSonhosPublicos();

  // estado de carregamento
  if (loading) {
    return (
      <div className="fundo-bege d-flex align-items-center justify-content-center">
        <p className="texto-base">Carregando sonho público...</p>
      </div>
    );
  }

  // erro
  if (error) {
    return (
      <div className="fundo-bege d-flex align-items-center justify-content-center">
        <p className="text-danger">{error}</p>
      </div>
    );
  }

  // busca o sonho público pelo id
  const sonho: SonhoPublico | undefined =
    sonhos.find((s) => s.id === id);

  // caso o sonho não exista, exibe mensagem de erro
  if (!sonho) {
    return (
      <div className="fundo-bege d-flex align-items-center justify-content-center">
        <p className="text-danger">Sonho público não encontrado.</p>
      </div>
    );
  }

  return (
    <div className="container">
      <CardSonhoDetalhes
        sonho={sonho}
        onVoltar={() => navigate(-1)}
      />
    </div>
  );
}