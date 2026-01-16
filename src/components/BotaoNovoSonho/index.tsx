import { FaPlus } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

/**
* usa o useNavigate para fazer a navegação
* de forma programática, sem precisar de um link
 */
export function BotaoNovoSonho() {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate("/novo-sonho")}
      className="botao-laranja btn btn-primary-custom btn-lg d-inline-flex align-items-center gap-2 hover-primario"
    >
      <FaPlus />
      Cadastrar novo sonho
    </button>
  );
}