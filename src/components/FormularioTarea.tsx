"use client";

import { useState } from "react";
import { EstadoTarea } from "../models/Tarea";
import { useContextTarea } from "../provider/ProviderTarea";

export default function FormularioTarea() {
  const { agregarTarea } = useContextTarea();

  const [titulo, setTitulo] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [estado, setEstado] = useState<EstadoTarea>("Pendiente");
  const [error, setError] = useState("");

  function guardar() {
    setError("");

    if (!titulo.trim()) {
      setError("El título es obligatorio.");
      return;
    }

    agregarTarea({
      titulo: titulo.trim(),
      descripcion: descripcion.trim(),
      estado,
    });

    setTitulo("");
    setDescripcion("");
    setEstado("Pendiente");
  }

  return (
    <div className="col-md-5">
      <h3>Agregar tarea</h3>

      <div className="mb-2">
        <input
          className="form-control"
          placeholder="Título"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
        />
      </div>

      <div className="mb-2">
        <textarea
          className="form-control"
          placeholder="Descripción"
          value={descripcion}
          onChange={(e) => setDescripcion(e.target.value)}
          rows={3}
        />
      </div>

      <div className="mb-2">
        <select className="form-select" value={estado} onChange={(e) => setEstado(e.target.value as EstadoTarea)}>
          <option value="Pendiente">Pendiente</option>
          <option value="En Proceso">En Proceso</option>
          <option value="Completada">Completada</option>
        </select>
      </div>

      {error && <div className="alert alert-warning py-2">{error}</div>}

      <button className="btn btn-primary" type="button" onClick={guardar}>
        Guardar tarea
      </button>
    </div>
  );
}
