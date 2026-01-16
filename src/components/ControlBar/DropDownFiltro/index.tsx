import { BiCheck } from "react-icons/bi";

/**
 * dropdown genérico reutilizável para filtros
 * usa generics para funcionar com strings e numbers
 */
interface DropdownFiltroProps<T extends string | number> {
  // texto que aparece no botão principal
  label: string;

  // valor atual selecionado
  value: T;

  // lista de opções disponíveis no dropdown
  options: readonly { valor: T; texto: string }[];

  // função chamada quando uma opção é selecionada
  onChange: (value: T) => void;
}

export default function DropdownFiltro<T extends string | number>({
  label,
  value,
  options,
  onChange,
}: DropdownFiltroProps<T>) {
  return (
    <div className="dropdown">
      <button
        type="button"
        className="form-select filtro-pill filtro-compacto d-flex justify-content-between align-items-center"
        data-bs-toggle="dropdown"
      >
        {label}
      </button>

      {/* lista de opções */}
      <ul className="dropdown-menu w-100">
        {options.map((op) => (
          <li key={op.valor}>
            <button
              type="button"
              className={`dropdown-item d-flex justify-content-between ${
                value === op.valor ? "active" : ""
              }`}
              onClick={() => onChange(op.valor)}
            >
              {op.texto}

              {/* icon aparece só na opção selecionada */}
              {value === op.valor && <BiCheck />}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
