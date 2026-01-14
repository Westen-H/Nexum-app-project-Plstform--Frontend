/**
 * PROJECT EDIT PAGE
 * Responsabilidad:
 *  - Editar un proyecto existente
 *  - Reutilizar el backend como fuente de confirmación/verdad
 */

// Importaciones
import { useParams, useNavigate } from "react-router-dom";

// 🎨 CSS
import "./ProjectEditPage.css";

// Hook personalizado
import { useProjectEdit } from "../../hooks/projects/useProjectEdit";

const ProjectEditPage = () => {
  // Desestructurar el ID de la URL
  const { id: projectId } = useParams();

  // Navegación
  const navigate = useNavigate();

  /**
   * Hook de edición del proyecto
   * (carga datos, controla inputs y guarda cambios)
   */
  const {
    name,
    setName,
    description,
    setDescription,
    loading,
    error,
    onSubmit,
    resetForm, // ⚠️ debe existir en el hook
  } = useProjectEdit(projectId);

  // ⏳ Estados
  if (loading) {
    return <p className="project-edit__loading">Cargando proyecto...</p>;
  }

  // 🚫 Error al cargar o guardar
  if (error) {
    return <p style={{ color: "red" }}>{error}</p>;
  }

  // Cancelar edición y volver al detalle del proyecto
  const handleCancel = () => {
    if (typeof resetForm === "function") {
      navigate(`/dashboard/projects/${projectId}`);
    }

    // 🔑 navegación explícita (NO -1)
    navigate(`/dashboard/projects/${projectId}`);
  };

  // Renderizar el contenido del componente
  return (
    <section className="project-edit">
      <h1 className="project-edit__title">Editar Proyecto</h1>

      <form
        className="project-edit__form"
        onSubmit={(e) => {
          e.preventDefault();
          onSubmit(); // guardar cambios
        }}
      >
        <div className="project-edit__field">
          <label className="project-edit__label">
            Nombre del proyecto
          </label>
          <input
            className="project-edit__input"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div className="project-edit__field">
          <label className="project-edit__label">
            Descripción
          </label>
          <textarea
            className="project-edit__textarea"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        {/* Acciones */}
        <div className="project-edit__actions">
          <button
            type="button"
            className="project-edit__button project-edit__button--cancel"
            onClick={handleCancel}
          >
            Cancelar
          </button>

          <button
            type="submit"
            className="project-edit__button project-edit__button--submit"
          >
            Guardar cambios
          </button>
        </div>
      </form>
    </section>
  );
};

export default ProjectEditPage;
