/**
 * Responsabilidad:
 * - Gestionar todas las peticiones HTTP relacionadas con tareas de un proyecto.
 * - Centralizar la comunicación con el backend para CRUD de tareas.
 */

// Importaciones
import apiClient from "../api/client";

// Obtener tareas de un proyecto y renderizar una petición GET a la ruta de tarea del proyecto
export const getProjectTasks = async (projectId) => {
  return apiClient(`/projects/${projectId}/tasks`);
};

// Crear una tarea y enviar una petición POST a la ruta de creación  de tareas
export const createTask = async (projectId, data) => {
  return apiClient(`/projects/${projectId}/tasks`, {
    method: "POST",
    body: JSON.stringify(data), // Convertir los datos a JSON para enviarlos al cuerpo
  });
};

// Actualizar / Mover tarea de un proyecto. Envia una petición PUT a la ruta especifica de la tarea
export const updateTask = async (projectId, taskId, data) => {
  return apiClient(`/projects/${projectId}/tasks/${taskId}`, {
    method: "PUT",
    body: JSON.stringify(data), // Convertir los datos a JSON para enviarlos al cuerpo
  });
};

// Eliminar tarea (solo OWNER). Envía una petición DELETE a la ruta específica de la tarea.
export const deleteTask = async (projectId, taskId) => {
  return apiClient(`/projects/${projectId}/tasks/${taskId}`, {
    method: "DELETE",
  });
};
