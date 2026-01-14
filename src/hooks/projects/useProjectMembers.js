/**
 * Hook para gestionar los miembros de un proyecto
 * Responsabilidades:
 *  - Buscar usuarios por email / apodo / id (query único)
 *  - Añadir usuarios a un proyecto
 *  - Obtener la lista de miembros del proyecto
 *  - Gestionar estados de carga y error
 */

import { useState, useEffect } from "react";
import apiClient from "../../api/client";

export const useProjectMembers = (projectId) => {
  // ============================
  // Estados
  // ============================

  const [members, setMembers] = useState([]);      // Miembros del proyecto
  const [searchResult, setSearchResult] = useState(null); // Usuario encontrado
  const [loading, setLoading] = useState(false);   // Estado de carga
  const [error, setError] = useState(null);         // Mensaje de error
  const [success, setSuccess] = useState(null);     // Mensaje de éxito

  // ============================
  // Cargar miembros del proyecto
  // ============================

  const loadMembers = async () => {
    if (!projectId) return;

    try {
      setLoading(true);
      setError(null);

      const response = await apiClient(
        `/projects/${projectId}/members`,
        { method: "GET" }
      );

      setMembers(response.data.data || []);
    } catch (err) {
      console.error("Error cargando miembros", err);
      setError("No se pudieron cargar los miembros del proyecto");
    } finally {
      setLoading(false);
    }
  };

  // Cargar miembros al montar o cambiar de proyecto
  useEffect(() => {
    loadMembers();
  }, [projectId]);

  // ============================
  // Buscar usuario (email / apodo / id)
  // ============================

  const searchUser = async (query) => {
    if (!query?.trim()) return;

    try {
      setLoading(true);
      setError(null);
      setSearchResult(null);

      const response = await apiClient(
        `/users/search`,
        {
          method: "POST",
          body: JSON.stringify({ query }),
        }
      );

      setSearchResult(response.data.data);
    } catch (err) {
      console.error("Error buscando usuario", err);
      setError("No se encontró ningún usuario con ese dato");
    } finally {
      setLoading(false);
    }
  };

  // ============================
  // Añadir usuario al proyecto
  // ============================

  const addMember = async (userId) => {
    if (!userId || !projectId) return;

    try {
      setLoading(true);
      setError(null);
      setSuccess(null);

      await apiClient(
        `/projects/${projectId}/members`,
        {
          method: "POST",
          body: JSON.stringify({ userId }),
        }
      );

      setSuccess("Usuario añadido al proyecto");
      setSearchResult(null);

      // Recargar lista de miembros
      await loadMembers();
    } catch (err) {
      console.error("Error añadiendo miembro", err);
      setError(
        err?.response?.data?.message ||
        "No se pudo añadir el usuario al proyecto"
      );
    } finally {
      setLoading(false);
    }
  };

  // ============================
  // Exponer API del hook
  // ============================

  return {
    members,
    searchResult,
    loading,
    error,
    success,
    searchUser,
    addMember,
    reloadMembers: loadMembers,
  };
};
