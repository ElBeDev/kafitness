import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

/**
 * Borradores con vista previa en Portada, Página de inicio y Contacto y menú, y
 * la sección Diseño (docs/web/plan-panel-diseno.md).
 */
export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_links_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__links_v_version_items_icono" AS ENUM('whatsapp', 'casa', 'pesa', 'bolsa');
  CREATE TYPE "public"."enum__links_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_portada_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__portada_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_diseno_letra_titulos" AS ENUM('anton', 'bebas', 'oswald', 'montserrat', 'playfair', 'cormorant');
  CREATE TYPE "public"."enum_diseno_grosor_titulos" AS ENUM('300', '400', '500', '600', '700', '800');
  CREATE TYPE "public"."enum_diseno_tamano_titulos" AS ENUM('70', '85', '100', '112');
  CREATE TYPE "public"."enum_diseno_espacio_titulos" AS ENUM('-0.032em', '0em', '0.04em');
  CREATE TYPE "public"."enum_diseno_letra_texto" AS ENUM('instrument', 'montserrat', 'hanken', 'dm');
  CREATE TYPE "public"."enum_diseno_tamano_texto" AS ENUM('94', '100', '109', '118');
  CREATE TYPE "public"."enum_diseno_acento" AS ENUM('#9E4F6B', '#B4587A', '#80602F', '#201C18');
  CREATE TYPE "public"."enum_diseno_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__diseno_v_version_letra_titulos" AS ENUM('anton', 'bebas', 'oswald', 'montserrat', 'playfair', 'cormorant');
  CREATE TYPE "public"."enum__diseno_v_version_grosor_titulos" AS ENUM('300', '400', '500', '600', '700', '800');
  CREATE TYPE "public"."enum__diseno_v_version_tamano_titulos" AS ENUM('70', '85', '100', '112');
  CREATE TYPE "public"."enum__diseno_v_version_espacio_titulos" AS ENUM('-0.032em', '0em', '0.04em');
  CREATE TYPE "public"."enum__diseno_v_version_letra_texto" AS ENUM('instrument', 'montserrat', 'hanken', 'dm');
  CREATE TYPE "public"."enum__diseno_v_version_tamano_texto" AS ENUM('94', '100', '109', '118');
  CREATE TYPE "public"."enum__diseno_v_version_acento" AS ENUM('#9E4F6B', '#B4587A', '#80602F', '#201C18');
  CREATE TYPE "public"."enum__diseno_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_ajustes_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__ajustes_v_version_status" AS ENUM('draft', 'published');
  CREATE TABLE "_links_v_version_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"titulo" varchar,
  	"detalle" varchar,
  	"url" varchar,
  	"icono" "enum__links_v_version_items_icono" DEFAULT 'casa',
  	"destacado" boolean,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_links_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_frase" varchar DEFAULT 'El cambio que buscás es posible.',
  	"version_foto_id" integer,
  	"version__status" "enum__links_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_portada_v_version_sobre_mi_datos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"numero" varchar,
  	"detalle" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_portada_v_version_metodo_pilares" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"titulo" varchar,
  	"texto" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_portada_v_version_testimonios_lista" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"texto" varchar,
  	"nombre" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_portada_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_inicio_antetitulo" varchar DEFAULT 'Coach Fitness · Personal Trainer',
  	"version_inicio_titulo1" varchar DEFAULT 'El cambio',
  	"version_inicio_titulo2" varchar DEFAULT 'que buscás',
  	"version_inicio_titulo3" varchar DEFAULT 'es posible',
  	"version_inicio_bajada" varchar DEFAULT 'Entrenamiento, nutrición y mentalidad en un mismo lugar. Hábitos que se sostienen, resultados que duran.',
  	"version_inicio_etiqueta" varchar DEFAULT 'Buenos Aires · Online y presencial',
  	"version_inicio_foto_id" integer,
  	"version_inicio_boton" varchar DEFAULT 'Empezá hoy',
  	"version_inicio_boton_mensaje" varchar DEFAULT 'Hola Karin! Quiero empezar a entrenar con vos.',
  	"version_sobre_mi_frase" varchar DEFAULT 'Hace más de 6 años acompaño a personas de todas las edades a transformar sus hábitos, su salud y su bienestar.',
  	"version_sobre_mi_texto" varchar DEFAULT 'Soy Karin Schröder, Coach Fitness y Personal Trainer. Mi enfoque combina entrenamiento, nutrición y mentalidad, porque una verdadera transformación necesita equilibrio entre los tres.
  
  Mi objetivo es ayudarte a sentirte y verte mejor, ganar energía y construir hábitos que puedas sostener. Quiero demostrarte que el cambio que buscás es posible.',
  	"version_metodo_titulo" varchar DEFAULT 'Tres pilares, una transformación real.',
  	"version_metodo_frase" varchar DEFAULT 'Tu mejor versión no llega de golpe. Se *construye*, hábito a hábito.',
  	"version_servicios_titulo" varchar DEFAULT 'En qué te puedo acompañar',
  	"version_servicios_principal_titulo" varchar DEFAULT 'Planes de Entrenamiento',
  	"version_servicios_principal_texto" varchar DEFAULT 'Bajar de peso, ganar masa muscular, tonificar o simplemente sentirte mejor. Un plan 100% personalizado que se adapta a tu nivel, tus objetivos y tus tiempos. Para el gym o para casa, pensado para lograr resultados reales de forma saludable y sostenible.',
  	"version_servicios_principal_boton" varchar DEFAULT 'Quiero mi plan',
  	"version_servicios_principal_mensaje" varchar DEFAULT 'Hola Karin! Me interesa un plan de entrenamiento.',
  	"version_servicios_secundario_titulo" varchar DEFAULT 'Asesoría en Suplementos',
  	"version_servicios_secundario_texto" varchar DEFAULT 'Te asesoro de forma personalizada para que elijas solo lo que realmente necesitás según tus objetivos, con marcas de confianza y sin gastar de más.',
  	"version_servicios_secundario_boton" varchar DEFAULT 'Consultar',
  	"version_servicios_secundario_mensaje" varchar DEFAULT 'Hola Karin! Quiero asesoría en suplementos.',
  	"version_testimonios_sin_testimonios" varchar DEFAULT 'Historias de clientas y clientes, próximamente.',
  	"version_cierre_titulo1" varchar DEFAULT 'Tu mejor versión',
  	"version_cierre_titulo2" varchar DEFAULT 'empieza hoy.',
  	"version_cierre_texto" varchar DEFAULT 'Escribime por WhatsApp y armamos juntos el plan que mejor se adapte a vos. Sin apuro y a tu ritmo. El primer paso lo damos hoy.',
  	"version_cierre_boton" varchar DEFAULT 'Escribir a Karin',
  	"version_cierre_mensaje" varchar DEFAULT 'Hola Karin! Quiero empezar.',
  	"version__status" "enum__portada_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "diseno" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"letra_titulos" "enum_diseno_letra_titulos" DEFAULT 'anton',
  	"grosor_titulos" "enum_diseno_grosor_titulos" DEFAULT '400',
  	"tamano_titulos" "enum_diseno_tamano_titulos" DEFAULT '100',
  	"espacio_titulos" "enum_diseno_espacio_titulos" DEFAULT '-0.032em',
  	"mayusculas" boolean DEFAULT true,
  	"letra_texto" "enum_diseno_letra_texto" DEFAULT 'instrument',
  	"tamano_texto" "enum_diseno_tamano_texto" DEFAULT '100',
  	"acento" "enum_diseno_acento" DEFAULT '#9E4F6B',
  	"_status" "enum_diseno_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_diseno_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_letra_titulos" "enum__diseno_v_version_letra_titulos" DEFAULT 'anton',
  	"version_grosor_titulos" "enum__diseno_v_version_grosor_titulos" DEFAULT '400',
  	"version_tamano_titulos" "enum__diseno_v_version_tamano_titulos" DEFAULT '100',
  	"version_espacio_titulos" "enum__diseno_v_version_espacio_titulos" DEFAULT '-0.032em',
  	"version_mayusculas" boolean DEFAULT true,
  	"version_letra_texto" "enum__diseno_v_version_letra_texto" DEFAULT 'instrument',
  	"version_tamano_texto" "enum__diseno_v_version_tamano_texto" DEFAULT '100',
  	"version_acento" "enum__diseno_v_version_acento" DEFAULT '#9E4F6B',
  	"version__status" "enum__diseno_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_ajustes_v_version_menu" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"texto" varchar,
  	"url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_ajustes_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_whatsapp" varchar DEFAULT '5491160531533',
  	"version_mail" varchar DEFAULT 'kafitnessok@gmail.com',
  	"version_instagram" varchar DEFAULT 'https://instagram.com/_karinschroder',
  	"version_tiktok" varchar DEFAULT 'https://tiktok.com/@_karinschroder',
  	"version_ciudad" varchar DEFAULT 'Buenos Aires, Argentina',
  	"version__status" "enum__ajustes_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  ALTER TABLE "portada_sobre_mi_datos" ALTER COLUMN "numero" DROP NOT NULL;
  ALTER TABLE "portada_sobre_mi_datos" ALTER COLUMN "detalle" DROP NOT NULL;
  ALTER TABLE "portada_metodo_pilares" ALTER COLUMN "titulo" DROP NOT NULL;
  ALTER TABLE "portada_metodo_pilares" ALTER COLUMN "texto" DROP NOT NULL;
  ALTER TABLE "portada_testimonios_lista" ALTER COLUMN "texto" DROP NOT NULL;
  ALTER TABLE "portada_testimonios_lista" ALTER COLUMN "nombre" DROP NOT NULL;
  ALTER TABLE "portada" ALTER COLUMN "inicio_antetitulo" DROP NOT NULL;
  ALTER TABLE "portada" ALTER COLUMN "inicio_titulo1" DROP NOT NULL;
  ALTER TABLE "portada" ALTER COLUMN "inicio_titulo2" DROP NOT NULL;
  ALTER TABLE "portada" ALTER COLUMN "inicio_titulo3" DROP NOT NULL;
  ALTER TABLE "portada" ALTER COLUMN "inicio_bajada" DROP NOT NULL;
  ALTER TABLE "portada" ALTER COLUMN "inicio_etiqueta" DROP NOT NULL;
  ALTER TABLE "portada" ALTER COLUMN "inicio_boton" DROP NOT NULL;
  ALTER TABLE "portada" ALTER COLUMN "inicio_boton_mensaje" DROP NOT NULL;
  ALTER TABLE "portada" ALTER COLUMN "sobre_mi_frase" DROP NOT NULL;
  ALTER TABLE "portada" ALTER COLUMN "sobre_mi_texto" DROP NOT NULL;
  ALTER TABLE "portada" ALTER COLUMN "metodo_titulo" DROP NOT NULL;
  ALTER TABLE "portada" ALTER COLUMN "metodo_frase" DROP NOT NULL;
  ALTER TABLE "portada" ALTER COLUMN "servicios_titulo" DROP NOT NULL;
  ALTER TABLE "portada" ALTER COLUMN "servicios_principal_titulo" DROP NOT NULL;
  ALTER TABLE "portada" ALTER COLUMN "servicios_principal_texto" DROP NOT NULL;
  ALTER TABLE "portada" ALTER COLUMN "servicios_principal_boton" DROP NOT NULL;
  ALTER TABLE "portada" ALTER COLUMN "servicios_principal_mensaje" DROP NOT NULL;
  ALTER TABLE "portada" ALTER COLUMN "servicios_secundario_titulo" DROP NOT NULL;
  ALTER TABLE "portada" ALTER COLUMN "servicios_secundario_texto" DROP NOT NULL;
  ALTER TABLE "portada" ALTER COLUMN "servicios_secundario_boton" DROP NOT NULL;
  ALTER TABLE "portada" ALTER COLUMN "servicios_secundario_mensaje" DROP NOT NULL;
  ALTER TABLE "portada" ALTER COLUMN "testimonios_sin_testimonios" DROP NOT NULL;
  ALTER TABLE "portada" ALTER COLUMN "cierre_titulo1" DROP NOT NULL;
  ALTER TABLE "portada" ALTER COLUMN "cierre_titulo2" DROP NOT NULL;
  ALTER TABLE "portada" ALTER COLUMN "cierre_texto" DROP NOT NULL;
  ALTER TABLE "portada" ALTER COLUMN "cierre_boton" DROP NOT NULL;
  ALTER TABLE "portada" ALTER COLUMN "cierre_mensaje" DROP NOT NULL;
  ALTER TABLE "links_items" ALTER COLUMN "titulo" DROP NOT NULL;
  ALTER TABLE "links_items" ALTER COLUMN "url" DROP NOT NULL;
  ALTER TABLE "links" ALTER COLUMN "frase" DROP NOT NULL;
  ALTER TABLE "ajustes_menu" ALTER COLUMN "texto" DROP NOT NULL;
  ALTER TABLE "ajustes_menu" ALTER COLUMN "url" DROP NOT NULL;
  ALTER TABLE "ajustes" ALTER COLUMN "whatsapp" DROP NOT NULL;
  ALTER TABLE "ajustes" ALTER COLUMN "mail" DROP NOT NULL;
  ALTER TABLE "portada" ADD COLUMN "_status" "enum_portada_status" DEFAULT 'draft';
  ALTER TABLE "links" ADD COLUMN "_status" "enum_links_status" DEFAULT 'draft';
  ALTER TABLE "ajustes" ADD COLUMN "_status" "enum_ajustes_status" DEFAULT 'draft';
  -- Lo que ya estaba guardado estaba publicado: que no pase a borrador.
  UPDATE "portada" SET "_status" = 'published';
  UPDATE "links" SET "_status" = 'published';
  UPDATE "ajustes" SET "_status" = 'published';
  ALTER TABLE "_links_v_version_items" ADD CONSTRAINT "_links_v_version_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_links_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_links_v" ADD CONSTRAINT "_links_v_version_foto_id_media_id_fk" FOREIGN KEY ("version_foto_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_portada_v_version_sobre_mi_datos" ADD CONSTRAINT "_portada_v_version_sobre_mi_datos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_portada_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_portada_v_version_metodo_pilares" ADD CONSTRAINT "_portada_v_version_metodo_pilares_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_portada_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_portada_v_version_testimonios_lista" ADD CONSTRAINT "_portada_v_version_testimonios_lista_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_portada_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_portada_v" ADD CONSTRAINT "_portada_v_version_inicio_foto_id_media_id_fk" FOREIGN KEY ("version_inicio_foto_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_ajustes_v_version_menu" ADD CONSTRAINT "_ajustes_v_version_menu_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_ajustes_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "_links_v_version_items_order_idx" ON "_links_v_version_items" USING btree ("_order");
  CREATE INDEX "_links_v_version_items_parent_id_idx" ON "_links_v_version_items" USING btree ("_parent_id");
  CREATE INDEX "_links_v_version_version_foto_idx" ON "_links_v" USING btree ("version_foto_id");
  CREATE INDEX "_links_v_version_version__status_idx" ON "_links_v" USING btree ("version__status");
  CREATE INDEX "_links_v_created_at_idx" ON "_links_v" USING btree ("created_at");
  CREATE INDEX "_links_v_updated_at_idx" ON "_links_v" USING btree ("updated_at");
  CREATE INDEX "_links_v_latest_idx" ON "_links_v" USING btree ("latest");
  CREATE INDEX "_links_v_autosave_idx" ON "_links_v" USING btree ("autosave");
  CREATE INDEX "_portada_v_version_sobre_mi_datos_order_idx" ON "_portada_v_version_sobre_mi_datos" USING btree ("_order");
  CREATE INDEX "_portada_v_version_sobre_mi_datos_parent_id_idx" ON "_portada_v_version_sobre_mi_datos" USING btree ("_parent_id");
  CREATE INDEX "_portada_v_version_metodo_pilares_order_idx" ON "_portada_v_version_metodo_pilares" USING btree ("_order");
  CREATE INDEX "_portada_v_version_metodo_pilares_parent_id_idx" ON "_portada_v_version_metodo_pilares" USING btree ("_parent_id");
  CREATE INDEX "_portada_v_version_testimonios_lista_order_idx" ON "_portada_v_version_testimonios_lista" USING btree ("_order");
  CREATE INDEX "_portada_v_version_testimonios_lista_parent_id_idx" ON "_portada_v_version_testimonios_lista" USING btree ("_parent_id");
  CREATE INDEX "_portada_v_version_inicio_version_inicio_foto_idx" ON "_portada_v" USING btree ("version_inicio_foto_id");
  CREATE INDEX "_portada_v_version_version__status_idx" ON "_portada_v" USING btree ("version__status");
  CREATE INDEX "_portada_v_created_at_idx" ON "_portada_v" USING btree ("created_at");
  CREATE INDEX "_portada_v_updated_at_idx" ON "_portada_v" USING btree ("updated_at");
  CREATE INDEX "_portada_v_latest_idx" ON "_portada_v" USING btree ("latest");
  CREATE INDEX "_portada_v_autosave_idx" ON "_portada_v" USING btree ("autosave");
  CREATE INDEX "diseno__status_idx" ON "diseno" USING btree ("_status");
  CREATE INDEX "_diseno_v_version_version__status_idx" ON "_diseno_v" USING btree ("version__status");
  CREATE INDEX "_diseno_v_created_at_idx" ON "_diseno_v" USING btree ("created_at");
  CREATE INDEX "_diseno_v_updated_at_idx" ON "_diseno_v" USING btree ("updated_at");
  CREATE INDEX "_diseno_v_latest_idx" ON "_diseno_v" USING btree ("latest");
  CREATE INDEX "_diseno_v_autosave_idx" ON "_diseno_v" USING btree ("autosave");
  CREATE INDEX "_ajustes_v_version_menu_order_idx" ON "_ajustes_v_version_menu" USING btree ("_order");
  CREATE INDEX "_ajustes_v_version_menu_parent_id_idx" ON "_ajustes_v_version_menu" USING btree ("_parent_id");
  CREATE INDEX "_ajustes_v_version_version__status_idx" ON "_ajustes_v" USING btree ("version__status");
  CREATE INDEX "_ajustes_v_created_at_idx" ON "_ajustes_v" USING btree ("created_at");
  CREATE INDEX "_ajustes_v_updated_at_idx" ON "_ajustes_v" USING btree ("updated_at");
  CREATE INDEX "_ajustes_v_latest_idx" ON "_ajustes_v" USING btree ("latest");
  CREATE INDEX "_ajustes_v_autosave_idx" ON "_ajustes_v" USING btree ("autosave");
  CREATE INDEX "portada__status_idx" ON "portada" USING btree ("_status");
  CREATE INDEX "links__status_idx" ON "links" USING btree ("_status");
  CREATE INDEX "ajustes__status_idx" ON "ajustes" USING btree ("_status");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "_links_v_version_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_links_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_portada_v_version_sobre_mi_datos" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_portada_v_version_metodo_pilares" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_portada_v_version_testimonios_lista" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_portada_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "diseno" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_diseno_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_ajustes_v_version_menu" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_ajustes_v" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "_links_v_version_items" CASCADE;
  DROP TABLE "_links_v" CASCADE;
  DROP TABLE "_portada_v_version_sobre_mi_datos" CASCADE;
  DROP TABLE "_portada_v_version_metodo_pilares" CASCADE;
  DROP TABLE "_portada_v_version_testimonios_lista" CASCADE;
  DROP TABLE "_portada_v" CASCADE;
  DROP TABLE "diseno" CASCADE;
  DROP TABLE "_diseno_v" CASCADE;
  DROP TABLE "_ajustes_v_version_menu" CASCADE;
  DROP TABLE "_ajustes_v" CASCADE;
  DROP INDEX "links__status_idx";
  DROP INDEX "portada__status_idx";
  DROP INDEX "ajustes__status_idx";
  ALTER TABLE "links_items" ALTER COLUMN "titulo" SET NOT NULL;
  ALTER TABLE "links_items" ALTER COLUMN "url" SET NOT NULL;
  ALTER TABLE "links" ALTER COLUMN "frase" SET NOT NULL;
  ALTER TABLE "portada_sobre_mi_datos" ALTER COLUMN "numero" SET NOT NULL;
  ALTER TABLE "portada_sobre_mi_datos" ALTER COLUMN "detalle" SET NOT NULL;
  ALTER TABLE "portada_metodo_pilares" ALTER COLUMN "titulo" SET NOT NULL;
  ALTER TABLE "portada_metodo_pilares" ALTER COLUMN "texto" SET NOT NULL;
  ALTER TABLE "portada_testimonios_lista" ALTER COLUMN "texto" SET NOT NULL;
  ALTER TABLE "portada_testimonios_lista" ALTER COLUMN "nombre" SET NOT NULL;
  ALTER TABLE "portada" ALTER COLUMN "inicio_antetitulo" SET NOT NULL;
  ALTER TABLE "portada" ALTER COLUMN "inicio_titulo1" SET NOT NULL;
  ALTER TABLE "portada" ALTER COLUMN "inicio_titulo2" SET NOT NULL;
  ALTER TABLE "portada" ALTER COLUMN "inicio_titulo3" SET NOT NULL;
  ALTER TABLE "portada" ALTER COLUMN "inicio_bajada" SET NOT NULL;
  ALTER TABLE "portada" ALTER COLUMN "inicio_etiqueta" SET NOT NULL;
  ALTER TABLE "portada" ALTER COLUMN "inicio_boton" SET NOT NULL;
  ALTER TABLE "portada" ALTER COLUMN "inicio_boton_mensaje" SET NOT NULL;
  ALTER TABLE "portada" ALTER COLUMN "sobre_mi_frase" SET NOT NULL;
  ALTER TABLE "portada" ALTER COLUMN "sobre_mi_texto" SET NOT NULL;
  ALTER TABLE "portada" ALTER COLUMN "metodo_titulo" SET NOT NULL;
  ALTER TABLE "portada" ALTER COLUMN "metodo_frase" SET NOT NULL;
  ALTER TABLE "portada" ALTER COLUMN "servicios_titulo" SET NOT NULL;
  ALTER TABLE "portada" ALTER COLUMN "servicios_principal_titulo" SET NOT NULL;
  ALTER TABLE "portada" ALTER COLUMN "servicios_principal_texto" SET NOT NULL;
  ALTER TABLE "portada" ALTER COLUMN "servicios_principal_boton" SET NOT NULL;
  ALTER TABLE "portada" ALTER COLUMN "servicios_principal_mensaje" SET NOT NULL;
  ALTER TABLE "portada" ALTER COLUMN "servicios_secundario_titulo" SET NOT NULL;
  ALTER TABLE "portada" ALTER COLUMN "servicios_secundario_texto" SET NOT NULL;
  ALTER TABLE "portada" ALTER COLUMN "servicios_secundario_boton" SET NOT NULL;
  ALTER TABLE "portada" ALTER COLUMN "servicios_secundario_mensaje" SET NOT NULL;
  ALTER TABLE "portada" ALTER COLUMN "testimonios_sin_testimonios" SET NOT NULL;
  ALTER TABLE "portada" ALTER COLUMN "cierre_titulo1" SET NOT NULL;
  ALTER TABLE "portada" ALTER COLUMN "cierre_titulo2" SET NOT NULL;
  ALTER TABLE "portada" ALTER COLUMN "cierre_texto" SET NOT NULL;
  ALTER TABLE "portada" ALTER COLUMN "cierre_boton" SET NOT NULL;
  ALTER TABLE "portada" ALTER COLUMN "cierre_mensaje" SET NOT NULL;
  ALTER TABLE "ajustes_menu" ALTER COLUMN "texto" SET NOT NULL;
  ALTER TABLE "ajustes_menu" ALTER COLUMN "url" SET NOT NULL;
  ALTER TABLE "ajustes" ALTER COLUMN "whatsapp" SET NOT NULL;
  ALTER TABLE "ajustes" ALTER COLUMN "mail" SET NOT NULL;
  ALTER TABLE "links" DROP COLUMN "_status";
  ALTER TABLE "portada" DROP COLUMN "_status";
  ALTER TABLE "ajustes" DROP COLUMN "_status";
  DROP TYPE "public"."enum_links_status";
  DROP TYPE "public"."enum__links_v_version_items_icono";
  DROP TYPE "public"."enum__links_v_version_status";
  DROP TYPE "public"."enum_portada_status";
  DROP TYPE "public"."enum__portada_v_version_status";
  DROP TYPE "public"."enum_diseno_letra_titulos";
  DROP TYPE "public"."enum_diseno_grosor_titulos";
  DROP TYPE "public"."enum_diseno_tamano_titulos";
  DROP TYPE "public"."enum_diseno_espacio_titulos";
  DROP TYPE "public"."enum_diseno_letra_texto";
  DROP TYPE "public"."enum_diseno_tamano_texto";
  DROP TYPE "public"."enum_diseno_acento";
  DROP TYPE "public"."enum_diseno_status";
  DROP TYPE "public"."enum__diseno_v_version_letra_titulos";
  DROP TYPE "public"."enum__diseno_v_version_grosor_titulos";
  DROP TYPE "public"."enum__diseno_v_version_tamano_titulos";
  DROP TYPE "public"."enum__diseno_v_version_espacio_titulos";
  DROP TYPE "public"."enum__diseno_v_version_letra_texto";
  DROP TYPE "public"."enum__diseno_v_version_tamano_texto";
  DROP TYPE "public"."enum__diseno_v_version_acento";
  DROP TYPE "public"."enum__diseno_v_version_status";
  DROP TYPE "public"."enum_ajustes_status";
  DROP TYPE "public"."enum__ajustes_v_version_status";`)
}
