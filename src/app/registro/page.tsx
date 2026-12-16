import Link from "next/link";
import { LegalFooter } from "@/components/LegalFooter";
import { Portada } from "@/components/Marca";
import { Card, Input, PrimaryButton } from "@/components/ui";
import { getDict } from "@/i18n";
import { leerInvitacion } from "@/lib/invitacion";
import { coachPorCodigo } from "@/server/coaches";
import { registerAction } from "./actions";
import { Consentimiento } from "@/components/Consentimiento";

export default async function RegistroPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  const t = await getDict();
  const errores: Record<string, string | undefined> = t.acceso.registro.errores;
  // Llegó con el link de Karin: se le dice con quién va a quedar.
  const invitacion = await leerInvitacion();
  const coach = invitacion ? await coachPorCodigo(invitacion) : null;

  return (
    <div className="flex flex-col gap-6">
      <Portada t={t} titulo={t.acceso.registro.titulo} compacta />

      <div>
        {coach && (
          <p className="font-display text-[20px] font-bold capitalize tracking-[-0.02em] text-accent">
            {t.vinculos.unirse.titulo} {coach.nombre}
          </p>
        )}
        <p className="text-[15px] text-muted">{t.acceso.registro.subtitulo}</p>
      </div>

      <Card className="p-4">
        <form action={registerAction} className="flex flex-col gap-3">
          {error && (
            <p className="rounded-xl bg-danger/10 px-4 py-3 text-[14px] font-semibold text-danger">
              {errores[error] ?? t.acceso.errorGenerico}
            </p>
          )}

          <label className="label flex flex-col gap-1.5 text-muted">
            {t.acceso.registro.usuario}
            <Input
              name="username"
              required
              minLength={3}
              autoCapitalize="none"
              autoComplete="username"
            />
          </label>

          <label className="label flex flex-col gap-1.5 text-muted">
            {t.acceso.registro.contrasena}
            <Input
              name="password"
              type="password"
              required
              minLength={4}
              autoComplete="new-password"
            />
          </label>

          <PrimaryButton type="submit" className="mt-1">
            {t.acceso.registro.crearCuenta}
          </PrimaryButton>

          <p className="text-center text-[12px] text-muted">{t.acceso.registro.avisoSinCorreo}</p>
          <Consentimiento t={t} />
        </form>
      </Card>

      <p className="text-center text-[15px] text-muted">
        {t.acceso.registro.yaTienesCuenta}{" "}
        <Link href="/login" className="font-semibold text-accent">
          {t.acceso.registro.iniciaSesion}
        </Link>
      </p>

      <LegalFooter t={t} />
    </div>
  );
}
