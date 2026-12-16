import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "media" ADD COLUMN "prefix" varchar DEFAULT '';
  ALTER TABLE "media" ADD COLUMN "_objectkey" varchar;
  ALTER TABLE "media" ADD COLUMN "sizes_chica_url" varchar;
  ALTER TABLE "media" ADD COLUMN "sizes_chica_width" numeric;
  ALTER TABLE "media" ADD COLUMN "sizes_chica_height" numeric;
  ALTER TABLE "media" ADD COLUMN "sizes_chica_mime_type" varchar;
  ALTER TABLE "media" ADD COLUMN "sizes_chica_filesize" numeric;
  ALTER TABLE "media" ADD COLUMN "sizes_chica_filename" varchar;
  ALTER TABLE "media" ADD COLUMN "sizes_mediana_url" varchar;
  ALTER TABLE "media" ADD COLUMN "sizes_mediana_width" numeric;
  ALTER TABLE "media" ADD COLUMN "sizes_mediana_height" numeric;
  ALTER TABLE "media" ADD COLUMN "sizes_mediana_mime_type" varchar;
  ALTER TABLE "media" ADD COLUMN "sizes_mediana_filesize" numeric;
  ALTER TABLE "media" ADD COLUMN "sizes_mediana_filename" varchar;
  CREATE INDEX "media_sizes_chica_sizes_chica_filename_idx" ON "media" USING btree ("sizes_chica_filename");
  CREATE INDEX "media_sizes_mediana_sizes_mediana_filename_idx" ON "media" USING btree ("sizes_mediana_filename");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP INDEX "media_sizes_chica_sizes_chica_filename_idx";
  DROP INDEX "media_sizes_mediana_sizes_mediana_filename_idx";
  ALTER TABLE "media" DROP COLUMN "prefix";
  ALTER TABLE "media" DROP COLUMN "_objectkey";
  ALTER TABLE "media" DROP COLUMN "sizes_chica_url";
  ALTER TABLE "media" DROP COLUMN "sizes_chica_width";
  ALTER TABLE "media" DROP COLUMN "sizes_chica_height";
  ALTER TABLE "media" DROP COLUMN "sizes_chica_mime_type";
  ALTER TABLE "media" DROP COLUMN "sizes_chica_filesize";
  ALTER TABLE "media" DROP COLUMN "sizes_chica_filename";
  ALTER TABLE "media" DROP COLUMN "sizes_mediana_url";
  ALTER TABLE "media" DROP COLUMN "sizes_mediana_width";
  ALTER TABLE "media" DROP COLUMN "sizes_mediana_height";
  ALTER TABLE "media" DROP COLUMN "sizes_mediana_mime_type";
  ALTER TABLE "media" DROP COLUMN "sizes_mediana_filesize";
  ALTER TABLE "media" DROP COLUMN "sizes_mediana_filename";`)
}
