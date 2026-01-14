import { StrictMode } from "react";
import { createRoot } from "react-dom/client"; // Para renderizar la app en el DOM
import { BrowserRouter } from "react-router-dom";

import "./index.css";

import "./styles/reset.css";
import "./styles/variables.css";
import "./styles/globals.css";
import "./styles/layout.css";



import App from "./App.jsx"; // componente raiz de la app

import AuthProvider from "./context/authContext.jsx"; // Importar el proveedor de autenticación, para hacer disponible el estado de sesión a toda la app

// Crear la raíz de React y renderizar la aplicación
createRoot(document.getElementById("root")).render(
  // Envolver la app con AuthProvider
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>
);
