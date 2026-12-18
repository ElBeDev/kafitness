/**
 * Pone en español el «cómo se hace» del catálogo (docs/app/plan-instrucciones-es.md).
 *
 * Los pasos del catálogo se repiten entre ejercicios: son unas 2000 frases
 * distintas. `instrucciones-es.json` trae cada una traducida una sola vez
 * (inglés → español), y acá se arma con eso el texto de cada ejercicio, en el
 * mismo formato "Step:N" del original.
 *
 * Sólo completa los ejercicios que no tienen pasos en español: lo que se
 * escribió a mano desde el panel no se pisa. Con `--todo` los reescribe todos.
 *
 *   npm run instrucciones:es                 # sólo muestra qué haría
 *   npm run instrucciones:es -- --apply      # escribe
 *   npm run instrucciones:es -- --apply --todo
 */
import { readFileSync } from "node:fs";
import { and, isNotNull, isNull, sql } from "drizzle-orm";
import { db } from "../src/db";
import { exercises } from "../src/db/schema";
import { aPasos } from "../src/lib/pasos";

const frases: Record<string, string> = JSON.parse(
  readFileSync(new URL("./instrucciones-es.json", import.meta.url), "utf8"),
);

async function main() {
  const args = process.argv.slice(2);
  const aplicar = args.includes("--apply");
  const todo = args.includes("--todo");

  const filas = await db
    .select({ id: exercises.id, name: exercises.name, instructions: exercises.instructions, instructionsEs: exercises.instructionsEs })
    .from(exercises)
    .where(and(isNull(exercises.userId), isNotNull(exercises.instructions)));

  const listos: { id: string; texto: string }[] = [];
  const sinFrase = new Set<string>();
  let aMano = 0;
  let iguales = 0;
  for (const f of filas) {
    const pasos = aPasos(f.instructions);
    const faltan = pasos.filter((p) => !frases[p]);
    if (faltan.length) {
      faltan.forEach((p) => sinFrase.add(p));
      continue;
    }
    const texto = pasos.map((p, i) => `Step:${i + 1} ${frases[p]}`).join(" ");
    if (f.instructionsEs === texto) iguales++;
    else if (f.instructionsEs && !todo) aMano++;
    else listos.push({ id: f.id, texto });
  }

  console.log(`${filas.length} ejercicios del catálogo con pasos.`);
  console.log(`${listos.length} por escribir, ${iguales} ya estaban, ${aMano} con pasos escritos a mano (no se tocan).`);
  if (sinFrase.size) {
    console.log(`${sinFrase.size} frases sin traducción en instrucciones-es.json:`);
    for (const p of sinFrase) console.log(`  ${p}`);
  }
  if (!aplicar) return console.log("Nada escrito. Con --apply se guarda.");

  for (let i = 0; i < listos.length; i += 100) {
    const tanda = listos.slice(i, i + 100);
    await db.execute(sql`
      update exercises set instructions_es = v.texto
      from (values ${sql.join(tanda.map((t) => sql`(${t.id}::uuid, ${t.texto})`), sql`, `)}) as v(id, texto)
      where exercises.id = v.id and exercises.user_id is null`);
  }
  console.log(`Escritos: ${listos.length}.`);
}

main().then(() => process.exit(0), (e) => { console.error(e); process.exit(1); });
