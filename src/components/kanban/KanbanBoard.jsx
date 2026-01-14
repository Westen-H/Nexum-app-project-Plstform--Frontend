/**
 * KABANBOARD
 * Responsabilidad:
 *  - Organizzar tareas por estado
 */

// Importaciones
import KanbanColumn from "./KanbanColumn"; // Componente para representar una columna en el tablero

// 🎨 CSS
import "./KanbanBoard.css";

// Estados del kanban
const STATUS_COLUMNS = ["TODO", "IN_PROGRESS", "DONE"]; // Definir los estados posibles que tendrá cada columna.

/**
 * TABLERO KANBAN
 * Responsabilidad:
 *  - Agrupar tareas por estado
 *  - Renderizar columnas
 */
const KanbanBoard = ({ tasks = [], onMoveTask, onEditTask, onDeleteTask }) => {
  return (
    <div className="kanban-board">
      {STATUS_COLUMNS.map((status) => (
        <KanbanColumn
          key={status}
          status={status}
          tasks={tasks.filter((task) => task.status === status)}
          onMoveTask={onMoveTask}
          onDeleteTask={onDeleteTask}
          onEditTask={onEditTask}
        />
      ))}
    </div>
  );
};

export default KanbanBoard;
