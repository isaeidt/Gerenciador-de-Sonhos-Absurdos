import React from "react";
import { Link } from "react-router-dom";
import { useSonhosPublicos } from "../../hooks/useSonhosPublicos";
import fotoHome from "../../assets/images/fotoHome.jpg";
import CardSonho from "../../components/CardSonho";
import { MdPsychology } from "react-icons/md";
import { MdHistoryEdu } from "react-icons/md";
import { MdNoAccounts } from "react-icons/md";
import { MdBedtime } from "react-icons/md";
import { MdForum } from "react-icons/md";
import { FaArrowRight } from "react-icons/fa";

// componente da página inicial onde mostra a apresentação do projeto e alguns sonhos públicos
const Home: React.FC = () => {
  //  hook personalizado pra buscar os dados dos sonhos públicos, 
  // além de pegar os status de loading e erro pra tratar na interface
  const { sonhos, loading, error } = useSonhosPublicos();

  return (
    <div className="container py-5">
      <div className="bg-surface p-4 p-md-5 rounded-5 shadow-sm mb-5 position-relative overflow-hidden card-bege">
        <div className="row align-items-center g-5">
          
          <div className="col-lg-6 order-lg-2">
            <div className="position-relative">
              <img
                src={fotoHome}
                alt="Sonho Surreal"
                className="img-fluid rounded-4 shadow-lg w-100"
                style={{ objectFit: "cover", minHeight: "400px" }}
              />
            </div>
          </div>

          <div className="col-lg-6 order-lg-1 text-center text-lg-start">
            <h1
              className="font-display text-uppercase lh-1 mb-4"
              style={{ fontSize: "clamp(4rem, 8vw, 7rem)" }}
            >
              Repense <br />
              <span className="text-secondary opacity-50">Seus Sonhos</span>
            </h1>
            <p
              className="lead text-muted mb-4"
              style={{ maxWidth: "500px", margin: "0 auto 0 0" }}
            >
              "O lugar mais seguro para guardar seus devaneios mais bizarros e
              sem sentido."
            </p>
            {/* botão que leva o usuário direto para a tela de criar e listar sonhos privados */}
            <Link
              to="/meus-sonhos"
              className="botao-laranja btn btn-primary-custom btn-lg d-inline-flex align-items-center gap-2"
            >
              Salve agora seu sonho
              <FaArrowRight size={16}/>
            </Link>
          </div>
        </div>
      </div>

      {/* grid de ícones destacando as funcionalidades e conceitos do app */}
      <section className="py-4 mb-5">
        <div className="row row-cols-2 row-cols-md-3 row-cols-lg-5 g-4 justify-content-center text-center">
          <div className="col">
            <div className="d-flex flex-column align-items-center gap-3">
              <div className="feature-icon-box">
                <MdPsychology size={50} />
              </div>
              <h3 className="font-display h5 text-uppercase text-dark mb-0">
                100% Absurdo
              </h3>
            </div>
          </div>

          <div className="col">
            <div className="d-flex flex-column align-items-center gap-3">
              <div className="feature-icon-box">
                <MdHistoryEdu size={50} />
              </div>
              <h3 className="font-display h5 text-uppercase text-dark mb-0">
                Diário Fresco
              </h3>
            </div>
          </div>

          <div className="col">
            <div className="d-flex flex-column align-items-center gap-3">
              <div className="feature-icon-box">
                <MdNoAccounts size={50} />
              </div>
              <h3 className="font-display h5 text-uppercase text-dark mb-0">
                Anonimato Total
              </h3>
            </div>
          </div>

          <div className="col">
            <div className="d-flex flex-column align-items-center gap-3">
              <div className="feature-icon-box">
                <MdBedtime size={50} />
              </div>
              <h3 className="font-display h5 text-uppercase text-dark mb-0">
                Zero Insônia
              </h3>
            </div>
          </div>

          <div className="col">
            <div className="d-flex flex-column align-items-center gap-3">
              <div className="feature-icon-box">
                <MdForum size={50} />
              </div>
              <h3 className="font-display h5 text-uppercase text-dark mb-0">
                Comunidade
              </h3>
            </div>
          </div>
        </div>
      </section>

      {/* seção de destaques da semana  */}
      <div className="py-5">
        <div className="d-flex justify-content-between align-items-end mb-5">
          <div>
            <span className="texto-laranja text-primary-custom fw-bold text-uppercase small ls-1">
              Destaques da Semana
            </span>
            <h2 className="font-display text-uppercase display-4 mb-0">
              Recém Sonhados
            </h2>
          </div>
          {/* link para ver a lista completa de sonhos públicos */}
          <Link
            to="/publico"
            className="text-decoration-none fw-bold text-dark d-none d-md-flex align-items-center gap-2"
          >
            Ver todos <FaArrowRight size={16}/>
          </Link>
        </div>

        <div className="row g-4">
        {/* renderização condicional mostrando loading ou erro se necessário */}
        {loading && <p>Carregando sonhos...</p>}
        {error && <p className="text-danger">{error}</p>}

        {/*  slice pra pegar só os 3 primeiros sonhos e mapeia eles para o componente CardSonho */}
        {!loading && !error &&sonhos.slice(0, 3).map((sonho) => (
          <div key={sonho.id} className="col-md-4">
            <CardSonho
            sonho={sonho}
            linkDetalhes={`/sonhos-publicos/${sonho.id}`}/>
            </div>
          ))}
          </div>
        </div>
    </div>
  );
};

export default Home;