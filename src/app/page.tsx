"use client";

import ProviderTarea from "../provider/ProviderTarea";
import FormularioTarea from "../components/FormularioTarea";
import TablaTareas from "../components/TablaTareas";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="w-full max-w-5xl py-16 px-4 bg-white dark:bg-black">
        <h2 className="mb-4">Gestión de Tareas</h2>

        <ProviderTarea>
          <div className="row g-4">
            <FormularioTarea />
            <TablaTareas />
          </div>
        </ProviderTarea>
      </main>
    </div>
  );
}
