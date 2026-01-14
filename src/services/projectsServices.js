/** EL CEREBRO DE LA LOGICA:
 * Responsabilidad:
 *  - Encapsulamiento de Endpoints
 *  - Estandarización de Peticiones
 *  - Puente entre UI y Backend
 */
import apiClient from "../api/client";

// Obtener proyectos del usuario autenticado
export const getProjects = async () => {
    return apiClient("/projects");
};

// Crear un nuevo proyecto
export const createProject = async (projectData) => {
    return apiClient("/projects", {
        method: "POST",
        body: JSON.stringify(projectData),
    });
};

// Obtener un proyecto por ID
export const getProjectById = async (projectId) => {
    return apiClient(`/projects/${projectId}`);
};

// Actualizar un proyecto (PERSONAL, o con permiso del OWNER)
export const updateProject = async (projectId, data) => {
    return apiClient(`/projects/${projectId}`, {
        method: "PUT",
        body: JSON.stringify(data),
    });
};