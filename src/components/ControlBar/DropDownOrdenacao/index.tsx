import { BiSort, BiCheck } from "react-icons/bi";
import type { OrdenacaoState } from "../../../types/filtros";

/**
 * cada opção combina:
 * - um critério (data ou nível de absurdo)
 * - uma direção (ascendente ou descendente)
 */
interface OpcaoOrdenacao {
  criterio: OrdenacaoState["criterio"];
  direcao: OrdenacaoState["direcao"];
  texto: string;
}

/**
 * dropdown específico para ordenação
 * o valor selecionado não é um valor simples, mas um objeto 
 * que define como os dados devem ser ordenados
 */
interface DropdownOrdenacaoProps {
  // texto que aparece no botão principal
  label: string;

  // estado atual da ordenação (critério + direção)
  value: OrdenacaoState;

  // lista de opções disponíveis de ordenação
  options: readonly OpcaoOrdenacao[];

  // função chamada quando uma opção é selecionada
  onChange: (ordenacao: OrdenacaoState) => void;
}

export default function DropdownOrdenacao({
  label,
  value,
  options,
  onChange,
}: DropdownOrdenacaoProps) {
  return (
    <div className="dropdown">

      {/* botão que abre o dropdown de ordenação */}
      <button
        type="button"
        className="form-select filtro-pill filtro-ordenar d-flex justify-content-between align-items-center"
        data-bs-toggle="dropdown"
      >
        <span className="d-flex align-items-center gap-2">
          <BiSort />
          {label}
        </span>
      </button>

      {/* lista de opções de ordenação */}
      <ul className="dropdown-menu w-100">
        {options.map((op) => {
          // verifica se esta opção é a ordenação ativa
          const ativo =
            value.criterio === op.criterio &&
            value.direcao === op.direcao;

          return (
            <li key={op.texto}>
              <button
                type="button"
                className={`dropdown-item d-flex justify-content-between ${
                  ativo ? "active" : ""
                }`}
                onClick={() =>
                  onChange({
                    criterio: op.criterio,
                    direcao: op.direcao,
                  })
                }
              >
                {op.texto}

                {/* icon exibido apenas na ordenação ativa */}
                {ativo && <BiCheck />}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
