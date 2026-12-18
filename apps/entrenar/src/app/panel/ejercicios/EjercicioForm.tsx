"use client";

import { useRef, useState, useTransition } from "react";
import { ImagePlus, Loader2 } from "lucide-react";
import { ExerciseThumb } from "@/components/ExerciseThumb";
import { useT } from "@/i18n/client";
import { achicar } from "@/lib/achicar";
import { BODY_PARTS } from "@/lib/body-parts";
import { equipoLabel } from "@/lib/equipos";
import { RECETA_FOTO_LADO } from "@/lib/recetas";
import { area, botonPrimario, botonSecundario, Caja, Campo, campo } from "../ui";
import { guardarEjercicioAccion, type ErrorEjercicio } from "./actions";

const MEDIDAS = ["reps", "hold", "minutes", "seconds"] as const;

export type EjercicioEditable = {
  id: string;
  nameEs: string;
  /** El nombre en inglés del catálogo externo; null en los creados acá. */
  original: string | null;
  bodyPart: string;
  equipment: string;
  measure: string;
  /** Los pasos en español, uno por renglón. */
  pasos: string;
  /** Los pasos del catálogo en inglés, de referencia. */
  enIngles: string[];
  hidden: boolean;
  imagen: string | null;
  /** La animación del catálogo, que es lo que queda al quitar la foto propia. */
  catalogo: string | null;
  /** La imagen actual es una foto subida desde acá. */
  conFoto: boolean;
  series: number;
};

/**
 * El formulario de un ejercicio del catálogo (docs/app/plan-panel-app.md, fase
 * 3). Sin `ejercicio`, crea uno nuevo. Con `soloLectura` muestra todo pero no
 * deja cambiar nada: es para un coach que no administra la app.
 */
export function EjercicioForm({
  ejercicio,
  equipos,
  volver,
  soloLectura = false,
}: {
  ejercicio?: EjercicioEditable;
  equipos: string[];
  volver: string;
  soloLectura?: boolean;
}) {
  const t = useT();
  const f = t.panel.ejercicios.form;
  const archivo = useRef<HTMLInputElement>(null);
  const [foto, setFoto] = useState<Blob | null>(null);
  const [vista, setVista] = useState<string | null>(ejercicio?.imagen ?? null);
  const [quitar, setQuitar] = useState(false);
  const [medida, setMedida] = useState(ejercicio?.measure ?? "reps");
  const [error, setError] = useState<ErrorEjercicio | null>(null);
  const [guardando, empezar] = useTransition();
  const tieneFotoPropia = Boolean(foto) || (Boolean(ejercicio?.conFoto) && !quitar);

  async function elegir(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const chica = await achicar(file, RECETA_FOTO_LADO);
      setFoto(chica);
      setQuitar(false);
      setVista(URL.createObjectURL(chica));
      setError(null);
    } catch {
      setError("foto");
    }
  }

  function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const datos = new FormData(e.currentTarget);
    datos.delete("archivo");
    if (foto) datos.set("foto", new File([foto], "foto.jpg", { type: "image/jpeg" }));
    if (quitar) datos.set("quitarFoto", "1");
    setError(null);
    empezar(async () => {
      const r = await guardarEjercicioAccion(datos);
      if (r?.error) setError(r.error);
    });
  }

  return (
    <form onSubmit={enviar} className="flex flex-col gap-5">
      {ejercicio && <input type="hidden" name="id" value={ejercicio.id} />}
      <input type="hidden" name="volver" value={volver} />

      <fieldset disabled={soloLectura} className="grid min-w-0 gap-5 lg:grid-cols-2 lg:items-start">
        <div className="flex min-w-0 flex-col gap-5">
          <Caja className="flex flex-col gap-4 p-5">
            <Campo etiqueta={f.nombre} ayuda={ejercicio?.original ? `${f.original}: ${ejercicio.original}` : f.nombreAyuda}>
              <input name="nameEs" required minLength={2} maxLength={120} defaultValue={ejercicio?.nameEs} className={campo} />
            </Campo>

            <div className="grid gap-4 sm:grid-cols-2">
              <Campo etiqueta={f.zona}>
                <select name="bodyPart" required defaultValue={ejercicio?.bodyPart ?? ""} className={campo}>
                  <option value="" disabled>
                    —
                  </option>
                  {BODY_PARTS.map((b) => (
                    <option key={b.value} value={b.value}>
                      {t.ejercicios.partes[b.value as keyof typeof t.ejercicios.partes]}
                    </option>
                  ))}
                </select>
              </Campo>
              <Campo etiqueta={f.equipo}>
                {/* Se escribe y se elige por el nombre que se ve; al guardar vuelve al valor del catálogo. */}
                <input name="equipment" list="equipos" maxLength={60} defaultValue={equipoLabel(ejercicio?.equipment, t)} placeholder={f.sinEquipo} className={campo} />
                <datalist id="equipos">
                  {equipos
                    .map((e) => equipoLabel(e, t))
                    .sort((a, b) => a.localeCompare(b))
                    .map((nombre) => (
                      <option key={nombre} value={nombre} />
                    ))}
                </datalist>
              </Campo>
            </div>
          </Caja>

          <Caja className="flex flex-col gap-3 p-5">
            <p className="label text-muted">{f.medida}</p>
            <div className="grid gap-2 sm:grid-cols-2">
              {MEDIDAS.map((m) => (
                <label
                  key={m}
                  className={`flex cursor-pointer flex-col gap-0.5 rounded-lg border p-3 transition ${
                    medida === m ? "border-accent bg-accent/8" : "border-border hover:bg-surface-2"
                  }`}
                >
                  <span className="flex items-center gap-2 text-[14px] font-semibold">
                    <input type="radio" name="measure" value={m} checked={medida === m} onChange={() => setMedida(m)} className="accent-[#ea0975]" />
                    {t.panel.ejercicios.medidas[m]}
                  </span>
                  <span className="pl-6 text-[13px] text-muted">{t.panel.ejercicios.medidasAyuda[m]}</span>
                </label>
              ))}
            </div>
            {ejercicio && ejercicio.series > 0 && medida !== ejercicio.measure && (
              <p role="status" className="rounded-lg bg-warning/12 px-3 py-2 text-[13px] font-semibold text-warning">
                {f.medidaAviso(ejercicio.series)}
              </p>
            )}
          </Caja>

          <Caja className="p-5">
            <label className="flex cursor-pointer items-start gap-3">
              <input type="checkbox" name="hidden" defaultChecked={ejercicio?.hidden} className="mt-1 h-4 w-4 accent-[#ea0975]" />
              <span>
                <span className="block text-[15px] font-semibold">{f.oculto}</span>
                <span className="block text-[13px] text-muted">{f.ocultoAyuda}</span>
              </span>
            </label>
          </Caja>
        </div>

        <div className="flex min-w-0 flex-col gap-5">
          <Caja className="flex flex-col gap-3 p-5">
            <p className="label text-muted">{f.foto}</p>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
              {/* La clave rehace la miniatura cuando cambia la imagen. */}
              <ExerciseThumb key={vista ?? "sin"} src={vista} alt="" eager aire={!tieneFotoPropia} className="aspect-square w-full shrink-0 rounded-lg sm:w-44" />
              <div className="flex min-w-0 flex-1 flex-col gap-2">
                <input ref={archivo} name="archivo" type="file" accept="image/*" className="hidden" onChange={elegir} />
                <button type="button" onClick={() => archivo.current?.click()} className={botonSecundario}>
                  <ImagePlus className="h-4 w-4" />
                  {tieneFotoPropia ? f.cambiarFoto : f.elegirFoto}
                </button>
                {tieneFotoPropia && (
                  <button
                    type="button"
                    onClick={() => {
                      setFoto(null);
                      setVista(ejercicio?.catalogo ?? null);
                      setQuitar(Boolean(ejercicio?.conFoto));
                      if (archivo.current) archivo.current.value = "";
                    }}
                    className="h-10 rounded-full text-[14px] font-semibold text-muted hover:text-danger"
                  >
                    {f.quitarFoto}
                  </button>
                )}
                <p className="text-[13px] text-faint">{f.fotoAyuda}</p>
              </div>
            </div>
          </Caja>

          <Caja className="flex flex-col gap-4 p-5">
            <Campo etiqueta={f.instrucciones} ayuda={f.instruccionesAyuda}>
              <textarea name="pasos" rows={8} maxLength={6000} defaultValue={ejercicio?.pasos} className={area} />
            </Campo>
            {ejercicio && ejercicio.enIngles.length > 0 && (
              <details className="rounded-lg bg-surface-2 px-4 py-3" open={!ejercicio.pasos}>
                <summary className="cursor-pointer text-[13px] font-semibold text-muted">{f.enIngles}</summary>
                <p className="mt-2 text-[13px] text-faint">{f.enInglesAyuda}</p>
                <ol lang="en" className="mt-2 list-decimal space-y-1.5 pl-5 text-[14px] text-muted">
                  {ejercicio.enIngles.map((paso, i) => (
                    <li key={i}>{paso}</li>
                  ))}
                </ol>
              </details>
            )}
          </Caja>
        </div>
      </fieldset>

      {error && (
        <p role="alert" className="rounded-lg bg-danger/10 px-4 py-3 text-[14px] font-semibold text-danger">
          {f.errores[error]}
        </p>
      )}

      {!soloLectura && (
        <div>
          <button type="submit" disabled={guardando} className={`${botonPrimario} h-12 px-8 text-[15px]`}>
            {guardando && <Loader2 className="h-4 w-4 animate-spin" />}
            {guardando ? t.panel.comun.guardando : ejercicio ? f.guardar : f.crear}
          </button>
        </div>
      )}
    </form>
  );
}
