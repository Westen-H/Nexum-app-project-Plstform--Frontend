/**
 * PÁGINA DE MIEMBROS DEL PROYECTO
 * Responsabilidades:
 *  - Orquestar la gestión de miembros del proyecto
 *  - Conectar hook + componentes de UI
 *  - Renderizar buscador y lista de miembros
 */

import { useParams } from "react-router-dom";

// Hook de miembros
import { useProjectMembers } from "../../../../hooks/projects/useProjectMembers";

// Componentes
import MemberSearchForm from "../../../../components/members/MemberSearchForm";

const ProjectMembersPage = () => {
  // ============================
  // Obtener ID del proyecto
  // ============================

  const { id: projectId } = useParams();

  // ============================
  // Hook de miembros
  // ============================

  const {
    members,
    searchResult,
    loading,
    error,
    success,
    searchUser,
    addMember,
  } = useProjectMembers(projectId);

  // ============================
  // Render
  // ============================

  return (
    <section>
      <h2>Miembros del proyecto</h2>

      {/* Buscador de usuarios */}
      <MemberSearchForm
        onSearch={searchUser}
        onAdd={addMember}
        searchResult={searchResult}
        loading={loading}
        error={error}
        success={success}
      />

      <hr />

      {/* Lista de miembros */}
      <section>
        <h4>Miembros actuales</h4>

        {loading && <p>Cargando miembros...</p>}

        {!loading && members.length === 0 && (
          <p>No hay miembros en este proyecto</p>
        )}

        {!loading &&
          members.map((member) => (
            <div key={member.id}>
              <strong>{member.user.name}</strong>{" "}
              <span>({member.user.email})</span>
              <span> — {member.role}</span>
            </div>
          ))}
      </section>
      
    </section>
    
  );
};

export default ProjectMembersPage;
