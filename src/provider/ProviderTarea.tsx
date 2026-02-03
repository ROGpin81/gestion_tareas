"use client";

import { useContext, useState } from "react";
import { ContextTarea } from "../context/TareaContext";
import { EstadoTarea, Tarea } from "../models/Tarea";
import { ViewReact } from "../models/ViewReact";

export default function ProviderTarea(props: ViewReact) {
  const [tareas, setTareas] = useState<Tarea[]>([]);

  function agregarTarea(t: Omit<Tarea, "id">) {
  const nuevoId = tareas.length + 1;

  const nueva: Tarea = {
    id: nuevoId,
    ...t,
  };

  setTareas([...tareas, nueva]);
  } 

  function cambiarEstado(id: number, estado: EstadoTarea) {
    const actualizado = tareas.map((t) => (t.id === id ? { ...t, estado } : t));
    setTareas(actualizado);
  }

  function eliminarTarea(id: number) {
    const filtrado = tareas.filter((t) => t.id !== id);
    setTareas(filtrado);
  }

  return (
    <ContextTarea.Provider value={{ tareas, agregarTarea, cambiarEstado, eliminarTarea }}>
      {props.children}
    </ContextTarea.Provider>
  );
}

export function useContextTarea() {
  return useContext(ContextTarea);
}
