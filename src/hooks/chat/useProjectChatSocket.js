/**
 * Hook para gestionar el chat en tiempo real de un proyecto:
 * Responsabilidad:
 *  - Conecta vía Socket.IO
 *  - Escucha mensajes entrantes del proyecto
 *  - Maneja conexión/desconexión
 *  - Permite enviar mensajes
 *  - NO gestiona historial ni estado de mensajes (delegado al componente padre)
 */

import { useEffect, useRef, useState } from "react";
import { io } from "socket.io-client";

// URL del backend donde vive el servidor de Socket.IO
const SOCKET_URL = import.meta.env.VITE_BACKEND_URL;

export const useProjectChatSocket = ({
  projectId,
  active,
  onNewMessage,
}) => {
  // Referencia persistente al socket para evitar reconexiones innecesarias
  const socketRef = useRef(null);

  // Estado para reflejar si el socket está conectado (útil para UX)
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    // No iniciar nada si:
    // - no existe projectId
    // - el chat no está activo en la vista actual
    if (!projectId || !active) return;

    // ============================
    // 1️ Inicializar conexión Socket.IO
    // ============================

    const socket = io(SOCKET_URL, {
      withCredentials: true, // Permite enviar cookies httpOnly para autenticación
    });

    // Guardar la instancia del socket
    socketRef.current = socket;

    // Evento de conexión exitosa
    socket.on("connect", () => {
      setConnected(true); // Marcar como conectado

      // Unirse a la sala específica del proyecto
      socket.emit("join-project-chat", { projectId });
    });

    // Escuchar mensajes nuevos emitidos por el servidor
    socket.on("new-project-message", (message) => {
      // Delegar el manejo del mensaje al componente padre
      onNewMessage(message);
    });

    // Evento de desconexión
    socket.on("disconnect", () => {
      setConnected(false);
    });

    // ============================
    // 2️ Limpieza del efecto
    // ============================

    return () => {
      socket.disconnect();
    };
  }, [projectId, active, onNewMessage]);

  // ============================
  // 3️ Función para enviar mensajes
  // ============================

  const sendMessage = (content) => {
    if (!content.trim()) return; // Evitar mensajes vacíos

    // Emitir evento al servidor con el contenido del mensaje
    socketRef.current.emit("send-project-message", {
      projectId,
      content,
    });
  };

  // Exponer solo lo necesario al componente
  return {
    sendMessage,
    connected,
  };
};
