import React, { useState } from 'react';

function Tarea({ tarea, onDelete, onEdit, completada, onToggleCompletada, fecha }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedText, setEditedText] = useState(tarea);
  const [error, setError] = useState("");

  const handleEditClick = () => {
    setIsEditing(true);
  };

  const handleSaveClick = () => {
    if (editedText.trim() === "") {
      setError("La tarea no puede estar vacía.");
      return;
    }
    if (editedText.length > 80) {
      setError("La tarea es demasiado larga (máx. 80 caracteres).");
      return;
    }
    onEdit(editedText);
    setIsEditing(false);
    setError("");
  };

  return (
    <li className={`list-group-item d-flex align-items-center justify-content-between ${completada ? "list-group-item-success" : ""}`}>
      <div className="d-flex align-items-center gap-2 flex-fill">
        <input type="checkbox" checked={completada} onChange={onToggleCompletada} className="form-check-input" />
        {isEditing ? (
          <>
            <input
              className="form-control"
              type="text"
              value={editedText}
              maxLength={80}
              onChange={(e) => setEditedText(e.target.value)}
            />
            <button className="btn btn-success btn-sm ms-2" onClick={handleSaveClick}>
              Guardar
            </button>
            {error && (
              <span className="alert alert-danger py-1 my-0 ms-2">{error}</span>
            )}
          </>
        ) : (
          <>
            <span className={completada ? "text-decoration-line-through" : ""}>{tarea}</span>
            <span className="text-muted ms-3" style={{ fontSize: "0.85em" }}>
              {fecha ? new Date(fecha).toLocaleString() : ""}
            </span>
            <button className="btn btn-danger btn-sm ms-2" onClick={onDelete}>
              Eliminar
            </button>
            <button className="btn btn-secondary btn-sm ms-2" onClick={handleEditClick}>
              Editar
            </button>
          </>
        )}
      </div>
    </li>
  );
}

export default Tarea;
