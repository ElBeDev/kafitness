"use client";

import { useRef, useState, useTransition } from "react";
import { ImagePlus, Loader2 } from "lucide-react";
import { Card, Input, PrimaryButton } from "@/components/ui";
import { useT } from "@/i18n/client";
import { achicar } from "@/lib/achicar";
import { CATEGORIAS, RECETA_FOTO_LADO } from "@/lib/recetas";
import { guardarReceta, type ErrorReceta } from "./actions";

type Existente = {
  id: string;
  title: string;
  minutes: number | null;
  servings: number | null;
  ingredients: string;
  steps: string;
  note: string | null;
  foto: string | null;
};

const campo = "w-full rounded-xl bg-surface-2 px-4 py-3.5 text-[16px] text-foreground outline-none transition focus:ring-2 focus:ring-accent";

/**
 * El formulario para cargar o cambiar una receta. Sólo lo ve el coach. Desde el
 * panel (`enPanel`) se acomoda en dos columnas y al guardar vuelve a su tabla.
 */
export function RecetaForm({ categoria, receta, enPanel = false }: { categoria: string; receta?: Existente; enPanel?: boolean }) {
  const t = useT();
  const f = t.recetas.form;
  const archivo = useRef<HTMLInputElement>(null);
  const [foto, setFoto] = useState<Blob | null>(null);
  const [vista, setVista] = useState<string | null>(receta?.foto ?? null);
  const [quitar, setQuitar] = useState(false);
  const [error, setError] = useState<ErrorReceta | null>(null);
  const [guardando, empezar] = useTransition();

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
      const r = await guardarReceta(datos);
      if (r?.error) setError(r.error);
    });
  }

  return (
    <form onSubmit={enviar} className="flex flex-col gap-5">
      {receta && <input type="hidden" name="id" value={receta.id} />}
      {enPanel && <input type="hidden" name="destino" value="panel" />}

      <div className={enPanel ? "grid gap-5 lg:grid-cols-2 lg:items-start" : "contents"}>
      <div className="flex flex-col gap-5">
      <Card className="flex flex-col gap-4 p-4">
        <label className="label flex flex-col gap-1.5 text-muted">
          {f.titulo}
          <Input name="title" required maxLength={120} defaultValue={receta?.title} />
        </label>

        <label className="label flex flex-col gap-1.5 text-muted">
          {f.categoria}
          <select name="category" defaultValue={categoria} className={campo}>
            {CATEGORIAS.map((c) => (
              <option key={c.slug} value={c.slug}>
                {t.recetas.categorias[c.slug]}
              </option>
            ))}
          </select>
        </label>

        <div className="grid grid-cols-2 gap-3">
          <label className="label flex flex-col gap-1.5 text-muted">
            {f.minutos}
            <Input name="minutes" type="number" inputMode="numeric" min={1} max={1440} defaultValue={receta?.minutes ?? ""} />
          </label>
          <label className="label flex flex-col gap-1.5 text-muted">
            {f.porciones}
            <Input name="servings" type="number" inputMode="numeric" min={1} max={99} defaultValue={receta?.servings ?? ""} />
          </label>
        </div>
      </Card>

      <Card className="flex flex-col gap-3 p-4">
        <p className="label text-muted">{f.foto}</p>
        {vista && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={vista} alt="" className="aspect-[4/3] w-full rounded-tile object-cover" />
        )}
        <input ref={archivo} name="archivo" type="file" accept="image/*" className="hidden" onChange={elegir} />
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => archivo.current?.click()}
            className="flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-surface-2 text-[15px] font-semibold transition active:scale-[0.98]"
          >
            <ImagePlus className="h-4 w-4" />
            {vista ? f.cambiarFoto : f.elegirFoto}
          </button>
          {vista && (
            <button
              type="button"
              onClick={() => {
                setFoto(null);
                setVista(null);
                setQuitar(Boolean(receta?.foto));
                if (archivo.current) archivo.current.value = "";
              }}
              className="h-11 rounded-full border border-border px-5 text-[15px] font-semibold text-muted"
            >
              {f.quitarFoto}
            </button>
          )}
        </div>
        <p className="text-[13px] text-faint">{f.fotoAyuda}</p>
      </Card>
      </div>

      <Card className="flex flex-col gap-4 p-4">
        <label className="label flex flex-col gap-1.5 text-muted">
          {f.ingredientes}
          <textarea name="ingredients" rows={6} maxLength={4000} defaultValue={receta?.ingredients} className={`${campo} normal-case tracking-normal`} />
          <span className="text-[13px] font-normal normal-case tracking-normal text-faint">{f.ingredientesAyuda}</span>
        </label>
        <label className="label flex flex-col gap-1.5 text-muted">
          {f.preparacion}
          <textarea name="steps" rows={8} maxLength={8000} defaultValue={receta?.steps} className={`${campo} normal-case tracking-normal`} />
          <span className="text-[13px] font-normal normal-case tracking-normal text-faint">{f.preparacionAyuda}</span>
        </label>
        <label className="label flex flex-col gap-1.5 text-muted">
          {f.nota}
          <textarea name="note" rows={2} maxLength={600} defaultValue={receta?.note ?? ""} className={`${campo} normal-case tracking-normal`} />
          <span className="text-[13px] font-normal normal-case tracking-normal text-faint">{f.notaAyuda}</span>
        </label>
      </Card>
      </div>

      {error && (
        <p role="alert" className="rounded-xl bg-danger/10 px-4 py-3 text-[14px] font-semibold text-danger">
          {f.errores[error]}
        </p>
      )}

      <PrimaryButton type="submit" disabled={guardando} className={enPanel ? "lg:w-auto lg:self-start lg:px-10" : ""}>
        {guardando && <Loader2 className="h-4 w-4 animate-spin" />}
        {guardando ? f.guardando : f.guardar}
      </PrimaryButton>
    </form>
  );
}
