import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

/**
 * El inicio pasa a ser la página de los botones y el sitio completo se muda a
 * /sitio. Acá se corrigen los links ya guardados en el panel (si no se guardó
 * nada, valen los nuevos por omisión) y se suma el botón de Suplementos.
 */
export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   UPDATE "ajustes_menu" SET "url" = '/sitio' || substr("url", 2) WHERE "url" LIKE '/#%';
  UPDATE "links_items" SET "url" = '/sitio' || substr("url", 2) WHERE "url" LIKE '/#%';
  UPDATE "links_items" SET "url" = '/sitio' WHERE "url" = '/';
  INSERT INTO "links_items" ("_order", "_parent_id", "id", "titulo", "detalle", "url", "icono")
    SELECT max("_order") + 1, "_parent_id", md5(random()::text), 'Suplementos', 'Mirá la tienda', '/tienda?categoria=suplementos', 'bolsa'
    FROM "links_items" GROUP BY "_parent_id" HAVING bool_and("url" NOT LIKE '/tienda%');
   ALTER TABLE "portada" ALTER COLUMN "sobre_mi_frase" SET DEFAULT 'Hace más de 6 años acompaño a personas de todas las edades a transformar sus hábitos, su salud y su bienestar.';
  ALTER TABLE "portada" ALTER COLUMN "metodo_titulo" SET DEFAULT 'Tres pilares, una transformación real.';
  ALTER TABLE "portada" ALTER COLUMN "testimonios_sin_testimonios" SET DEFAULT 'Historias de clientas y clientes, próximamente.';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   UPDATE "ajustes_menu" SET "url" = substr("url", 7) WHERE "url" LIKE '/sitio#%';
  UPDATE "links_items" SET "url" = substr("url", 7) WHERE "url" LIKE '/sitio#%';
  UPDATE "links_items" SET "url" = '/' WHERE "url" = '/sitio';
   ALTER TABLE "portada" ALTER COLUMN "sobre_mi_frase" SET DEFAULT 'Hace más de 6 años acompaño a personas de todas las edades a *transformar sus hábitos*, su salud y su bienestar.';
  ALTER TABLE "portada" ALTER COLUMN "metodo_titulo" SET DEFAULT 'Tres pilares, una *transformación real.*';
  ALTER TABLE "portada" ALTER COLUMN "testimonios_sin_testimonios" SET DEFAULT 'Historias de clientas y clientes, *próximamente.*';`)
}
