/**
 * Header principal
 * Incluye botón de cerrar sesión
 */

// Importaciones
import { useNavigate } from "react-router-dom";
import useAuth from "../auth/useAuth";
import "./Header.css"

const Header = () => {
  const { logoutContext } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logoutContext();
    navigate("/login", { replace: true });
  };

  return (
    <header>
      <button onClick={handleLogout}>
        Cerrar sesión
      </button>
    </header>
  );
};

export default Header;
