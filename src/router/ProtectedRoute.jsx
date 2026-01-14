/* RUTAS PRIVADAS:
    Responsabilidades:
    _ El router decide el acceso
    _ no renderizar paginas privadas sin sesión
    _ evitar "parpadeos" mientras se comprueba /me
    _ Centralizar lógica de acceso
*/  

// Importaciones
import { Navigate, Outlet } from "react-router-dom";

import useAuth from "../auth/useAuth";

// Crear componente para proteger rutas privadas
const ProtectedRoute = () => {
    // Obtener estado de la sesión y caraga desde el contexto, desestructurar
    const { isAuthenticated, loading } = useAuth();

    // No renderizar nada mientras se comprueba la sesión
    if (loading) return null;

    // Redirigir la login si no hay sesión
    if (!isAuthenticated) {
        return <Navigate to="/login" replace />
    };

    // Si hay sesión, renderizar las rutas hijas
    return <Outlet />;
};

// Exportar el componente para usarlo en el router
export default ProtectedRoute;