import { NavLink, useParams, useNavigate } from "react-router-dom";
import useAuth from "../auth/useAuth";

const MoreMenu = ({ open, onClose }) => {
  const { id: projectId } = useParams();
  const isProjectView = Boolean(projectId);

  const { logoutContext } = useAuth();
  const navigate = useNavigate();

  if (!open) return null;

  const handleLogout = async () => {
    await logoutContext();
    onClose();
    navigate("/login", { replace: true });
  };

  return (
    <div className="more-overlay" onClick={onClose}>
      <div className="more-menu" onClick={(e) => e.stopPropagation()}>
        <div className="more-header">
          <span>Más opciones</span>
          <button onClick={onClose} className="more-close">
            ✕
          </button>
        </div>

        <div className="more-links">
          {!isProjectView ? (
            <>
              <NavLink
                to="/dashboard/network"
                className="more-link"
                onClick={onClose}
              >
                Contactos
              </NavLink>

              <NavLink
                to="/dashboard/profile"
                className="more-link"
                onClick={onClose}
              >
                Perfil
              </NavLink>

              <NavLink
                to="/dashboard/projects/new"
                className="more-link"
                onClick={onClose}
              >
                Crear proyecto
              </NavLink>
            </>
          ) : (
            <>
              <NavLink
                to={`/dashboard/projects/${projectId}/members`}
                className="more-link"
                onClick={onClose}
              >
                Miembros
              </NavLink>

              <NavLink
                to={`/dashboard/projects/${projectId}/files`}
                className="more-link"
                onClick={onClose}
              >
                Archivos
              </NavLink>

              <NavLink
                to={`/dashboard/projects/${projectId}/calendar`}
                className="more-link"
                onClick={onClose}
              >
                Calendario
              </NavLink>
            </>
          )}
        </div>

        <hr />

        <button className="more-logout" onClick={handleLogout}>
          Cerrar sesión
        </button>
      </div>
    </div>
  );
};

export default MoreMenu;
