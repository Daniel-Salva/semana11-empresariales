import React from 'react';

function Filtros({ filtrarTareas, filtro }) {
  return (
    <div className="mb-3 d-flex gap-2">
      <button
        className={`btn btn-outline-secondary ${filtro === "Todas" ? "active" : ""}`}
        onClick={() => filtrarTareas("Todas")}
      >
        Todas
      </button>
      <button
        className={`btn btn-outline-secondary ${filtro === "Pendientes" ? "active" : ""}`}
        onClick={() => filtrarTareas("Pendientes")}
      >
        Pendientes
      </button>
      <button
        className={`btn btn-outline-secondary ${filtro === "Completadas" ? "active" : ""}`}
        onClick={() => filtrarTareas("Completadas")}
      >
        Completadas
      </button>
    </div>
  );
}

export default Filtros;
