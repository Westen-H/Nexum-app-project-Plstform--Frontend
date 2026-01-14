> # Nexum – Project Platform (Frontend)
## Descripción general

Este repositorio contiene el frontend de **Nexum – Project Platform**, una aplicación web colaborativa para la gestión de proyectos en equipo.

**Nexum** no es solo un gestor de tareas:
cada proyecto es un entorno colaborativo aislado que integra tareas tipo Kanban, chat de equipo y gestión de miembros, pensado para equipos de trabajo, entornos educativos y bootcamps.

⚠️ Este repositorio contiene exclusivamente el frontend del proyecto.

## 🛠️ Requisitos previos

Este proyecto está desarrollado con React + Vite + Yarn.
Antes de clonar y ejecutar el proyecto, asegúrate de tener instalado:

**Node.js (v18 o superior)**
- Necesario para ejecutar Vite y gestionar dependencias
  
**Yarn**
- Gestor de paquetes usado en el proyecto
  
**Git**

ℹ️ EL frontend depende de la **API** de **Nexum (backend)**, que debe estar en ejecución para que la app funcione correctamente.

🚀 Instalación y arranque en local
### 1️⃣ Clonar el repositorio

```language
git clone <URL_DEL_REPOSITORIO_FRONTEND>
cd project-platform-client
```


### 2️⃣ Instalar dependencias

```language
yarn install
```


### 3️⃣ Configurar variables de entorno

Crea un archivo **.env** en la raíz del proyecto basándote en **.env.example**.

Ejemplo:


```language
VITE_API_URL=http://localhost:4000/api/v1
```



⚠️ El archivo .env no debe subirse al repositorio.

### 4️⃣ Arrancar el servidor de desarrollo

```language
yarn dev
```



Si todo está correcto, la aplicación estará disponible en:

http://localhost:5173

## 🔐 Autenticación y control de acceso

- La autenticación se realiza mediante cookies httpOnly gestionadas por el backend.
- El frontend no maneja tokens directamente.
- Las rutas privadas están protegidas mediante:
- - ProtectedRoute
- - AuthContext

Si el usuario no tiene sesión activa, es redirigido a **/login.**

### 🧭 Estructura del frontend

El proyecto sigue una arquitectura modular y escalable:

**src/**
│**── api/**                         → Cliente HTTP centralizado
**│── auth/**                           → Hooks de autenticación
│**── components/**                     → Componentes reutilizables (UI, Kanban, Chat, etc.)
│**── context/**                        → Contextos globales (Auth, Project)
│**── hooks/**                          → Lógica reutilizable (projects, tasks, chat, contacts)
│**── layouts/**                       → Layouts persistentes
│**── pages/**                          → Páginas de la aplicación
│**── router/**                        → Definición de rutas
│**── services/**                       → Capa de comunicación con la API
**│── styles/**                         → Estilos globales


Este enfoque permite escalar la aplicación sin refactorizaciones estructurales.

###  Funcionalidades implementadas
- Zona pública
- Landing page
- Registro de usuario
- Login con validaciones y control de errores
- Zona privada (Dashboard)
- Layout persistente
- Cierre de sesión
- Listado de proyectos
- Creación de proyectos
- Zona de proyecto

Cada proyecto es un espacio aislado con:

### 📋 Tareas (Kanban)
- Columnas TODO / IN_PROGRESS / DONE
- Crear, editar y mover tareas
- Asignación de tareas
- Control de permisos por rol

### 💬 Chat del proyecto
- Envío y listado de mensajes
- Historial persistente
- Comunicación en tiempo real mediante Socket.IO

### 👥 Miembros
Listado de miembros del proyecto
Añadir miembros (solo OWNER)
Visualización de roles

### 👤 Roles de usuario
- **OWNER:** control total del proyecto
- **MEMBER:** trabajo diario en tareas y chat

Los permisos no se controlan en el frontend, solo se reflejan visualmente.
La autorización real se gestiona en el backend.

### Tecnologías utilizadas
- React
- Vite
- React Router v6
- Context API
- Yarn
- CSS modular y global
- Socket.IO (cliente)

### 🔗 Enlaces importantes

🔗 Backend (API): (URL aquí)

🔗 Frontend desplegado: (URL aquí)


###  Estado del proyecto

El frontend se encuentra en fase MVP funcional, con una base sólida preparada para futuras mejoras como:
- Perfil de usuario
- Sistema de contactos
- Archivos por proyecto
- Calendario
- Mejora de UX/UI

La arquitectura actual permite añadir estas funcionalidades sin refactorizar el núcleo