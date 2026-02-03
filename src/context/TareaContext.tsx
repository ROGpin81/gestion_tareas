import { createContext } from "react";
import { EstadoTarea, Tarea } from "../models/Tarea";

export const ContextTarea = createContext({
  tareas: [] as Tarea[],
  agregarTarea: (t: Omit<Tarea, "id">) => {},
  cambiarEstado: (id: number, estado: EstadoTarea) => {},
  eliminarTarea: (id: number) => {},
});
