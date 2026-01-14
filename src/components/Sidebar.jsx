import { NavLink, useParams } from "react-router-dom";

const Sidebar = () => {
  const { id: projectId } = useParams();
  const isProjectView = Boolean(projectId);

  return (
    <aside className="dashboard-sidebar">
      <div className="brand">
        <div className="brand-logo">N</div>
        <div className="brand-text">
          <span className="brand-title">Nexum</span>
          <span className="brand-subtitle">Project Platform</span>
        </div>
      </div>
      {!isProjectView ? (
        // ✅ SIDEBAR GENERAL (dashboard)
        <nav>
          <ul>
            <li>
              <NavLink
                to="/dashboard"
                className={({ isActive }) =>
                  isActive ? "nav-link active" : "nav-link"
                }
              >
                Inicio
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/dashboard/projects"
                className={({ isActive }) =>
                  isActive ? "nav-link active" : "nav-link"
                }
              >
                Proyectos
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/dashboard/projects/new"
                className={({ isActive }) =>
                  isActive ? "nav-link active" : "nav-link"
                }
              >
                Crear proyecto
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/dashboard/chat"
                className={({ isActive }) =>
                  isActive ? "nav-link active" : "nav-link"
                }
              >
                Chats
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/dashboard/network"
                className={({ isActive }) =>
                  isActive ? "nav-link active" : "nav-link"
                }
              >
                Contactos
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/dashboard/profile"
                className={({ isActive }) =>
                  isActive ? "nav-link active" : "nav-link"
                }
              >
                Perfil
              </NavLink>
            </li>
          </ul>
        </nav>
      ) : (
        // ✅ SIDEBAR ENTORNO DE PROYECTO (con ID)
      <nav>
          <ul>  
            <li>
              <NavLink
                to="/dashboard"
                className={({ isActive }) =>
                  isActive ? "nav-link active" : "nav-link"
                }
              >
                Inicio
              </NavLink>
            </li>
        
          
            <li>
              <NavLink
                to={`/dashboard/projects/${projectId}`}
                className={({ isActive }) =>
                  isActive ? "nav-link active" : "nav-link"
                }
              >
                Resumen
              </NavLink>
            </li>

            <li>
              <NavLink
                to={`/dashboard/projects/${projectId}/tasks`}
                className={({ isActive }) =>
                  isActive ? "nav-link active" : "nav-link"
                }
              >
                Tareas
              </NavLink>
            </li>

            <li>
              <NavLink
                to={`/dashboard/projects/${projectId}/members`}
                className={({ isActive }) =>
                  isActive ? "nav-link active" : "nav-link"
                }
              >
                Miembros
              </NavLink>
            </li>

            <li>
              <NavLink
                to={`/dashboard/projects/${projectId}/chat`}
                className={({ isActive }) =>
                  isActive ? "nav-link active" : "nav-link"
                }
              >
                Chat
              </NavLink>
            </li>

            <li>
              <NavLink
                to={`/dashboard/projects/${projectId}/files`}
                className={({ isActive }) =>
                  isActive ? "nav-link active" : "nav-link"
                }
              >
                Archivos
              </NavLink>
            </li>

            <li>
              <NavLink
                to={`/dashboard/projects/${projectId}/calendar`}
                className={({ isActive }) =>
                  isActive ? "nav-link active" : "nav-link"
                }
              >
                Calendario
              </NavLink>
            </li>
          </ul>
        </nav>
      )}
    </aside>
  );
};

export default Sidebar;
