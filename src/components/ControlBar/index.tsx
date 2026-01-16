import { FaSearch } from "react-icons/fa";
import { useMemo } from "react";
import DropdownFiltro from "./DropDownFiltro";
import DropdownOrdenacao from "./DropDownOrdenacao";
import type { FiltrosState, OrdenacaoState } from "../../types/filtros";
import { atualizarFiltro } from "../../utils/filtros";

// componente responsável pela interface de controle
interface ControlBarProps {
  filtros: FiltrosState;
  setFiltros: React.Dispatch<React.SetStateAction<FiltrosState>>;
  ordenacao: OrdenacaoState;
  setOrdenacao: React.Dispatch<React.SetStateAction<OrdenacaoState>>;
}

export default function ControlBar({
  filtros,
  setFiltros,
  ordenacao,
  setOrdenacao,
}: ControlBarProps) {

  // useMemo evita recalcular toda vez que o componente renderiza
  // texto do dropdown da qualidade do sonho
  const textoTipo = useMemo(() => {
    if (filtros.qualidade === "bomSonho") return "Bom sonho";
    if (filtros.qualidade === "pesadelo") return "Pesadelo";
    return "Qualidades";
  }, [filtros.qualidade]);

  // texto do dropdown de nível de absurdo
  const textoNivel = useMemo(() => {
    if (filtros.nivelAbsurdo === 0) return "Níveis absurdos";
    return `Absurdo ${filtros.nivelAbsurdo}`;
  }, [filtros.nivelAbsurdo]);

  // texto do dropdown de ordenação
  const textoOrdenacao = useMemo(() => {
    if (ordenacao.criterio === "data" && ordenacao.direcao === "decres")
      return "Data (mais recente)";
    if (ordenacao.criterio === "data" && ordenacao.direcao === "cres")
      return "Data (mais antiga)";
    if (ordenacao.criterio === "nivelAbsurdo" && ordenacao.direcao === "decres")
      return "Absurdo (maior)";
    return "Absurdo (menor)";
  }, [ordenacao]);

  /**
 * opções usadas pelos dropdowns de filtro e ordenação
 *
 * para separar os DADOS da INTERFACE
 * - o componente só renderiza os dropdowns
 * - as opções ficam definidas fora do JSX
 */
  const OPCOES_TIPO = [
    { valor: "todos", texto: "Qualidades" },
    { valor: "bomSonho", texto: "Bom sonho" },
    { valor: "pesadelo", texto: "Pesadelo" },
  ] as const;

  const OPCOES_NIVEL = [
    { valor: 0, texto: "Níveis absurdos" },
    { valor: 1, texto: "Absurdo 1" },
    { valor: 2, texto: "Absurdo 2" },
    { valor: 3, texto: "Absurdo 3" },
    { valor: 4, texto: "Absurdo 4" },
    { valor: 5, texto: "Absurdo 5" },
  ] as const;

  const OPCOES_ORDENACAO = [
    { criterio: "data", direcao: "decres", texto: "Data (mais recente)" },
    { criterio: "data", direcao: "cres", texto: "Data (mais antiga)" },
    { criterio: "nivelAbsurdo", direcao: "decres", texto: "Absurdo (maior)" },
    { criterio: "nivelAbsurdo", direcao: "cres", texto: "Absurdo (menor)" },
  ] as const;

  // renderização da barra de busca, filtros e ordenação
  return (
    <div className="busca-wrapper mb-4 p-3 rounded-4">
      <div className="mb-3">
        <div className="input-group busca-input rounded-pill overflow-hidden">
          <span className="input-group-text bg-transparent border-0 ps-3">
            <FaSearch className="text-muted" />
          </span>
          <input
            className="form-control border-0"
            placeholder="Buscar por título ou descrição..."
            value={filtros.textoBusca}
            onChange={(e) =>
              setFiltros((prev) => ({
                ...prev,
                textoBusca: e.target.value,
              }))
            }
          />
        </div>
      </div>

      {/*  área dos dropdowns */}
      <div className="d-flex flex-wrap gap-2 justify-content-between align-items-center">
        <div className="d-flex gap-2">
          
          {/*  filtro por qualidade */}
          <DropdownFiltro
            label={textoTipo}
            value={filtros.qualidade}
            options={OPCOES_TIPO}
            onChange={(valor) =>
              setFiltros((prev) =>
                atualizarFiltro(prev, "qualidade", String(valor))
              )
            }
          />

          {/*  filtro por nível de absurdo */}
          <DropdownFiltro
            label={textoNivel}
            value={filtros.nivelAbsurdo}
            options={OPCOES_NIVEL}
            onChange={(valor) =>
              setFiltros((prev) =>
                atualizarFiltro(prev, "nivelAbsurdo", String(valor))
              )
            }
          />
        </div>

        {/* ordenação */}
        <DropdownOrdenacao
          label={textoOrdenacao}
          value={ordenacao}
          options={OPCOES_ORDENACAO}
          onChange={setOrdenacao}
        />
      </div>
    </div>
  );
}
