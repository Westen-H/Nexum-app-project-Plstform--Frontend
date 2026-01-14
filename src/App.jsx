/**
 * Responsabilidad:
 * - Orquestar providers y router
 */
// Importar el componente que define todas las rutas de la aplicación
import AppRouter from "./router/AppRouter";

// Comportamiento raiz de la aplicación
function App() {
  return (
    <>
      {/* Router de la aplicación */}
      <AppRouter />
    </>
  );
}
// Exportar App para que React pueda renderizarla en main.jsx
export default App;
