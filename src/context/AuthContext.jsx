/* Sistema de autenticación global : permite que cualquier componente de la app sepa si el usuario está logueado, quién es y cómo cerrar sesión.
    _ createContext --> crea un contexto, y guardará la información global
    _ useState --> mantiene y cambia los estados internos
    _ useEffect --> ejecuta código al montar el componente
    _ getMe --> pide al backend los datos del usuario autenticado
    _ logoutService --> cierra sesión en el backend
 */

// Importar funciones necesarias de React
import { createContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

// Importar el servicio de autenticación: login, logout y getMe
import { getMe, logout as logoutService } from "../services/authServices";

// Crear contexto global, de autenticación: (estado de sesión)
const AuthContext = createContext();

// Crear AuthProvider (Proveedor de la autorización indispensable) --> quien guarda los datos, solo se puede acceder a los datos por medio de él. Es un componente de orden superior High Order Component, envuelve la app y gestiona la sesión global
/**
 * componente que envuelve toda la aplicación y gestiona:
 *  - si el usuario esta autenticado (isAuthenticated)
 *  - los datos del usuario (user)
 *  - si la app está comprobando la sesión (loading)
 *  - Funciones para login y logout
 *  - children: todo lo que está dentro del provider.
 * @param {Object} param0
 * @returns
 */
const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false); // Estado que indica si hay sesión activa
  const [user, setUser] = useState(null); // Estado para guardar la información del usuario autenticado
  const [loading, setLoading] = useState(true); // Estado para saber si la sesión ya fue comprobada, para evitar render incorrecto al inicio

  const navigate = useNavigate();

  // useEffect que se ejecuta una vez al montar la app, para comprobar si hay una sesión activa
  useEffect(() => {
    const checkSession = async () => {
      try {
        // Llamar al backend para saber quién es el usuario
        const userData = await getMe();

        // Si devuelve datos, hay sesión valida
        setUser(userData);
        setIsAuthenticated(true);
      } catch (error) {
        console.error("Error al comprobar sesión", error);
        // Si falla, no hay sesión activa
        setUser(null);
        setIsAuthenticated(false);
      } finally {
        // Indicar que la comprobación ha terminado
        setLoading(false);
      }
    };
    // Ejecutar la comprobación de sesión
    checkSession();
  }, []);

  // Llamar a la función tras un login exitoso, y actualizar el estado con los datos del usuario
  const loginContext = (userData) => {
    setUser(userData);
    setIsAuthenticated(true);
  };

  // Función para cerrar sesión: Llama al backend y limpia el estado local
  const logoutContext = async () => {
    try {
      await logoutService();
    } catch (error) {
      console.error("Error al cerrar sesión:", error);
      // aunque falle backend, limpiar frontend
    } finally {
      setUser(null);
      setIsAuthenticated(false);
      navigate("/login", { replace: true });
    }
  };

  // Proveerel contexto a los componentes hijos
  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        user,
        loading,
        loginContext,
        logoutContext,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// Exportar el proveedor para envolver la app
export default AuthProvider;

// Exportar el contexto para que lo consuma useAuth
export { AuthContext };
