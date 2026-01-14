/**
 * Página de inicio de sesión
 */

// Importaciones
import { useState } from "react"; // para controlar los inputs del formulario
import { useNavigate, Navigate, Link } from "react-router-dom"; // para redirigir tras el login

import useAuth from "../../auth/useAuth"; // Hook de autenticación
import { login as loginService } from "../../services/authServices";

import "./LoginPage.css"; // <--- IMPORTANTE

// Componente que representa la página de inicio de sesión
const LoginPage = () => {
  // Estados para el login
  const [email, setEmail] = useState(""); // estado para el email
  const [password, setPassword] = useState(""); // estado para la contraseña
  const [error, setError] = useState(""); // estado para mostrar errores

  // Obtener el estado y funciones de autenticación desde el contexto global
  const { loginContext, isAuthenticated, loading } = useAuth();

  // Redirigir al usuario tras el login exitoso
  const navigate = useNavigate();

  // ⏳ Mientras se comprueba la sesión (getMe)
  if (loading) {
    return <p>Cargando...</p>;
  }

  // Si ya está autenticado, redirigir al dashboard
  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  // Función que se ejecuta al enviar el formulario
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Limpiar errores anteriores
    setError(null);

    try {
      // Llamar al backend para iniciar sesión
      const data = await loginService({ email, password });

      // Actualizar el contexto con los datos del usuario
      loginContext(data.user);

      // Redirigir a "home" (ruta privada)
      navigate("/");
    } catch (error) {
      setError(error.message);
    }
  };

  // Renderizar el formulario de inicio de sesión
  return (
    <main className="auth">
      <div className="auth__card">
        {/* Título de la página */}
        <h1 className="auth__title">Iniciar sesión</h1>

        {/* Mostrar error si existe */}
        {error && <p className="auth__error">{error}</p>}

        {/* formulario de login */}
        <form className="auth__form" onSubmit={handleSubmit}>
          {/* Input de email */}
          <input
            type="email"
            className="auth__input"
            placeholder="Correo electrónico"
            value={email}
            onChange={(e) => setEmail(e.target.value)} // capturar el valor del campo email
            required
          />

          {/* Input de contraseña */}
          <input
            type="password"
            className="auth__input"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)} // capturar el valor del campo contraseña
            required
          />

          {/* Botón de envío */}
          <button className="btn btn--primary auth__submit" type="submit">
            Entrar
          </button>
        </form>

        {/* Enlace para ir al registro */}
        <p className="auth__switch">
          ¿No tienes cuenta? <Link to="/register">Regístrate</Link>
        </p>

        {/* Botón para volver a la Landing Page */}
        <button
          type="button"
          onClick={() => navigate("/")}
          className="auth__back-btn"
        >
          Inicio
        </button>

        <Link className="auth__back-link" to="/">
          ← Volver
        </Link>
      </div>
    </main>
  );
};

// Exportar la página para uso del router
export default LoginPage;
