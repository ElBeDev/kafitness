import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { MARCA } from "@/lib/marca";
import { RESPONSABLE, dato } from "@/lib/legal";

export const metadata: Metadata = { title: "Términos" };

const linkPrivacidad = (
  <Link href="/privacidad" className="font-semibold text-accent">
    política de privacidad
  </Link>
);

/** Términos de uso. Borrador para revisión de un abogado (docs/app/pendientes.md). */
export default function TerminosPage() {
  return (
    <LegalPage
      titulo="Términos"
      secciones={[
        {
          titulo: `Qué es ${MARCA.app}`,
          cuerpo: (
            <p>
              {MARCA.app} es la aplicación de {dato(RESPONSABLE.nombre)}, Coach Fitness y Personal Trainer, para que sus
              alumnos sigan sus rutinas, registren sus entrenamientos y vean su progreso. Al crear tu cuenta aceptás
              estos términos y la {linkPrivacidad}.
            </p>
          ),
        },
        {
          titulo: "Tu cuenta",
          cuerpo: (
            <ul>
              <li>Una cuenta por persona. Sos responsable de lo que pase con tu usuario y contraseña.</li>
              <li>
                No pedimos mail, así que <strong>no hay forma de recuperar una contraseña olvidada</strong>. Guardala
                bien.
              </li>
              <li>{MARCA.app} es para mayores de 18 años, o menores con permiso de su madre, padre o tutor.</li>
            </ul>
          ),
        },
        {
          titulo: "No es consejo médico",
          cuerpo: (
            <p>
              Lo que ves en la app, y lo que Karin te indique a través de ella sobre entrenamiento, alimentación o
              suplementos, no reemplaza la opinión de un médico ni de un nutricionista. Consultá antes de empezar o
              cambiar tu entrenamiento, sobre todo si tenés alguna condición de salud.
            </p>
          ),
        },
        {
          titulo: "Entrenar con Karin",
          cuerpo: (
            <p>
              Si te sumás a su grupo, Karin puede ver tus entrenamientos y armarte rutinas. Podés dejar el grupo cuando
              quieras desde Perfil. La app no cobra nada: lo que acuerdes con Karin (tu plan, las clases, la asesoría y
              sus precios) lo arreglás directamente con ella.
            </p>
          ),
        },
        {
          titulo: "Tus datos",
          cuerpo: (
            <p>
              Tu historial es tuyo: si dejás el grupo, lo conservás. Cómo cuidamos tus datos está en la {linkPrivacidad}.
            </p>
          ),
        },
        {
          titulo: "Uso aceptable",
          cuerpo: (
            <ul>
              <li>No intentes entrar a cuentas ajenas ni a datos que no te corresponden.</li>
              <li>No uses nombres, fotos o comentarios ofensivos, ni la app para mandar publicidad o spam.</li>
              <li>No intentes dañar, saturar o copiar el servicio.</li>
            </ul>
          ),
        },
        {
          titulo: "El servicio",
          cuerpo: (
            <p>
              Hacemos lo posible para que {MARCA.app} funcione siempre, pero puede tener fallas o interrupciones. Podemos
              cambiar o sacar funciones; si el cambio es importante, te avisamos antes.
            </p>
          ),
        },
        {
          titulo: "Suspensión y baja",
          cuerpo: (
            <p>
              Podés dejar de usar {MARCA.app} cuando quieras y pedir que se borre tu cuenta. Podemos suspender una cuenta
              que no respete estos términos.
            </p>
          ),
        },
        {
          titulo: "Responsabilidad",
          cuerpo: (
            <p>
              En lo que la ley permita, no respondemos por daños indirectos derivados del uso de la app. Nada de esto
              limita los derechos que te dan las leyes de defensa del consumidor.
            </p>
          ),
        },
        {
          titulo: "Ley aplicable y contacto",
          cuerpo: (
            <p>
              Estos términos se rigen por las leyes de la República Argentina. Para cualquier duda escribí a{" "}
              {dato(RESPONSABLE.correo)}.
            </p>
          ),
        },
      ]}
    />
  );
}
