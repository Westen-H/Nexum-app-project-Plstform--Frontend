/**
 * CONTENEDOR PRINCIPAL DEL KANBAN
 * Responsabilidad:
 *  - obtener tareas del proyecto mediante el hook personalizado
 *  - crear tareas
 *  - mover tareas entre columnas
 *  - editar y eliminar tareas
 *  - gestionar estados globales (loading / error)
 */

// Importaciones
import { useParams } from "react-router-dom";

// Hook personalizado que gestiona toda la lógica de tareas
import { useProjectTasks } from "../../../../hooks/tasks/useProjectTasks.js";

// Componentes Kanban
import CreateTaskForm from "../../../../components/kanban/CreateTaskForm";
import KanbanBoard from "../../../../components/kanban/KanbanBoard";


const ProjectTasksPage = () => {
  // Obtener el ID del proyecto desde la URL
  const { id: projectId } = useParams();

  /**
   * Hook principal de tareas del proyecto
   * Proporciona:
   *  - lista de tareas
   *  - estados de carga y error
   *  - funciones CRUD (crear, mover, editar, eliminar)
   */
  const {
    tasks,
    loading,
    error,
    createTask,
    moveTask,
    editTask,
    deleteTask,
  } = useProjectTasks(projectId);

  // ⏳ Estados de control de UI
  if (loading) return <p>Cargando tareas...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <section>
      <h2>Kanban del proyecto</h2>

      {/* formulario de creación */}
      <CreateTaskForm onCreate={createTask} />

      <hr />

      {/* Tablero Kanban */}
      <KanbanBoard
        tasks={tasks}
        onMoveTask={moveTask}
        onEditTask={editTask}
        onDeleteTask={deleteTask}
      />
    </section>
  );
};

export default ProjectTasksPage;
