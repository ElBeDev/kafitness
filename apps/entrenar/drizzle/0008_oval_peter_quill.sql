CREATE TABLE "exercise_photos" (
	"exercise_id" uuid PRIMARY KEY NOT NULL,
	"image" "bytea" NOT NULL,
	"mime" text NOT NULL
);
--> statement-breakpoint
ALTER TABLE "exercises" ADD COLUMN "hidden" boolean DEFAULT false NOT NULL;--> statement-breakpoint
ALTER TABLE "exercise_photos" ADD CONSTRAINT "exercise_photos_exercise_id_exercises_id_fk" FOREIGN KEY ("exercise_id") REFERENCES "public"."exercises"("id") ON DELETE cascade ON UPDATE no action;