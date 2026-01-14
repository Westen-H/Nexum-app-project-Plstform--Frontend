/**
 * Hook para gestionar las tareas de un proyecto (Kanban)
 * Responsabilidad:
 *  - Obtener tareas del backend
 *  - Crear, editar, mover y eliminar tareas
 *  - Gestionar estados de carga y error
 */

import { useEffect, useState, useCallback } from "react";

import {
  getProjectTasks,
  createTask,
  updateTask,
  deleteTask,
} from "../../services/taskServices";

export const useProjectTasks = (projectId) => {
  // Estados
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  /**
   * Cargar tareas desde el backend
   */
  const fetchTasks = useCallback(async () => {
    if (!projectId) return;

    try {
      setLoading(true);

      const response = await getProjectTasks(projectId);
      setTasks(response.data);
      setError(null);
    } catch (err) {
      setError(err.message || "Error al cargar tareas");
    } finally {
      setLoading(false);
    }
  }, [projectId]);

  // Cargar tareas al montar o cambiar de proyecto
  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  /**
   * Crear tarea
   */
  const handleCreateTask = async (data) => {
    await createTask(projectId, data);
    fetchTasks();
  };

  /**
   * Cambiar estado de tarea
   */
  const handleMoveTask = async (taskId, newStatus) => {
    await updateTask(projectId, taskId, { status: newStatus });
    fetchTasks();
  };

  /**
   * Editar tarea
   */
  const handleEditTask = async (taskId, data) => {
    await updateTask(projectId, taskId, data);
    fetchTasks();
  };

  /**
   * Eliminar tarea
   */
  const handleDeleteTask = async (taskId) => {
    const confirmDelete = window.confirm(
      "¿Seguro que quieres eliminar esta tarea?"
    );

    if (!confirmDelete) return;

    await deleteTask(projectId, taskId);
    fetchTasks();
  };

  return {
    tasks,
    loading,
    error,
    createTask: handleCreateTask,
    moveTask: handleMoveTask,
    editTask: handleEditTask,
    deleteTask: handleDeleteTask,
  };
};
