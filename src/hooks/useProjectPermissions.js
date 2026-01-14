import { useAuth } from "../auth/useAuth";
import { useProject } from "../hooks/useProject";


/**
 * Hook de permisos del usuario en el proyecto actual
 */
export const useProjectPermissions = () => {
  // Obtener el usuario autenticado y los datos del proyecto actual desde sus respectivos contextos
  const { user } = useAuth();
  const project = useProject();

  if (!user || !project) {  // Si no hay usuario o proyecto salir
    return {
      role: null,
      isOwner: false,
      canEdit: false,
    };
  }

  // Buscamr si el usuario actual pertenece a la lista de miembros
  const membership = project.memberships.find( 
    (member) => Number(member.user.id) === Number(user.id)
  );

  const role = membership?.role ?? null; // Obtener el rol de la mebresia, si no existe la membresia el rol es null

  return { // Devolver el rol, y true: si es propietario, true si tiene rol
    role,
    isOwner: role === "OWNER",
    canEdit: Boolean(role),
  };
};
