/** 
 * MANEJO DE PERMISOS y PRESENVIA
* Llamadas a /auth (login, register, logout)
*   - Gestión del Ciclo de Vida de Sesión
*   - Cookies httpOnly
    - Sincronización de Estado Global
*/

// Importar el cliente API centralizado para usar el fetch sin repetir configuración
import apiClient from "../api/client";

// LOGIN
// Función para iniciar sesión
// Recibe las credenciales del formulario (email, password)
const login = async (credential) => {
    // Llamar al endpoint de logica del backend (Backend se encarga de crear la cookie httpOnly)
    return apiClient(
        "/auth/login", { 
            method: "POST", 
            body: JSON.stringify(credential), 
    });
};

// REGISTER
// Función para registrar un nuevo usuario
// Recibe datos del formulario de registro
const register = async (dataForm) => {
    // Llamar al endpoint de registro, si es correcto, el backend también crea la cookie
    return apiClient("/auth/register", {
        method: "POST",
        body: JSON.stringify(dataForm),
    });
};

// LOGOUT
// Función para cerrar sesión
// El backend elimina la cookie de logout
const logout = async () => {
    return apiClient("/auth/logout", {
        method: "POST",
    });
};

// SESÍON ACTUAL
// Función para obtener el usuario autenticado
// Se usa para comprobar si hay sesión activa
const getMe = async () => {
    // Llamar al endpoint que devuelve el usuario actual
    return apiClient("/auth/me");
};

// Exportar las funciones de auth
export {
    login,
    register,
    logout,
    getMe,
}