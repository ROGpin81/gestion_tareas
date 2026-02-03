"use client";

import { EstadoTarea, Tarea } from "../models/Tarea";
import { useContextTarea } from "../provider/ProviderTarea";

export default function TablaTareas() {
  const { tareas, cambiarEstado, eliminarTarea } = useContextTarea();

  return (
    <div className="col-md-7">
      <h3>Lista de tareas</h3>

      <table className="table table-striped align-middle">
        <thead>
          <tr>
            <th>ID</th>
            <th>Título</th>
            <th>Descripción</th>
            <th>Estado</th>
            <th style={{ width: 120 }}>Acciones</th>
          </tr>
        </thead>

        <tbody>
          {tareas.length === 0 ? (
            <tr>
              <td colSpan={5} className="text-center text-muted py-4">
                No hay tareas registradas.
              </td>
            </tr>
          ) : (
            tareas.map((t: Tarea) => (
              <tr key={t.id}>
                <td>{t.id}</td>
                <td>{t.titulo}</td>
                <td>{t.descripcion}</td>
                <td>
                  <select
                    className="form-select form-select-sm"
                    value={t.estado}
                    onChange={(e) => cambiarEstado(t.id, e.target.value as EstadoTarea)}
                  >
                    <option value="Pendiente">Pendiente</option>
                    <option value="En Proceso">En Proceso</option>
                    <option value="Completada">Completada</option>
                  </select>
                </td>
                <td>
                  <button className="btn btn-danger btn-sm" onClick={() => eliminarTarea(t.id)}>
                    Eliminar
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
