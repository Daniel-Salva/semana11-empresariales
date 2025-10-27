import React, { useState } from 'react';

function TareaForm({ agregarTarea }) {
  const [texto, setTexto] = useState("");
  const [mensaje, setMensaje] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (texto.trim() === "") {
      setMensaje("¡La tarea no puede estar vacía!");
      return;
    }
    if (texto.length > 80) {
      setMensaje("La tarea es demasiado larga (máx. 80 caracteres).");
      return;
    }
    agregarTarea(texto);
    setTexto("");
    setMensaje("");
  };

  return (
    <form onSubmit={handleSubmit} className="mb-4">
      <div className="input-group">
        <input
          type="text"
          className="form-control"
          placeholder="Añadir tarea..."
          value={texto}
          maxLength={80}
          onChange={(e) => setTexto(e.target.value)}
        />
        <button className="btn btn-primary" type="submit">
          Agregar Tarea
        </button>
      </div>
      {mensaje && <div className="alert alert-danger py-1 my-2">{mensaje}</div>}
    </form>
  );
}

export default TareaForm;
