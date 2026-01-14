/**
 * PROJECT DETAIL PAGE:
 * Responsabilidad:
 * - Mostrar un proyecto concreto
 * - Punto de entrada al entorno colaborativo para:
 *    tareas
 *    chat
 *    archivos
 *    etc.
 */

// Importaciones
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { getProjectById } from "../../services/projectsServices";

import ProjectChat from "../../components/chat/ProjectChat";

import "./ProjectDetailPage.css"; // <--- IMPORTANTE

// Crear
const ProjectDetailPage = () => {
  // Extrae el ID del proyecto desde la URL
  const { id: projectId } = useParams();

  // Estados
  const [project, setProject] = useState(null); // Almacena los datos del proyecto (inicia vacío).
  const [loading, setLoading] = useState(true); // Indica si la petición está en curso (inicia en true).
  const [error, setError] = useState(null); // Almacena mensajes de error si la carga falla

  useEffect(() => {
    // Crear función asincrona interna para el try/catch
    const fetchProject = async () => {
      try {
        // Llamar al servicio pasando el ID obtenido de la URL, y esperar respuesta
        const response = await getProjectById(projectId);

        // Guardar el proyecto completo (con memberships)
        setProject(response.data);
      } catch (error) {
        // si hubierá algun error(400, 500, etc...) guardar el mensaje para mostrarlo al usuario
        setError(error.message || "Error al cargar el proyecto");
      } finally {
        // quitar estado de carga, sin importar el resultado
        setLoading(false);
      }
    };

    // Ejecutar la función de carga
    fetchProject();
  }, [projectId]); // Disparar el efecto al montar el componente,  cada vez que el 'projectId' cambie.

  // ⏳ Estados de control
  if (loading) return <p className="project-detail__loading">Cargando proyecto...</p>; // carga
  if (error) return <p className="project-detail__error">{error}</p>; // error

  return (
    <section className="project-detail">
      <h1 className="project-detail__title">{project.name}</h1>

      {project.description && (
        <p className="project-detail__description">
          <strong>{project.description}</strong>
        </p>
      )}

      {project.currentUserRole === "OWNER" && (
        <Link
          className="project-detail__edit"
          to={`/dashboard/projects/${projectId}/edit`}
        >
          ✏️ Editar proyecto
        </Link>
      )}

      <hr className="project-detail__divider" />

      <p className="project-detail__id">
        <strong>ID del Proyecto: </strong> {project.id}
      </p>

      {/* Aquí irán:
            - Tabs
            - Tareas
            - Chat
            - Archivos
      */}

      <Link className="project-detail__back" to="/dashboard/projects">
        ← Volver a proyectos
      </Link>
    </section>
  );
};

export default ProjectDetailPage;
