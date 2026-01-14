/**
 * Hook para cargar el historial de mensajes de un proyecto (REST)
 * Responsabilidad:
 *   - Cargar el historial de mensajes por REST
 *   - gestionar y mantener el estado de messages
 *   - Ejecutarse cuando el chat está activo
 */

import { useEffect, useState } from "react";

// URL base de la API 
const API_URL = import.meta.env.VITE_API_URL;

export const useProjectMessages = ({ projectId, active }) => {
  // Estados 
  const [messages, setMessages] = useState([]); // Almacena el historial de mensajes
  const [loading, setLoading] = useState(false); // Estado de carga 
  const [hasLoadedOnce, setHasLoadedOnce] = useState(false); // 🔹 Indica si el historial ya se cargó al menos una vez

  useEffect(() => {
    if (!projectId || !active) return; // Si no hay proyecto o el chat no está activo, no hacer nada

    // Función asincrona interna para cargar el historial
    const loadMessages = async () => {
      try {
        setLoading(true);

        // Petición GET al backend para obtener mensajes del proyecto
        const response = await fetch(
          `${API_URL}/projects/${projectId}/messages`,
          {
            credentials: "include", // necesario para cookies httpOnly
          }
        );

        const data = await response.json();

        // Guardar los mensajes obtenidos o array vacío si no hay datos
        setMessages(data?.data || []);

        // Marcar que el historial ya se ha cargado al menos una vez
        setHasLoadedOnce(true);
      } catch (error) {
        console.error("Error cargando historial de mensajes", error);
      } finally {
        setLoading(false);
      }
    };

    loadMessages();
  }, [projectId, active]);

  // Resetear estado cuando cambia el proyecto o el chat se desactiva
  useEffect(() => {
    if (!active) {
      setMessages([]);
      setHasLoadedOnce(false);
    }
  }, [projectId, active]);


  // Exponer mensajes y setters para que sean usados luego (socket)
  return {
    messages,
    setMessages,
    loading,
    hasLoadedOnce, // 🔹 Expuesto para la UI
  };
};
