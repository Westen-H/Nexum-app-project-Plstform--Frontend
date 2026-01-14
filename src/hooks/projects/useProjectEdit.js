/**
 * Hook para editar un proyecto
 * Responsabilidad:
 *  - cargar datos del proyecto para pintarlos en el formulario
 *  - manejar los campos del formulario (nombre / descripción)
 *  - enviar los cambios al backend
 */

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { getProjectById, updateProject } from "../../services/projectsServices";

export const useProjectEdit = (projectId) => {
  // guardar datos del proyecto
  const [project, setProject] = useState(null);

  // estados del formulario (inputs controlados)
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  // estados de UI
  const [loading, setLoading] = useState(true); // para mostrar carga inicial
  const [error, setError] = useState(null); // para mostrar errores

  const navigate = useNavigate();

  /**
   * cargar datos del proyecto al montar el hook
   * para rellenar el formulario con los valores actuales
   */
  useEffect(() => {
    if (!projectId) return;

    const loadProject = async () => {
      try {
        setLoading(true);

        const response = await getProjectById(projectId);
        const data = response.data;

        // guardar datos y rellenar inputs
        setProject(data);
        setName(data.name || "");
        setDescription(data.description || "");
      } catch (err) {
        console.err("Error en el proceso", err)
        setError("No se pudo cargar el proyecto");
      } finally {
        setLoading(false);
      }
    };

    loadProject();
  }, [projectId]);

  /**
   * enviar cambios al backend
   * se llama desde el formulario
   */
  const handleSubmit = async () => {
    try {
      setLoading(true);

      await updateProject(projectId, {
        name,
        description,
      });

      // volver a la página del proyecto
      navigate(`/dashboard/projects/${projectId}`);
    } catch (err) {
      console.error("Error en el proceso", err)
      setError("Error al guardar los cambios");
    } finally {
      setLoading(false);
    }
  };

  // exponer lo necesario al componente
  return {
    project,
    name,
    setName,
    description,
    setDescription,
    loading,
    error,
    onSubmit: handleSubmit,
  };
};
