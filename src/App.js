import React, { useState } from 'react';
import TareaForm from './TareaForm';
import ListaTareas from './ListaTareas';
import Filtros from './Filtros';

function App() {
  const [tareas, setTareas] = useState([]);
  const [filtro, setFiltro] = useState("Todas");
  const [orden, setOrden] = useState("asc");

  const agregarTarea = (texto) => {
    setTareas([
      ...tareas,
      { texto, completada: false, fecha: new Date().toISOString() }
    ]);
  };

  const eliminarTarea = (index) => {
    const nuevasTareas = [...tareas];
    nuevasTareas.splice(index, 1);
    setTareas(nuevasTareas);
  };

  const editarTarea = (index, nuevoTexto) => {
    const nuevasTareas = [...tareas];
    nuevasTareas[index].texto = nuevoTexto;
    setTareas(nuevasTareas);
  };

  const toggleCompletada = (index) => {
    const nuevasTareas = [...tareas];
    nuevasTareas[index].completada = !nuevasTareas[index].completada;
    setTareas(nuevasTareas);
  };

  const filtrarTareas = (filtro) => {
    setFiltro(filtro);
  };

  const ordenarTareas = (tipo) => {
    setOrden(tipo);
  };

  let tareasFiltradas = tareas.map((t, i) => ({ ...t, index: i }));
  if (filtro === "Pendientes") {
    tareasFiltradas = tareasFiltradas.filter((tarea) => !tarea.completada);
  } else if (filtro === "Completadas") {
    tareasFiltradas = tareasFiltradas.filter((tarea) => tarea.completada);
  }

  tareasFiltradas.sort((a, b) =>
    orden === "asc"
      ? new Date(a.fecha) - new Date(b.fecha)
      : new Date(b.fecha) - new Date(a.fecha)
  );

  return (
    <div className="container my-5">
      <div className="card shadow">
        <div className="card-body">
          <h1 className="card-title text-center mb-4">Lista de Tareas</h1>
          <TareaForm agregarTarea={agregarTarea} />
          <Filtros filtrarTareas={filtrarTareas} filtro={filtro} />
          <div className="d-flex justify-content-end gap-2 mb-3">
            <button
              className={`btn btn-sm btn-outline-primary ${orden === "asc" ? "active" : ""}`}
              onClick={() => ordenarTareas("asc")}
            >
              Más antiguas primero
            </button>
            <button
              className={`btn btn-sm btn-outline-primary ${orden === "desc" ? "active" : ""}`}
              onClick={() => ordenarTareas("desc")}
            >
              Más recientes primero
            </button>
          </div>
          <ListaTareas
            tareas={tareasFiltradas}
            eliminarTarea={eliminarTarea}
            editarTarea={editarTarea}
            toggleCompletada={toggleCompletada}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
