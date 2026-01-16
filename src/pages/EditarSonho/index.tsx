import { useParams, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { SonhoContext, type SonhoContextType } from "../../context/SonhoContext";
import Formulario from "../../components/forms";
import type { SonhoPrivado } from "../../types/index"; 

/**
 * tela responsável por editar um sonho existente
 * reutiliza o formulário preenchendo os dados iniciais
 */
export default function EditarSonho() {
  // id do sonho vindo da URL
  const { id } = useParams();

  // navegação programática
  const navigate = useNavigate();

  // hook que fornece os sonhos e a função de edição
  const { sonhos, editarSonho } = useContext(SonhoContext) as SonhoContextType;

  // busca o sonho que será editado
  const sonho = sonhos.find(s => s.id === id);

  if (!sonho) {
    return (
      <div className="container mt-4">
        <p className="text-danger">Sonho não encontrado.</p>
      </div>
    );
  }

  // função chamada ao salvar o formulário
  const handleSalvar = (dadosAtualizados: SonhoPrivado) => {
    editarSonho(sonho.id, dadosAtualizados);
    navigate(`/detalhes/${sonho.id}`);
  };

  return (
    <Formulario
      modo="editar"
      sonhoInicial={sonho as SonhoPrivado}
      onSubmit={handleSalvar}
    />
  );
}