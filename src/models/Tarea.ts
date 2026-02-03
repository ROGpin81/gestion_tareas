export type EstadoTarea = "Pendiente" | "En Proceso" | "Completada";

export type Tarea = {
  id: number;
  titulo: string;
  descripcion: string;
  estado: EstadoTarea;
};
