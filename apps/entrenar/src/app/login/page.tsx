import Link from "next/link";
import { LegalFooter } from "@/components/LegalFooter";
import { Portada } from "@/components/Marca";
import { Card, Input, PrimaryButton } from "@/components/ui";
import { getDict } from "@/i18n";
import { loginAction } from "./actions";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  const t = await getDict();
  const errores: Record<string, string | undefined> = t.acceso.login.errores;

  return (
    <div className="flex flex-col gap-6">
      <Portada t={t} titulo={t.acceso.portada.titulo} destacado={t.acceso.portada.destacado} />

      <p className="text-[15px] text-muted">{t.acceso.login.subtitulo}</p>

      <Card className="p-4">
        <form id="entrar" action={loginAction} className="flex scroll-mt-6 flex-col gap-3">
          {error && (
            <p className="rounded-xl bg-danger/10 px-4 py-3 text-[14px] font-semibold text-danger">
              {errores[error] ?? t.acceso.errorGenerico}
            </p>
          )}

          <label className="label flex flex-col gap-1.5 text-muted">
            {t.acceso.login.usuario}
            <Input name="username" required autoCapitalize="none" autoComplete="username" />
          </label>

          <label className="label flex flex-col gap-1.5 text-muted">
            {t.acceso.login.contrasena}
            <Input name="password" type="password" required autoComplete="current-password" />
          </label>

          <PrimaryButton type="submit" className="mt-1">
            {t.acceso.login.entrar}
          </PrimaryButton>
        </form>
      </Card>

      <p className="text-center text-[15px] text-muted">
        {t.acceso.login.sinCuenta}{" "}
        <Link href="/registro" className="font-semibold text-accent">
          {t.acceso.login.registrate}
        </Link>
      </p>

      <LegalFooter t={t} />
    </div>
  );
}
