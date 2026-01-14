/**HOME PRIVADA DEL DASHBOARAD:
 * Responsabilidad:
 *  - Página inicial del tras logear
 *  - Punto de entrada al área privada
 *  - Acecibilidades del sidebar
 */

// Importaciones
import useAuth from "../../auth/useAuth";

import "./DashboardHome.css"; // <--- IMPORTANTE

const DashboardHome = () => {
  // Extraer el onjeto 'user' desde el contexto global de autenticación
  const { user } = useAuth();

  return (
    <section className="dashboard-home">
      <h1 className="dashboard-home__title">Inicio</h1>

      {user && (
        <p className="dashboard-home__welcome">
          Bienvenido, <strong>{user.name}</strong>
        </p>
      )}

      <p className="dashboard-home__subtitle">
        Gestiona tus proyectos con Nexum
      </p>
    </section>
  );
};

export default DashboardHome;
