"use client";

import { useRef, useState, useTransition } from "react";
import { ImagePlus, Loader2 } from "lucide-react";
import { Card, Input, PrimaryButton } from "@/components/ui";
import { useT } from "@/i18n/client";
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

/**
 * Achica la foto antes de subirla: una del teléfono pesa varios MB y acá queda
 * en unos 150 KB. El navegador ya aplica la orientación al dibujarla.
 */
async function achicar(file: File): Promise<Blob> {
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    const escala = Math.min(1, RECETA_FOTO_LADO / Math.max(img.naturalWidth, img.naturalHeight));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(img.naturalWidth * escala);
    canvas.height = Math.round(img.naturalHeight * escala);
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("canvas");
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    return await new Promise<Blob>((resolve, reject) =>
      canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("toBlob"))), "image/jpeg", 0.82),
    );
  } finally {
    URL.revokeObjectURL(url);
  }
}

const campo = "w-full rounded-xl bg-surface-2 px-4 py-3.5 text-[16px] text-foreground outline-none transition focus:ring-2 focus:ring-accent";

/** El formulario para cargar o cambiar una receta. Sólo lo ve el coach. */
export function RecetaForm({ categoria, receta }: { categoria: string; receta?: Existente }) {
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
      const chica = await achicar(file);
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

      {error && (
        <p role="alert" className="rounded-xl bg-danger/10 px-4 py-3 text-[14px] font-semibold text-danger">
          {f.errores[error]}
        </p>
      )}

      <PrimaryButton type="submit" disabled={guardando}>
        {guardando && <Loader2 className="h-4 w-4 animate-spin" />}
        {guardando ? f.guardando : f.guardar}
      </PrimaryButton>
    </form>
  );
}
