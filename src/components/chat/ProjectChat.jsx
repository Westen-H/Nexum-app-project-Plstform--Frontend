/**
 * COMPONENTE DE CHAT DEL PROYECTO
 * Responsabilidades:
 *  - mostrar mensajes en tiempo real (más historial)
 *  - gestión del envío
 *  - reflejar el estado de conexión del socket
 */

// Importaciones
import { useState, useCallback } from "react";

// Hooks personalizados
import { useProjectMessages } from "../../hooks/chat/useProjectMessages";
import { useProjectChatSocket } from "../../hooks/chat/useProjectChatSocket";


import "./ProjectChat.css";


// Crear componente que recibe el ID del proyecto para cargar su chat
const ProjectChat = ({ projectId, active }) => {
  // ============================
  // 1️ Historial de mensajes (REST)
  // ============================

  const {
    messages,
    setMessages,
    loading: loadingMessages,
  } = useProjectMessages({
    projectId,
    active,
  }); 
  

  // ============================
  // 2️ Socket (tiempo real)
  // ============================

  // Callback para añadir mensajes nuevos al historial
  const handleNewMessage = useCallback(
    (message) => {
      setMessages((prev) => [...prev, message]);
    },
    [setMessages]
  );

  // Desestructurar funcionalidades del hook del socket
  const { sendMessage, connected } = useProjectChatSocket({
    projectId,
    active,
    onNewMessage: handleNewMessage,
  });

  // ============================
  // 3️ Estado local del formulario
  // ============================

  // Estado local para controlar el contenido del textarea
  const [text, setText] = useState("");

  // Función manejadora para el envío del formulario de mensaje
  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(text); // Enviar el mensaje usando el socket
    setText(""); // Limpiar textarea después del envío
  };

  // ============================
  // 4️ Renderizado del chat
  // ============================

  return (
    <section className="project-chat">
      <h3 className="project-chat__title">Chat del Proyecto</h3>

      {/* Mensaje mientras se carga el historial */}
      {loadingMessages && (
        <p className="project-chat__connecting">
          <strong>Cargando mensajes...</strong>
        </p>
      )}

      {/* Mensaje del socket mientras se conecta */}
      {!loadingMessages && !connected && (
        <p className="project-chat__connecting">
          <strong>Conectando al chat...</strong>
        </p>
      )}

      {/* Estado: chat vacío */}
      {!loadingMessages && connected && messages.length === 0 && (
        <p className="project-chat__empty">
          No hay mensajes todavía. Sé el primero en escribir.
        </p>
      )}

      {/* Mensajes */}
      <div className="project-chat__messages">
        {messages.map((msg) => (
          <div key={msg.id} className="project-chat__message">
            <strong>{msg.sender.name}</strong>: {msg.content}
          </div>
        ))}
      </div>


      {/* Formulario para enviar mensajes */}
      <form className="project-chat__form" onSubmit={handleSubmit}>
        <textarea
          className="project-chat__textarea"
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={2}
          placeholder="Escribe un mensaje…"
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              if (!text.trim()) return;
              sendMessage(text);
              setText("");
            }
          }}
        />


        <button className="project-chat__button" type="submit">
          Enviar
        </button>
      </form>
    </section>
  );
};

// Exportar el componente para usarlo en otras partes
export default ProjectChat;
