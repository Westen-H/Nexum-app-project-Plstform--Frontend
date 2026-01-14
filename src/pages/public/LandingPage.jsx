/** PUNTO DE ENTRADA:
 * Página pública principal de la app
 */

import { Link } from "react-router-dom";

import "./LandingPage.css";

const LandingPage = () => {
  return (
    <main className="landing">
      <div className="landing__content">
        <span className="landing__logo logo-app"></span>

        <h1 className="landing__title">
          <span className="logo-nexum">N</span>exum
        </h1>
        <p className="landing__subtitle">
          Organiza proyectos, comunica y colabora en un solo lugar.
        </p>

        <nav className="landing__nav">
          <ul className="landing__nav-list">
            <li>
              <Link className="btn btn--primary" to="/login">
                Iniciar sesión
              </Link>
            </li>
            <li>
              <Link className="btn btn--secondary" to="/register">
                Registrarse
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </main>
  );
};

export default LandingPage;
