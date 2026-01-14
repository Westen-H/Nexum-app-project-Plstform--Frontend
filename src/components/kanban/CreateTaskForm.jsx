/**
 * FORMULARIO PARA CREACIÖN DE TAREA
 * - Gestionar inputs
 * - Enviar datos al padre
 */

// Importaciones
import { useState } from "react"; // Para manejar estado interno de formulario

// 🎨 CSS
import "./CreateTaskForm.css";

/**
 * Formulario para crear una tarea
 * @param {Function} - Recibe una función del componente padre para crear la tarea
 */
const CreateTaskForm = ({ onCreate }) => {
  // Estados
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  // Función manejadora del envio del formulario
  const handleTaskForm = (e) => {
    e.preventDefault();
    if (!title.trim()) return; // Evitar tareas sin título

    onCreate({ title, description }); // Enviar los datos al componente padre

    // Limpiar campos del form al crear la tarea
    setTitle("");
    setDescription("");
  };

  return (
    <form className="task-form" onSubmit={handleTaskForm}>
      {/* Crear tarea form */}
      <input
        className="task-form__input"
        type="text"
        placeholder="Introduce un titulo"
        value={title}
        onChange={(e) => setTitle(e.target.value)} // Actualizar
      />
      <textarea
        className="task-form__textarea"
        placeholder="Descripción"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <button className="task-form__button" type="submit">
        Añadir tarjeta
      </button>
    </form>
  );
};

export default CreateTaskForm;
