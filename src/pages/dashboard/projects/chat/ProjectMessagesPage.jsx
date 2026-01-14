/**
 * Página del chat del proyecto
 * Responsabilidad:
 *  - Obtener el ID del proyecto desde la URL
 *  - Determinar si la vista de chat está activa
 *  - Renderizar el componente ProjectChat
 */

import { useParams, useMatch } from "react-router-dom";
import ProjectChat from "../../../../components/chat/ProjectChat"

const ProjectMessagesPage = () => {
  // Obtener ID del proyecto desde la URL
  const { id: projectId } = useParams();

  // Detectar si estamos en la ruta exacta del chat
  const isChatRoute = useMatch("/dashboard/projects/:id/chat");

  return (
    <ProjectChat
      projectId={projectId}
      active={Boolean(isChatRoute)}
    />
  );
};

export default ProjectMessagesPage;

