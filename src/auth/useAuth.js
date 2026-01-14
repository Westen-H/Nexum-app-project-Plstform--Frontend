/** HOOK perzonalizado:
 * Responsabilidad: Permitir acceder fácilmente al contexto de autenticación (AuthContext) desde cualquier componente de la app
 * _ Llama auseContext(AuthContext)
 * _ Obtiene el valor del contexto: que contiene --> user, isAuthenticcated, loading, loginContext y logoutcontext
 * _ Devuelve directamente dicho valor
 */

// Importartaciones
import { useContext } from "react"; // useContext para consumir el contexto

import { AuthContext } from "../context/authContext"; // Importar el contexto de autenticación

// Hook personalizado para acceder al estado de autenticación, para evitar repetir useContext(AuthContext) en cada componente
const useAuth = () => {
  return useContext(AuthContext);
};

// Exportar el hook para usarlo en cualquier componente
export default useAuth;
