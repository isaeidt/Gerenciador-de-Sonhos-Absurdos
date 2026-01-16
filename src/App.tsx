import { Routes, Route } from "react-router-dom";
import { SonhoProvider } from "./context/SonhoContext";
import NavBar from "./components/navbar/index";

import MeusSonhos from "./pages/MeusSonhos";
import SonhosPublicos from "./pages/SonhosPublicos";
import NovoSonho from "./pages/NovoSonho";
import EditarSonho from "./pages/EditarSonho";
import DetalhesSonhoPublico from "./pages/DetalhesSonhosPublicos"; 
import DetalhesSonhoPrivado from "./pages/DetalhesSonhosPrivados";
import Home from "./pages/Home";
import notFound from "./assets/images/pageNotFound.png";

export default function App() {
  return (
    <SonhoProvider>
      <NavBar />

      <main className="container pt-5 mt-5">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/meus-sonhos" element={<MeusSonhos />} />
          
          <Route path="/publico" element={<SonhosPublicos />} />
          <Route path="/sonhos-publicos/:id" element={<DetalhesSonhoPublico />} />

          <Route path="/detalhes/:id" element={<DetalhesSonhoPrivado />} />
          <Route path="/editar/:id" element={<EditarSonho />} />
          <Route path="/novo-sonho" element={<NovoSonho />} />
          <Route
            path="*"
            element={
              <div
                className="d-flex flex-column justify-content-center align-items-center"
                style={{ minHeight: "80vh" }}
              >
                <img
                  src={notFound}
                  alt="Página não encontrada"
                  className="img-fluid mb-4"
                  style={{ maxWidth: "1000px", width: "100%" }}
                />
              </div>
            }
          />
        </Routes>
      </main>
    </SonhoProvider>
  );
}
