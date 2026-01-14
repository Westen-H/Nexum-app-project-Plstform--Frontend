/* Cliente HTTP centralizado --> (fetch/axios) 
    _ Objetivo de este paso
    _ Tener una única puerta para hablar con el backend
    _ Enviar cookies httpOnly correctamente
    _ Centralizar errores y configuración
    _ Evitar fetch repartido por componente
*/

// Definir la URL base del backend usando variable de estado de Vite
// cambiar de entorno sin modificar el código
const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:4000/api/v1";

// Función centralizada para todas las peticiones HTTP al backend
const apiClient = async (endpoint, options = {}) => {
    try {
        // Ejecutar la petición HTTP usando fetch
        const response = await fetch(`${API_BASE_URL}${endpoint}`, {
            
            //Indicar que el navegador ha de enviar cookies httpOnly
            credentials: "include",

            // Definir headers comunes para peticiones JSON
            headers: {
                // Indicar que se envia JSON solo si hay body
                ...(options.body ? { "Content-Type": "application/json" } : {}),

                // Permitir sobrescribir o añadir headers específicos
                ...options.headers,
            },

            // Permitir definir método, body, etc. desde fuera
            ...options,
        })

        // ===========================================
        //     Manejo de errores HTTP (4xx / 5xx)
        // ===========================================

        // Si el status HTTP indica error (4xx o 5xx)
        if (!response.ok) {
            // Intentar leer el cuerpo de error del backend
            const errorData = await response.json().catch(() => null);

            // Crear un Error con el mensaje del backend o uno genérico
            const error = new Error(
                errorData?.message || "Error en la petición"
            );

            // Adjuntar errores de validación si existen (Zod)
            if (errorData?.errors) {
                error.validationErrors = errorData.errors;
            }

            // Lanzar error para que lo maneje el componente que llamó en frontend
            throw error;
        }

        // ===============================================
        //  Respuesta sin contenido (ej: DELETE exitoso)
        // ===============================================

        // Si la respuesta no tiene contenido 
        if (response.status === 204) {
            return null
        }

        // Convertir la respuesta a JSON y devolverla
        return await response.json();
    } catch (error) {
        // Mostrar el error en consola para depuración global
        console.error("API error", error);

        // Re-lanzar el error para no silenciarlo
        throw error;
    }
};

// Exportar el cliente para usarlo en el servidor y context
export default apiClient;