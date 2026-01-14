/**
 * UNA TARJETA DE TAREA
 * Responsabilidad:
 * - Mostrar una tarea
 * - Acciones (mover)
 */

import { useState } from "react";

// 🎨 CSS
import "./TaskCard.css";

// Estados del Kanban
const STATUS_COLUMNS = ["TODO", "IN_PROGRESS", "DONE"];

const TaskCard = ({
  task,
  currentStatus,
  onMoveTask,
  onEditTask,
  onDeleteTask,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description || "");

  const handleSave = () => {
    onEditTask(task.id, { title, description });
    setIsEditing(false);
  };

  return (
    <div className="task-card">
      {isEditing ? (
        <>
          <input
            className="task-card__input"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <textarea
            className="task-card__textarea"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <div className="task-card__actions">
            <button
              className="task-card__button"
              onClick={handleSave}
            >
              Guardar
            </button>
            <button
              className="task-card__button task-card__button--secondary"
              onClick={() => setIsEditing(false)}
            >
              Cancelar
            </button>
          </div>
        </>
      ) : (
        <>
          <strong className="task-card__title">{task.title}</strong>
          {task.description && (
            <p className="task-card__description">{task.description}</p>
          )}

          <div className="task-card__move">
            {STATUS_COLUMNS.filter((s) => s !== currentStatus).map((s) => (
              <button
                key={s}
                className="task-card__button task-card__button--secondary"
                onClick={() => onMoveTask(task.id, s)}
              >
                Mover a {s}
              </button>
            ))}
          </div>

          <div className="task-card__actions">
            <button
              className="task-card__button"
              onClick={() => setIsEditing(true)}
            >
              Editar
            </button>
            <button
              className="task-card__button task-card__button--danger"
              onClick={() => onDeleteTask(task.id)}
            >
              Eliminar
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default TaskCard;
