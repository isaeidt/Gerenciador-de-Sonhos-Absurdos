import { useState, useMemo, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { FaPlus } from "react-icons/fa";
import { SonhoContext, type SonhoContextType } from "../../context/SonhoContext";
import { useSonhosControl } from "../../hooks/useSonhosControl";
import CardSonho from "../../components/CardSonho";
import ControlBar from "../../components/ControlBar";
import type { SonhoPrivado } from "../../types";

/**
 * tela principal de gerenciamento dos sonhos privados do usuário
 * permite criar, visualizar, editar, excluir, favoritar e arquivar sonhos
 * além de buscar, filtrar e ordenar
 */
export default function MeusSonhos() {
  // hook que fornece os sonhos privados e as ações relacionadas
  const { sonhos, excluirSonho, favoritarSonho } = useContext(SonhoContext) as SonhoContextType;

  // navegação
  const navigate = useNavigate();

  // estado pra saber qual aba esta ativa no momento
  const [filtroStatus, setFiltroStatus] = useState<'todos' | 'favoritos' | 'arquivados'>('todos');

  // useMemo pra filtrar a lista principal antes de passar pela busca
  const sonhosFiltradosPorStatus = useMemo(() => {
    return sonhos.filter((sonho) => {
      const isArquivado = !!sonho.isArquivado; 

      // se a aba for arquivados, mostra SÓ os arquivados
      if (filtroStatus === 'arquivados') {
        return isArquivado;
      }
      
      // para as outras abas, ESCONDE os arquivados
      if (isArquivado) return false;

      // se a aba for favoritos, filtra só quem tem isFavorito true
      if (filtroStatus === 'favoritos') {
        return sonho.isFavorito;
      }

      // se for todos, mostra tudo que não está arquivado
      return true;
    });
  }, [sonhos, filtroStatus]);

  // hook responsável por aplicar filtros, busca e ordenação
  const { filtros, setFiltros, ordenacao, setOrdenacao, sonhosProcessados } =
    useSonhosControl<SonhoPrivado>(sonhosFiltradosPorStatus);

  return (
    <div className="container mt-4">
      {/* título da página */}
      <div className="d-flex flex-column flex-md-row align-items-md-center gap-4 mb-4">
        <div className="flex-grow-1">
          <h2 className="font-display text-uppercase display-4 mb-0">
            Meus Sonhos
          </h2>
          <p className="text-muted mt-2 mb-0">
            Gerencie seu diário onírico e relembre suas aventuras noturnas.
          </p>
        </div>

        {/* botão para criar um novo sonho */}
        <button
          onClick={() => navigate("/novo-sonho")}
          className="botao-laranja btn btn-primary-custom btn-md d-inline-flex align-items-center gap-2 shadow"
        >
          <FaPlus />
          Criar Sonho
        </button>
      </div>

      {/* abas de navegação para alternar entre as listas */}
      <ul className="nav nav-pills mb-4 gap-2">
        <li className="nav-item">
          <button
            className={`nav-link rounded-pill px-4 ${filtroStatus === "todos" ? "active bg-dark" : "text-secondary bg-light"}`}
            onClick={() => setFiltroStatus("todos")}
          >
            Todos
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link rounded-pill px-4 ${filtroStatus === "favoritos" ? "active bg-warning text-dark" : "text-secondary bg-light"}`}
            onClick={() => setFiltroStatus("favoritos")}
          >
            Favoritos
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link rounded-pill px-4 ${filtroStatus === "arquivados" ? "active bg-secondary text-white" : "text-secondary bg-light"}`}
            onClick={() => setFiltroStatus("arquivados")}
          >
            Arquivados
          </button>
        </li>
      </ul>

      {/* barra de busca, filtros e ordenação */}
      <ControlBar
        filtros={filtros}
        setFiltros={setFiltros}
        ordenacao={ordenacao}
        setOrdenacao={setOrdenacao}
      />

      {/* lista de sonhos após aplicação de filtros e ordenação */}
      <div className="row g-3">
        {sonhosProcessados.map((sonho) => (
          <div key={sonho.id} className="col-md-4">
            <CardSonho
              sonho={sonho}
              linkDetalhes={`/detalhes/${sonho.id}`}
              permitirEditar
              permitirExcluir
              permitirFavoritar
              onEditar={() => navigate(`/editar/${sonho.id}`)}
              onExcluir={() => excluirSonho(sonho.id)}
              onFavoritar={() => favoritarSonho(sonho.id)}
            />
          </div>
        ))}
      </div>
    </div>
  );
}