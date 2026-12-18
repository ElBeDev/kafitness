/** Mientras llega una sección del panel: el menú se queda y esto ocupa el lugar. */
export default function PanelLoading() {
  const bloque = "animate-pulse rounded-card bg-surface-2";
  return (
    <div className="flex flex-col gap-6" aria-busy="true" aria-live="polite">
      <div className="flex flex-col gap-2">
        <div className="h-9 w-56 animate-pulse rounded-lg bg-surface-2" />
        <div className="h-4 w-80 max-w-full animate-pulse rounded-lg bg-surface-2" />
      </div>
      <div className={`h-11 max-w-xl ${bloque}`} />
      <div className={`h-96 ${bloque}`} />
    </div>
  );
}
