import { Link, useLocation } from "react-router-dom";

interface ItemNavBarProps {
  texto: string;
  link: string;
}

const ItemNavBar = ({ texto, link }: ItemNavBarProps) => {
  const location = useLocation();

  const isAtivo = location.pathname === link;

  return (
    <li className="nav-item">
      <Link
        className={`nav-link fw-bold text-uppercase small ls-1 hover-primario ${isAtivo ? "texto-laranja" : "text-dark"}`}
        to={link}
      >
        {texto}
      </Link>
    </li>
  );
};

export default ItemNavBar;
