import React from 'react';
import Tarea from './Tarea';

function ListaTareas({ tareas, eliminarTarea, editarTarea, toggleCompletada }) {
  return (
    <ul className="list-group">
      {tareas.map((tarea, index) => (
        <Tarea
          key={index}
          tarea={tarea.texto}
          completada={tarea.completada}
          fecha={tarea.fecha}
          onDelete={() => eliminarTarea(tarea.index)}
          onEdit={(nuevoTexto) => editarTarea(tarea.index, nuevoTexto)}
          onToggleCompletada={() => toggleCompletada(tarea.index)}
        />
      ))}
    </ul>
  );
}

export default ListaTareas;
