import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { MARCA } from "@/lib/marca";
import { RESPONSABLE, dato } from "@/lib/legal";

export const metadata: Metadata = { title: "Política de privacidad" };

/**
 * Política de privacidad según la Ley 25.326 de Protección de los Datos
 * Personales de Argentina. Borrador para revisión de un abogado. Si cambia lo
 * que la app guarda o con quién lo comparte, esto se actualiza en el mismo
 * commit y cambia `LEGAL_ACTUALIZADO`.
 */
export default function PrivacidadPage() {
  const correo = dato(RESPONSABLE.correo);
  return (
    <LegalPage
      titulo="Privacidad"
      secciones={[
        {
          titulo: "Quién es responsable de tus datos",
          cuerpo: (
            <p>
              {dato(RESPONSABLE.nombre)}, con domicilio en {dato(RESPONSABLE.domicilio)}, es responsable de los datos
              personales que se guardan en {MARCA.app}. Para cualquier consulta de privacidad escribí a {correo}.
            </p>
          ),
        },
        {
          titulo: "Qué datos guardamos",
          cuerpo: (
            <>
              <ul>
                <li>
                  <strong>De tu cuenta:</strong> nombre de usuario, contraseña (se guarda cifrada y nadie la puede leer),
                  nombre visible y, si la subís, tu foto de perfil.
                </li>
                <li>
                  <strong>De tus entrenamientos:</strong> rutinas, series (peso, repeticiones o tiempo), sesiones,
                  natación, notas, metas semanales, ejercicios propios con su foto y, si lo registrás, tu peso corporal.
                </li>
                <li>
                  <strong>De uso:</strong> la suscripción de tu navegador para mandarte notificaciones, si las activás, y
                  tus preferencias (idioma, tema, recordatorio).
                </li>
              </ul>
              <p>La app no te pide mail, teléfono ni ubicación, y no cobra ni guarda datos de pago.</p>
              <p>
                <strong>Datos que pueden ser sensibles:</strong> tu peso corporal y la información de tus entrenamientos
                pueden considerarse datos de salud. Darlos es opcional: los tratamos sólo con tu consentimiento
                expreso, que das al crear tu cuenta y al registrarlos, y los podés borrar cuando quieras.
              </p>
            </>
          ),
        },
        {
          titulo: "Para qué los usamos",
          cuerpo: (
            <>
              <ul>
                <li>Darte el servicio: tu cuenta, tus rutinas, tu registro y tu progreso.</li>
                <li>Que Karin vea tus entrenamientos, te arme rutinas y te deje comentarios, si sos parte de su grupo.</li>
                <li>El ranking, los desafíos, el XP y las medallas del grupo.</li>
                <li>Mandarte las notificaciones que actives (recordatorios, comentarios, avisos del grupo).</li>
                <li>Proteger tu cuenta, por ejemplo bloqueando el acceso después de varios intentos fallidos.</li>
              </ul>
              <p>No usamos tus datos para publicidad, ni los vendemos o alquilamos.</p>
            </>
          ),
        },
        {
          titulo: "Con quién se comparten",
          cuerpo: (
            <ul>
              <li>
                <strong>Karin</strong>, sólo mientras seas parte de su grupo: ve tus sesiones con sus series y notas, tus
                rutinas, tus metas y tu progreso. No ve tu peso corporal. Si dejás el grupo, deja de verlos en el
                momento.
              </li>
              <li>
                <strong>El resto del grupo</strong> ve tu nombre visible, tu foto, tu XP, tu rango, tus medallas y tus
                números del ranking (días, series, carga y metros). Podés salir del ranking desde Perfil.
              </li>
              <li>
                <strong>Proveedores que los procesan por nuestra cuenta:</strong> Vercel (donde vive la aplicación), Neon
                (la base de datos) y los servicios de notificaciones de tu navegador (Apple, Google o Mozilla). Pueden
                guardar los datos en servidores fuera de Argentina, por ejemplo en Estados Unidos; al crear tu cuenta
                aceptás esa transferencia.
              </li>
            </ul>
          ),
        },
        {
          titulo: "Tus derechos sobre tus datos",
          cuerpo: (
            <>
              <p>
                Podés acceder a tus datos, corregirlos, actualizarlos, pedir que se borren y retirar tu consentimiento.
                Muchas cosas las hacés desde la app: corregir o borrar series, cambiar tu nombre visible, sacar tu foto,
                salir del ranking, dejar el grupo y descargar tu historial en CSV.
              </p>
              <p>
                Para lo demás, incluido borrar tu cuenta, escribí a {correo} con tu nombre de usuario y lo que necesitás.
                Te respondemos dentro de los plazos de la Ley 25.326.
              </p>
              <p>
                El titular de los datos personales tiene la facultad de ejercer el derecho de acceso a los mismos en
                forma gratuita a intervalos no inferiores a seis meses, salvo que se acredite un interés legítimo al
                efecto, conforme lo establecido en el artículo 14, inciso 3 de la Ley Nº 25.326.
              </p>
            </>
          ),
        },
        {
          titulo: "Cookies y lo que se guarda en tu teléfono",
          cuerpo: (
            <p>
              Usamos una cookie para mantener tu sesión, otra para tu idioma y, si entrás con un link de invitación, una
              que dura una hora para recordar el código. En tu teléfono se guardan tus preferencias (tema y sonido) y, si
              te quedás sin señal, las series pendientes de subir y las páginas para verlas sin conexión. No usamos
              cookies de terceros ni de publicidad.
            </p>
          ),
        },
        {
          titulo: "Cuánto tiempo los guardamos",
          cuerpo: <p>Mientras tengas tu cuenta. Si pedís borrarla, se borran tus datos con ella.</p>,
        },
        {
          titulo: "Menores de edad",
          cuerpo: (
            <p>{MARCA.app} es para mayores de 18 años, o menores con permiso de su madre, padre o tutor.</p>
          ),
        },
        {
          titulo: "Cambios a esta política",
          cuerpo: (
            <p>
              Cualquier cambio se publica en esta página con su fecha. Si es importante, también te avisamos dentro de la
              app.
            </p>
          ),
        },
        {
          titulo: "Autoridad de control",
          cuerpo: (
            <p>
              La Agencia de Acceso a la Información Pública, en su carácter de Órgano de Control de la Ley Nº 25.326,
              tiene la atribución de atender las denuncias y reclamos que interpongan quienes resulten afectados en sus
              derechos por incumplimiento de las normas vigentes en materia de protección de datos personales.
            </p>
          ),
        },
      ]}
    />
  );
}
