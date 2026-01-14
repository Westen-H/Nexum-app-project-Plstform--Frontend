import { createContext } from "react";

// Crear contexto del proyecto actual
const ProjectContext = createContext(null);

export default ProjectContext;

/**
 * Provider del proyecto actual
 * Responsabilidad:
 * - Proveer el proyecto a todo el entorno de proyecto
 */
export const ProjectProvider = ({ project, children }) => {
  return (
    <ProjectContext.Provider value={project}>
      {children}
    </ProjectContext.Provider>
  );
};
