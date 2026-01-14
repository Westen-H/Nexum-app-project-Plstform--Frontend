/**
 *
 */
// Importaciones
import { useState } from "react"; // para controlar los imputs del formulario
import { useNavigate, Navigate, Link } from "react-router-dom"; // para redirigir tras el registro

import useAuth from "../../auth/useAuth"; // Hook de autenticación

import { register as registerService } from "../../services/authServices";

import "./RegisterPage.css"; // <--- IMPORTANTE

// Componente que representa la página de resgistro de usuarios
const RegisterPage = () => {
  // Estados para el registro de usuario
  const [name, setName] = useState(""); // estado para el nombre
  const [email, setEmail] = useState(""); // estado para el email
  const [password, setPassword] = useState(""); // estado para la contraseña
  const [confirmPassword, setConfirmPassword] = useState(""); // estado para la confirmación de la contraseña
  const [error, setError] = useState(""); // estado para mostrar errores de registro

  // Obtener el estado y las funciones de autenticación desde el contexto global
  const { loginContext, isAuthenticated, loading } = useAuth();

  // Redirigir al usuario tras el registro exitoso, con el hook
  const navigate = useNavigate();

  // ⏳ Mientras se comprueba la sesión (getMe)
  if (loading) {
    return <p>Cargando...</p>;
  }

  // Si fuera del login ya esta autenticadi (replace: para sustituir la ruta actual en el historial de navegación en lugar de añadir una nueva)
  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace></Navigate>;
  }

  // Función que se ejecuta al enviar el formulario
  const handleSumit = async (e) => {
    e.preventDefault();

    // Limpiar errores anteriores
    setError(null);

    // Comprobar que ambas contraseñas coincidan antes de llamar al backend
    if (password !== confirmPassword) {
      // Mostrar un error de validación de UX
      setError("Las contraseñas no coinciden");
      return; // Detener el envio
    }

    try {
      // Llamar al backend para crear el usuario
      const data = await registerService({
        name,
        email,
        password,
        confirmPassword,
      });

      // Actualizar el contexto con los datos del usuario creado
      loginContext(data.user);

      // Redirigir a "home" (ruta privada)
      navigate("/");
    } catch (error) {
      console.log("ERROR COMPLETO -->", error);
      console.log("VALIDATION ERRORS -->", error.validationErrors);
      console.table(error.validationErrors);
      if (error.validationErrors && error.validationErrors.length > 0) {
        setError(error.validationErrors[0].message);
      } else {
        setError(error.message);
      }
    }
  };

  // Renderizar el formulario de registro
  return (
    <main className="auth">
      <div className="auth__card">
        {/* Título de la página */}
        <h1 className="auth__title">Register</h1>

        {/* Mostrar error si existe */}
        {error && <p className="auth__error">{error}</p>}

        {/* formulario de registro */}
        <form className="auth__form" onSubmit={handleSumit}>
          {/* Input de nombre */}
          <input
            type="text"
            className="auth__input"
            placeholder="Nombre"
            value={name}
            onChange={(e) => setName(e.target.value)} // capturar el valor del campo nombre
            required
          />

          {/* Input de email */}
          <input
            type="email"
            className="auth__input"
            placeholder="Correo electrónico"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          {/* Input de contraseña*/}
          <input
            type="password"
            className="auth__input"
            placeholder="contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {/* Input de repetir contraseña*/}
          <input
            type="password"
            className="auth__input"
            placeholder="Repite la contraseña"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />

          {/* Botón de envío */}
          <button className="btn btn--primary auth__submit" type="submit">
            Crear cuenta
          </button>
        </form>

        {/* Botón para volver a la Landing Page */}
        <button
          type="button"
          onClick={() => navigate("/")}
          className="auth__back-btn"
        >
          Inicio
        </button>

      </div>
    </main>
  );
};

// Exportar la página para uso del router
export default RegisterPage;
