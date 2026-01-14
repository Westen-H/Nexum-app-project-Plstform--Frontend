/**PÁGINA DE PROYECTOS 
 * Responsabilidades:
 * - Mostrar listado de proyectos del usuario
 *  - Consumir backend 
 * - Punto de entrada de proyectos individuales
 */
// Importaciones
import { Link } from "react-router-dom" // Para navegar entre rutas

import { useProjects } from "../../hooks/useProjects"; // Logica del hook para listar proyectos

import "./ProjectsPage.css"; // <--- IMPORTANTE

// Crear projectPage para listar proyectos
const ProjectsPage = () => {
    // Extraer la información del hook "useProjects"
    const { projects, loading, error } = useProjects();

    // Si el hook indica carga, mostrar mensaje de espera (temporal)
    if (loading) return <p className="projects-page__loading">Cargando proyectos...</p>;

    // Si el hook reporta un fallo, mostrslo
    if (error) return <p className="projects-page__error">{error}</p>;

    // Retornar la estructura visual de la página de proyectos
     return (
        <section className="projects-page">
            <h1 className="projects-page__title">Proyectos</h1>

            {/* Evaluar si el listado de proyectos está actualmente vacio */}
            {projects.length === 0 ? (
                // Mostrar vacio si el usuario no tiene registros aun
                <p className="projects-page__empty">No tiene proyectos todavía</p>
            ) : (
                // Generar la lista de proyectos si existen datos disponibles
                <ul className="projects-page__list">
                    {/* Trasformar cada objeto del array en un elemento visible */}
                    {projects.map((project) => (
                        // Asignar el ID como clave único 
                        <li className="projects-page__item" key={project.id}>
                            {/* Crear la ruta de navegación basada en el ID real */}
                            <Link className="projects-page__link" to={`/dashboard/projects/${project.id}`}>
                                {/* mostrar el nombre del proyecto dentro del enlace  */}
                                {project.name}
                            </Link>
                        </li>
                    ))}
                </ul>
            )} 
        </section>
    )
};

export default ProjectsPage;
