import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { SonhoContext, type SonhoContextType } from "../../context/SonhoContext";
import {
  BiChevronLeft,
  BiSave,
  BiHappy,
  BiSad,
  BiX,
  BiPlus,
} from "react-icons/bi";


//CÓDIGO ESCRITO POR ISABELLA

import {
  CATEGORIAS_POSSIVEIS,
  type ImpactoEmocional,
  type QualidadeSonho,
  type NivelAbsurdo,
  type SonhoPrivado,
} from "../../types";

interface PropsFormulario {
  modo: "novo" | "editar";
  sonhoInicial?: SonhoPrivado;
  onSubmit?: (dadosAtualizados: SonhoPrivado) => void;
}

export default function Formulario({
  modo,
  sonhoInicial,
  onSubmit,
}: PropsFormulario) {
  const { criarSonho } = useContext(SonhoContext) as SonhoContextType;
  const navigate = useNavigate();

  const [titulo, setTitulo] = useState(sonhoInicial?.titulo ?? "");
  const [descricao, setDescricao] = useState(sonhoInicial?.descricao ?? "");
  const [nivelAbsurdo, setNivelAbsurdo] = useState<NivelAbsurdo>(
    sonhoInicial?.nivelAbsurdo ?? 1
  );

  const [categorias, setCategorias] = useState<string[]>(
    sonhoInicial?.categorias ?? []
  );
  const [categoriaSelecionada, setCategoriaSelecionada] = useState("");

  const [impactoEmocional, setImpactoEmocional] = useState<ImpactoEmocional>(
    sonhoInicial?.impactoEmocional ?? "Neutro"
  );

  const [qualidade, setQualidade] = useState<QualidadeSonho>(
    sonhoInicial?.qualidade ?? "bomSonho"
  );

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const dados = {
      ...sonhoInicial,
      titulo,
      descricao,
      nivelAbsurdo,
      categorias,
      impactoEmocional,
      qualidade,
    } as SonhoPrivado;

    if (modo === "novo") {
      criarSonho(dados);
      navigate("/meus-sonhos");
    }

    if (modo === "editar") {
      onSubmit?.(dados);
    }
  }

  function handleCancel() {
    navigate(-1);
  }

  function handleAddCategoria() {
    if (categoriaSelecionada && !categorias.includes(categoriaSelecionada)) {
      setCategorias((prev) => [...prev, categoriaSelecionada]);
      setCategoriaSelecionada("");
    }
  }

  function handleRemoveCategoria(categoriaParaRemover: string) {
    setCategorias(categorias.filter((cat) => cat !== categoriaParaRemover));
  }

  return (
    <div className="container mt-4 mb-5" style={{ maxWidth: "760px" }}>
      <button
        className="btn btn-link texto-laranja mb-3 d-flex align-items-center hover-primario text-decoration-none fw-bold"
        onClick={handleCancel}
        style={{ fontSize: "1rem" }}
      >
        <BiChevronLeft size={24} className="me-1" /> Voltar
      </button>

      <div className="card shadow border-0 rounded-4 overflow-hidden">
        <div className="p-4 p-md-5" style={{ backgroundColor: "var(--cor-bege)" }}>
          <h3 className="fw-bold mb-2 text-dark fs-3">
            {modo === "novo" ? "CRIAR NOVO SONHO" : "EDITAR SONHO"}
          </h3>
          <p className="text-muted mb-0" style={{ fontSize: "0.95rem" }}>
            Registre os detalhes antes que eles sumam da memória.
          </p>
        </div>

        <div className="p-4 p-md-5 bg-white">
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label
                htmlFor="titulo"
                className="form-label fw-bold text-uppercase text-secondary"
                style={{ fontSize: "0.85rem" }}
              >
                Título do Sonho
              </label>
              <input
                id="titulo"
                type="text"
                value={titulo}
                onChange={(e) => setTitulo(e.target.value)}
                className="form-control bg-light border-0 py-2"
                placeholder="Ex: O dia que virei um brócolis gigante"
                style={{ fontSize: "1rem" }}
                required
              />
            </div>

            <div className="mb-4">
              <label
                htmlFor="descricao"
                className="form-label fw-bold text-uppercase text-secondary"
                style={{ fontSize: "0.85rem" }}
              >
                Descrição Detalhada
              </label>
              <textarea
                id="descricao"
                value={descricao}
                onChange={(e) => setDescricao(e.target.value)}
                className="form-control bg-light border-0 py-2"
                rows={5}
                placeholder="Conte tudo, por mais sem sentido que pareça..."
                style={{ fontSize: "1rem" }}
                required
              ></textarea>
            </div>

            <div className="row mb-4 g-4">
              <div className="col-md-6">
                <label
                  htmlFor="nivelAbsurdo"
                  className="form-label fw-bold text-uppercase text-secondary"
                  style={{ fontSize: "0.85rem" }}
                >
                  Nível de absurdo
                </label>
                <select
                  id="nivelAbsurdo"
                  value={nivelAbsurdo}
                  onChange={(e) =>
                    setNivelAbsurdo(Number(e.target.value) as NivelAbsurdo)
                  }
                  className="form-select bg-light border-0 py-2"
                  style={{ fontSize: "1rem" }}
                >
                  {[1, 2, 3, 4, 5].map((n) => (
                    <option key={n} value={n}>
                      {n} - {n === 5 ? "Totalmente insano" : n === 1 ? "Pouco" : "Médio"}
                    </option>
                  ))}
                </select>
              </div>

              <div className="col-md-6">
                <label
                  htmlFor="impactoEmocional"
                  className="form-label fw-bold text-uppercase text-secondary"
                  style={{ fontSize: "0.85rem" }}
                >
                  Impacto emocional
                </label>
                <select
                  id="impactoEmocional"
                  value={impactoEmocional}
                  onChange={(e) =>
                    setImpactoEmocional(e.target.value as ImpactoEmocional)
                  }
                  className="form-select bg-light border-0 py-2"
                  style={{ fontSize: "1rem" }}
                >
                  <option value="Neutro">Neutro</option>
                  <option value="Eufórico">Eufórico</option>
                  <option value="Confuso">Confuso</option>
                  <option value="Assustado">Assustado</option>
                </select>
              </div>
            </div>

            <div className="mb-4">
              <label
                className="form-label fw-bold text-uppercase text-secondary"
                style={{ fontSize: "0.85rem" }}
              >
                Categorias
              </label>

              <div className="d-flex flex-wrap gap-2 mb-3">
                {categorias.map((cat) => (
                  <span
                    key={cat}
                    className="badge rounded-pill d-flex align-items-center px-3 py-2 fw-normal"
                    style={{
                      backgroundColor: "#FFF5EB",
                      color: "var(--cor-primaria)",
                      border: "1px solid #FFE0C2",
                      fontSize: "0.9rem",
                    }}
                  >
                    {cat}
                    <button
                      type="button"
                      className="btn p-0 ms-2 d-flex align-items-center"
                      onClick={() => handleRemoveCategoria(cat)}
                      style={{ color: "var(--cor-primaria)" }}
                    >
                      <BiX size={18} />
                    </button>
                  </span>
                ))}
              </div>

              <div className="d-flex gap-2">
                <select
                  value={categoriaSelecionada}
                  onChange={(e) => setCategoriaSelecionada(e.target.value)}
                  className="form-select bg-light border-0 py-2"
                  style={{ fontSize: "1rem" }}
                >
                  <option value="">Selecione uma categoria...</option>
                  {CATEGORIAS_POSSIVEIS.filter(
                    (cat) => !categorias.includes(cat)
                  ).map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  className="btn btn-outline-secondary border-0 bg-light text-secondary fw-bold d-flex align-items-center gap-2 px-3"
                  onClick={handleAddCategoria}
                  disabled={!categoriaSelecionada}
                  style={{ fontSize: "0.9rem" }}
                >
                  <BiPlus size={20} />
                  ADD
                </button>
              </div>
            </div>

            <div className="mb-5">
              <label
                className="form-label fw-bold text-uppercase text-secondary mb-3"
                style={{ fontSize: "0.85rem" }}
              >
                Qualidade do sonho
              </label>
              <div className="row g-3">
                <div className="col-6">
                  <input
                    type="radio"
                    className="btn-check"
                    name="qualidade"
                    id="bomSonho"
                    value="bomSonho"
                    checked={qualidade === "bomSonho"}
                    onChange={() => setQualidade("bomSonho")}
                    autoComplete="off"
                  />
                  <label
                    className="btn w-100 p-4 rounded-3 d-flex flex-column align-items-center gap-2 transition-all"
                    htmlFor="bomSonho"
                    style={{
                      border:
                        qualidade === "bomSonho"
                          ? "2px solid var(--cor-primaria)"
                          : "1px solid transparent",
                      backgroundColor:
                        qualidade === "bomSonho" ? "#fff" : "#F8F9FA",
                      color: "#212529",
                      fontWeight: "600",
                      fontSize: "1rem",
                    }}
                  >
                    <BiHappy size={28} color="#22c55e" />
                    Bom Sonho
                  </label>
                </div>
                <div className="col-6">
                  <input
                    type="radio"
                    className="btn-check"
                    name="qualidade"
                    id="pesadelo"
                    value="pesadelo"
                    checked={qualidade === "pesadelo"}
                    onChange={() => setQualidade("pesadelo")}
                    autoComplete="off"
                  />
                  <label
                    className="btn w-100 p-4 rounded-3 d-flex flex-column align-items-center gap-2 transition-all"
                    htmlFor="pesadelo"
                    style={{
                      border:
                        qualidade === "pesadelo"
                          ? "2px solid var(--cor-primaria)"
                          : "1px solid transparent",
                      backgroundColor:
                        qualidade === "pesadelo" ? "#fff" : "#F8F9FA",
                      color: "#212529",
                      fontWeight: "600",
                      fontSize: "1rem",
                    }}
                  >
                    <BiSad size={28} color="#ef4444" />
                    Pesadelo
                  </label>
                </div>
              </div>
            </div>

            <button
              className="botao-laranja btn w-100 py-3 text-white fw-bold d-flex align-items-center justify-content-center gap-2 shadow-sm"
              type="submit"
              style={{ fontSize: "1rem", letterSpacing: "1px" }}
            >
              <BiSave size={22} />
              SALVAR SONHO
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}