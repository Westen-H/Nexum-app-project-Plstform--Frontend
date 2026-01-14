/*
 * Responsabilidad:
 *  - Definir rutas públicas y privadas
 *  - Conectar layouts y páginas
 */

// Importar los componentes necesarios para definir rutas en react
import { Routes, Route } from "react-router-dom";

// seguridad
import ProtectedRoute from "./ProtectedRoute"; // para seguridad de las rutas privadas

// layouts
import DashboardLayout from "../layouts/DashboardLayout";
// import ProjectLayout from "../layouts/ProjectLayout";

//Páginaas públicas
import LandingPage from "../pages/public/LandingPage";
import LoginPage from "../pages/public/LoginPage";
import RegisterPage from "../pages/public/RegisterPage";

// Páginas dashboard
import DashboardHome from "../pages/dashboard/DashboardHome";
import ProjectsPage from "../pages/dashboard/ProjectsPage";
import CreateProjectPage from "../pages/dashboard/CreateProjectPage";

// Páginas de proyecto
import ProjectDetailPage from "../pages/dashboard/ProjectDetailPage";
import ProjectEditPage from "../pages/dashboard/ProjectEditPage";

import ProjectTasksPage from "../pages/dashboard/projects/tasks/ProjectTasksPage";
import ProjectMessagesPage from "../pages/dashboard/projects/chat/ProjectMessagesPage";
import ProjectFilesPage from "../pages/dashboard/projects/files/ProjectFilesPage";
import ProjectMembersPage from "../pages/dashboard/projects/members/ProjectMembersPage";
import ProjectCalendarPage from "../pages/dashboard/projects/calendar/ProjectCalendarPage";


// Crear componente encargado exclusivamente de definir la navegación de la app
const AppRouter = () => {
  // BrowserRouter habilita la navegación usando la URL del navegador
  return (
    <>
      <Routes>
        {/* 🌍 ========== Rutas públicas ========== 🌍 */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* 🔐 ========== Rutas privada ========== 🔐 */}
        <Route element={<ProtectedRoute />}>
          {" "}
          {/* ProtectedRoute una sola vez */}
          <Route path="/dashboard" element={<DashboardLayout />}>
            {/* Dashboard */}
            <Route index element={<DashboardHome />} />

            {/* Proyectos*/}
            <Route path="projects" element={<ProjectsPage />} />
            <Route path="projects/new" element={<CreateProjectPage />} />

            {/* ENTORNO DE PROYECTO */}
            <Route path="projects/:id">
              <Route index element={<ProjectDetailPage />} />
              <Route path="edit" element={<ProjectEditPage />} />
              <Route path="tasks" element={<ProjectTasksPage />} />
              <Route path="chat" element={<ProjectMessagesPage />} />
              <Route path="files" element={<ProjectFilesPage />} />
              <Route path="members" element={<ProjectMembersPage />} />
              <Route path="calendar" element={<ProjectCalendarPage />} />
            </Route>
          </Route>
        </Route>

        {/* 404 */}
        <Route path="*" element={<h2>404 - Página no encontrada</h2>} />
      </Routes>
    </>
  );
};

// Exportar el router para que app.jsx lo utilice
export default AppRouter;
