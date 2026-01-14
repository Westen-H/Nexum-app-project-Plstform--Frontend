/** CREATE PROJECT PAGE:
 * Responsabilidad:
 * - Crear un proyecto
 * - Enviar nombre y descripción al backend
 * - El backend asigna OWNER automáticamente
 */

// Importaciones
import { useState } from "react";
import { useNavigate } from "react-router-dom"; // hook para redirigir al usuario tras completar acciones

import apiClient from "../../api/client"; // importar el cliente para las peticiones HTTP al backend

import "./CreateProjectPage.css";

// Crear proyecto
const CreateProjectPage = () => {
  // Estados
  const [name, setName] = useState(""); // Nombre de proyecto
  const [description, setDescription] = useState(""); // Descripción opcional
  const [error, setError] = useState(null);

  // Inicializar la función de navegación
  const navigate = useNavigate();

  // Función asincrona para procesar el envío de los datos del form al backend
  const handleSubmit = async (e) => {
    // Evitar cargado por defecto
    e.preventDefault();

    // Limpiar cualquier rastro de error previo antes de una nueva petición
    setError(null);

    try {
      // Realizar la petición POST enviado los datos en formato JSON
      await apiClient("/projects", {
        method: "POST",
        body: JSON.stringify({
          name,
          description,
        }),
      });
      // Si hay exito en la creación redirigir al usuario al dashboard
      navigate("/dashboard", { replace: true }); // 'replace' evita que el usuario pueda volver atrás al formulario vacío
    } catch (error) {
      console.error("Error en la creación del proyecto", error);
      setError(error.message);
    }
  };

  return (
    <section className="create-project">
      {/* Encabezado visual de la página de creación */}
      <h1 className="create-project__title">Crear proyecto</h1>

      {/* Renderizar condicional para mostrar alertas de error al usuario */}
      {error && <p className="create-project__error">{error}</p>}

      {/* Form vinculado a la función de envio handleSumit */}
      <form className="create-project__form" onSubmit={handleSubmit}>
        <div className="create-project__field">
          <label className="create-project__label">Nombre del proyecto</label>
          <input
            type="text"
            className="create-project__input"
            value={name}
            // Actualizar el estado cada vez que el usuario escribe un carácter
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div className="create-project__field">
          <label className="create-project__label">Descripción</label>
          <textarea
            className="create-project__textarea"
            value={description}
            // Sincronizar lo escrito con el estado de descripción
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        <button
          className="btn btn--primary create-project__submit"
          type="submit"
        >
          Crear proyecto
        </button>
      </form>
    </section>
  );
};

export default CreateProjectPage;
