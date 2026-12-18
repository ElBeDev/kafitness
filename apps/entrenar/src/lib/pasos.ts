/**
 * Los pasos de un ejercicio se guardan como en el catálogo original, todo en un
 * texto: "Step:1 … Step:2 …". En el panel se escriben uno por renglón.
 */

/** Del texto guardado a la lista de pasos. */
export function aPasos(guardado: string | null | undefined): string[] {
  if (!guardado) return [];
  return guardado
    .split(/Step:\s*\d+\s*/i)
    .map((s) => s.trim())
    .filter(Boolean);
}

/** De lo que se escribió (un paso por renglón) al texto que se guarda. Vacío → null. */
export function dePasos(escrito: string): string | null {
  const pasos = escrito
    .split(/\r?\n/)
    .map((r) => r.replace(/^\s*(?:[-•*]|\d+[.)])\s*/, "").trim())
    .filter(Boolean);
  return pasos.length ? pasos.map((p, i) => `Step:${i + 1} ${p}`).join(" ") : null;
}
