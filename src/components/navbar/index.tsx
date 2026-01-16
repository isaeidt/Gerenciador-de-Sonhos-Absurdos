import ItemNavBar from "./itemNavbar/index";
import { Link } from "react-router-dom";

const NavBar = () => {
  return (
    <nav className="navbar navbar-expand-lg fixed-top navbar-desfoque navbar-light py-3">
      <div className="container-fluid px-4 px-md-5 position-relative">
      
        <Link className="navbar-brand fonte-spray fs-2 text-dark" to="/">
          Sonhos <span className="texto-laranja">Absurdos</span>
        </Link>

        <button
          className="navbar-toggler border-0 ms-auto"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse logo-absoluta" id="navbarNav">
          <ul className="navbar-nav gap-4 ">
            <ItemNavBar texto="Home" link="/" />
            <ItemNavBar texto="Meus Sonhos" link="/meus-sonhos" />
            <ItemNavBar texto="Sonhos Públicos" link="/publico" />
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;