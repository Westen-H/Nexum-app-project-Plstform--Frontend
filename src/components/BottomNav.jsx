
import { NavLink, useParams } from "react-router-dom";

/**
 * BottomNav (Mobile First)
 * Responsabilidad:
 * - Navegación inferior SOLO en móvil
 * - Mostrar accesos principales
 * - "Más" lo gestiona DashboardLayout con un state
 */
const BottomNav = ({ onOpenMore }) => {
  const { id: projectId } = useParams();
  const isProjectView = Boolean(projectId);

  return (
    <nav className="bottom-nav">
      {!isProjectView ? (
        <>
          <NavLink
            to="/dashboard"
            className={({ isActive }) =>
              isActive ? "bottom-link active" : "bottom-link"
            }
          >
            Inicio
          </NavLink>

          <NavLink
            to="/dashboard/projects"
            className={({ isActive }) =>
              isActive ? "bottom-link active" : "bottom-link"
            }
          >
            Proyectos
          </NavLink>

          <NavLink
            to="/dashboard/chat"
            className={({ isActive }) =>
              isActive ? "bottom-link active" : "bottom-link"
            }
          >
            Mensajes
          </NavLink>

          <button className="bottom-link" onClick={onOpenMore}>
            Más
          </button>
        </>
      ) : (
        <>
          <NavLink
            to={`/dashboard/projects/${projectId}`}
            className={({ isActive }) =>
              isActive ? "bottom-link active" : "bottom-link"
            }
          >
            Resumen
          </NavLink>

          <NavLink
            to={`/dashboard/projects/${projectId}/tasks`}
            className={({ isActive }) =>
              isActive ? "bottom-link active" : "bottom-link"
            }
          >
            Tareas
          </NavLink>

          <NavLink
            to={`/dashboard/projects/${projectId}/chat`}
            className={({ isActive }) =>
              isActive ? "bottom-link active" : "bottom-link"
            }
          >
            Chat
          </NavLink>

          <button className="bottom-link" onClick={onOpenMore}>
            Más
          </button>
        </>
      )}
    </nav>
  );
};

export default BottomNav;