/**
 * Convierte una cuenta en la cuenta de coach: rol, código para invitar y
 * panel /coach. La app no tiene registro público de coaches (es de Karin), así
 * que primero se crea la cuenta en /registro y después se corre esto:
 *
 *   npm run coach:alta -- <usuario>
 *
 * Ojo: escribe en la base de `DATABASE_URL` (.env.local).
 */
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { users } from "@/db/schema";
import { crearCoach } from "@/server/coaches";
import { MARCA } from "@/lib/marca";

async function main() {
  const username = process.argv[2]?.trim().toLowerCase();
  if (!username) throw new Error("Falta el usuario: npm run coach:alta -- <usuario>");
  const [user] = await db
    .select({ id: users.id, displayName: users.displayName })
    .from(users)
    .where(eq(users.username, username));
  if (!user) throw new Error(`No existe la cuenta "${username}". Creala primero en /registro.`);

  const r = await crearCoach(user.id, { brandName: MARCA.app });
  if (!r.ok) throw new Error(r.error === "ya_es_coach" ? "Esa cuenta ya es de coach." : "Esa cuenta tiene un coach activo.");
  // Sin nombre visible, sus alumnos verían el usuario.
  if (!user.displayName) await db.update(users).set({ displayName: MARCA.coach }).where(eq(users.id, user.id));
  console.log(`Listo: ${username} es coach. Código ${r.code}, link /unirse/${r.code}`);
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});
