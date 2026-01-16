import CardSonho from "../../components/CardSonho";
import { useSonhosPublicos } from "../../hooks/useSonhosPublicos";
import { useSonhosControl } from "../../hooks/useSonhosControl";
import ControlBar from "../../components/ControlBar";
import type { SonhoPublico } from "../../types";

/**
 * tela que lista os sonhos públicos disponíveis
 * permite busca, filtro e ordenação
 */
export default function SonhosPublicos() {
  // busca os sonhos públicos
  const { sonhos, loading, error } = useSonhosPublicos();

  // hook responsável por aplicar filtros e ordenação]
  const {
      filtros,
      setFiltros,
      ordenacao,
      setOrdenacao,
      sonhosProcessados,
    } = useSonhosControl<SonhoPublico>(sonhos);

  // carregamento
  if (loading) {
    return (
      <p className="text-center mt-4">
        Carregando sonhos públicos...
      </p>
    );
  }

  // erro
  if (error) {
    return (
      <p className="text-danger text-center mt-4">
        Erro ao carregar autores
      </p>
    );
  }

  return (
    <div className="container mt-4">
      {/* título da página */}
      <div className="d-flex flex-column flex-md-row align-items-md-center gap-4 mb-5">
        <div className="flex-grow-1">
          <h2 className="font-display text-uppercase display-4 mb-0">
            Sonhos Públicos
          </h2>
          <p className="text-muted mt-2 mb-0">
            Explore o inconsciente coletivo e descubra histórias surreais.
          </p>
        </div>
    </div>
    
    {/* barra de busca, filtros e ordenação */}
    <ControlBar
            filtros={filtros}
            setFiltros={setFiltros}
            ordenacao={ordenacao}
            setOrdenacao={setOrdenacao}
          />
          
    {/* lista de sonhos públicos após filtros e ordenação */}
    <div className="row g-3">
        {sonhosProcessados.map((sonho) => (
          <div key={sonho.id} className="col-md-4">
            <CardSonho
            sonho={sonho}
            linkDetalhes={`/sonhos-publicos/${sonho.id}`}/>
          </div>
        ))}
      </div>
    </div>
  );
}