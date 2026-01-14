// Importaciones
import { useEffect, useState } from "react"; // Hooks de react para efectos secundarios y estado local

import { getProjects } from "../services/projectsServices"

import { useContext } from "react";
import ProjectContext from "../context/ProjectContext";


export const useProjects = () => {
    // Estados
    const [ projects, setProjects ] = useState([]); // Para guardar la lista de proyectos del backend (BD)
    const [ loading, setLoading ] = useState(true); // Para controlar si la app está procesando
    const [ error, setError ] = useState(null); // Para capturar cualquier fallo en la comunicación

    // Función asincrona para cordinar petición al backend
    const fetchProjects = async () => {
         
        try {
            setLoading(true);
            // Iniciar la llamada y esperar la respuesta del servicio
            const response = await getProjects();

            // Si todo sale bién guardar los datos en el estado
            setProjects(response.data);
        } catch (error) {
            // si algo falla, guardar el mensaje de error para el usuario
            setError(error.message);
        } finally {
            // Terminar el proceso de carga sin importar el resultado final
            setLoading(false);
        }
    };

    // Disparar la función de carga automática al usar el hook
    useEffect(() => {
        fetchProjects();
    }, []);

    // Devolver los datos y estados para que el componente los use
    return { projects, loading, error }
};

/**
 * Hook para acceder al proyecto actual
 */
export const useProject = () => {
  const context = useContext(ProjectContext);

  if (!context) {
    throw new Error("useProject debe usarse dentro de ProjectProvider");
  }

  return context;
};