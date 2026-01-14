/**
 * Componente de búsqueda de usuarios para añadir a un proyecto
 * Responsabilidades:
 *  - Capturar el texto de búsqueda (email / apodo / id)
 *  - Lanzar la búsqueda
 *  - Mostrar el resultado
 *  - Permitir añadir el usuario al proyecto
 */

import { useState } from "react";

const MemberSearchForm = ({
  onSearch,
  onAdd,
  searchResult,
  loading,
  error,
  success,
}) => {
  // ============================
  // Estado local del input
  // ============================

  const [query, setQuery] = useState("");

  // ============================
  // Handlers
  // ============================

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    onSearch(query);
  };

  // ============================
  // Render
  // ============================

  return (
    <section>
      <h4>Añadir miembro al proyecto</h4>

      {/* Formulario de búsqueda */}
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Email, apodo o ID del usuario"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

        <button type="submit" disabled={loading}>
          Buscar
        </button>
      </form>

      {/* Estado de carga */}
      {loading && <p>Buscando usuario...</p>}

      {/* Error */}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {/* Éxito */}
      {success && <p style={{ color: "green" }}>{success}</p>}

      {/* Resultado de la búsqueda */}
      {searchResult && (
        <div>
          <p>
            <strong>{searchResult.name}</strong> ({searchResult.email})
          </p>

          <button onClick={() => onAdd(searchResult.id)}>
            Añadir al proyecto
          </button>
        </div>
      )}
    </section>
  );
};

export default MemberSearchForm;
