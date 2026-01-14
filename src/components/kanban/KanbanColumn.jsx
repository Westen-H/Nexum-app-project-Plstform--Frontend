/**
 * KABANCOLUM
 * Responsabilidad:
 *  -
 */

// Importaciones
import TaskCard from "./TaskCard"; // Representa una tarjeta individual

// 🎨 CSS
import "./KanbanColumn.css";

/**
 * COLUMNA KANBAN
 * Responsabilidad:
 *  - Mostrar tarea de un estado concreto
 */
const KanbanColumn = ({ status, tasks, onMoveTask, onEditTask, onDeleteTask }) => {
  return (
    <div className="kanban-column">
      <h3 className="kanban-column__title">{status}</h3>

      <div className="kanban-column__tasks">
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            currentStatus={status}
            onMoveTask={onMoveTask}
            onDeleteTask={onDeleteTask}
            onEditTask={onEditTask}
          />
        ))}
      </div>
    </div>
  );
};

export default KanbanColumn;
