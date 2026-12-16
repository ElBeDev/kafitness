/**
 * Crea la cuenta de coach con su contraseña, o se la cambia si ya existe. La
 * llama crear-acceso.sh, en la raíz del repo, con CUENTA_USUARIO y CUENTA_CLAVE.
 * Escribe en la base de DATABASE_URL (.env.local).
 */
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { coaches, sessions, users } from "@/db/schema";
import { MARCA } from "@/lib/marca";
import { hashPassword } from "@/lib/password";
import { crearCoach } from "@/server/coaches";

async function main() {
  const username = process.env.CUENTA_USUARIO?.trim().toLowerCase() ?? "";
  const clave = process.env.CUENTA_CLAVE ?? "";
  // Las mismas reglas que /registro.
  if (!/^[a-z0-9._@-]{3,40}$/.test(username) || clave.length < 4 || clave.length > 128) {
    throw new Error("El usuario o la contraseña no son válidos.");
  }
  const passwordHash = hashPassword(clave);

  const [existe] = await db.select({ id: users.id }).from(users).where(eq(users.username, username));
  const id =
    existe?.id ??
    (await db.insert(users).values({ username, passwordHash, displayName: MARCA.coach }).returning({ id: users.id }))[0].id;
  // `is_admin` abre /admin, el mantenimiento de los gifs.
  await db.update(users).set({ passwordHash, isAdmin: true, failedLogins: 0, lockedUntil: null }).where(eq(users.id, id));
  if (existe) await db.delete(sessions).where(eq(sessions.userId, id));

  const r = await crearCoach(id, { brandName: MARCA.app });
  if (!r.ok && r.error !== "ya_es_coach") throw new Error("Esa cuenta entrena con otro coach: primero tiene que dejarlo.");
  const [coach] = await db.select({ code: coaches.code }).from(coaches).where(eq(coaches.userId, id));
  console.log(`Listo: ${username} es coach. Código para invitar: ${coach.code}`);
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});
