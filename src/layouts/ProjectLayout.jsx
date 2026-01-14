import { Outlet, useParams } from "react-router-dom";
import { useEffect, useState } from "react";

import { getProjectById } from "../services/projectsServices";
import { ProjectProvider } from "../context/ProjectContext";


const ProjectLayout = () => {
  const { id: projectId } = useParams();

  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProject = async () => {
      try {
        const response = await getProjectById(projectId);
        setProject(response.data);
      } catch (err) {
        console.error(err);
        setError("No se pudo cargar el proyecto");
      } finally {
        setLoading(false);
      }
    };

    fetchProject();
  }, [projectId]);

  if (loading) return <p>Cargando proyecto...</p>;
  if (error) return <p>{error}</p>;

  return (
    <ProjectProvider project={project}>
      <section>
        <header>
          <h2>{project.name}</h2>
        </header>

        <hr />

        {/* Subrutas del proyecto */}
        <Outlet key={location.pathname} />

      </section>
    </ProjectProvider>
  );
};

export default ProjectLayout;
