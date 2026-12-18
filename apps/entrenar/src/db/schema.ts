import {
  pgTable,
  uuid,
  text,
  integer,
  numeric,
  boolean,
  timestamp,
  date,
  uniqueIndex,
  index,
  customType,
} from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";

export const users = pgTable("users", {
  id: uuid("id").defaultRandom().primaryKey(),
  // Nullable so the pre-auth placeholder row keeps working during the
  // switch to real accounts; enforced as required in the signup/login
  // actions instead of at the DB level.
  username: text("username").unique(),
  passwordHash: text("password_hash"),
  email: text("email").unique(),
  name: text("name"),
  // Mantenimiento técnico: abre /admin (respaldo de gifs). No es el coach ni
  // da acceso a los datos de nadie; el coach es `role`.
  isAdmin: boolean("is_admin").notNull().default(false),
  // "member" (entrena) o "coach" (Karin: además tiene alumnos, con su
  // fila en `coaches`). Ver docs/app/coach-y-grupo.md
  role: text("role").notNull().default("member"),
  failedLogins: integer("failed_logins").notNull().default(0),
  lockedUntil: timestamp("locked_until"),
  // Metas semanales de los tres anillos del Resumen (carga / series / días).
  goalWeeklyVolumeKg: integer("goal_weekly_volume_kg").notNull().default(5000),
  goalWeeklySets: integer("goal_weekly_sets").notNull().default(60),
  goalWeeklyDays: integer("goal_weekly_days").notNull().default(4),
  // Recordatorio de "hoy toca": el cron manda el aviso a esta hora (en
  // America/Argentina/Buenos_Aires) los días que la persona tenga rutina asignada.
  reminderEnabled: boolean("reminder_enabled").notNull().default(false),
  reminderHour: integer("reminder_hour").notNull().default(19),
  // Fecha local del último aviso enviado, para no mandar dos el mismo día.
  reminderLastSent: date("reminder_last_sent"),
  // Cómo te ven los demás en Retos. No es `name`, que no se usa. Sin él, se muestra el usuario hasta la "@",
  // para que un usuario que es un correo no quede expuesto en el ranking.
  displayName: text("display_name"),
  // Salir del ranking y de las tablas de los retos (sigues viéndolos).
  showInRanking: boolean("show_in_ranking").notNull().default(true),
  // Cuándo se subió la foto de perfil (null = sin foto). Va en la URL de la
  // foto (`/api/avatar/<id>?v=…`) para que la caché larga se rompa al
  // cambiarla, sin tener que leer `user_avatars` en cada lista.
  avatarUpdatedAt: timestamp("avatar_updated_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const sessions = pgTable(
  "sessions",
  {
    token: text("token").primaryKey(),
    userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
    expiresAt: timestamp("expires_at").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => [index("sessions_expires_idx").on(table.expiresAt)]
);

export const exercises = pgTable(
  "exercises",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    name: text("name").notNull(),
    nameEs: text("name_es"),
    bodyPart: text("body_part"),
    equipment: text("equipment"),
    gifUrl: text("gif_url"),
    // Copy of the gif in our own Vercel Blob store (filled lazily); the app
    // prefers this over gif_url so we don't depend on static.exercisedb.dev.
    gifBlobUrl: text("gif_blob_url"),
    instructions: text("instructions"),
    // Traducción al español de los pasos, con el mismo formato "Step:N" para
    // que la hoja de "cómo se hace" los parta igual.
    instructionsEs: text("instructions_es"),
    externalId: text("external_id"),
    // Custom exercises belong to a user; catalog rows have user_id = null.
    userId: uuid("user_id").references(() => users.id, { onDelete: "cascade" }),
    isCustom: boolean("is_custom").notNull().default(false),
    // "reps", "seconds", "hold" o "minutes" (src/lib/measure.ts). En los
    // tres por tiempo, set_logs.reps guarda el tiempo (minutos en "minutes",
    // segundos en los otros). Los "seconds" (estiramientos, rodillo) no suman
    // a series, carga, récords ni ranking; los "hold" (isométricos y cardio
    // corto) y "minutes" (cardio) sí suman series, pero no carga ni récords
    // (ver docs/app/arquitectura.md).
    measure: text("measure").notNull().default("reps"),
    // Oculto desde el panel (docs/app/plan-panel-app.md): no sale en el buscador,
    // pero sigue en las rutinas y el historial que ya lo usan.
    hidden: boolean("hidden").notNull().default(false),
  },
  (table) => [
    uniqueIndex("exercises_external_id_idx").on(table.externalId),
    index("exercises_user_idx").on(table.userId),
  ]
);

export const routines = pgTable("routines", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  name: text("name").notNull(),
  sortOrder: integer("sort_order").default(0).notNull(),
  // Weekdays this routine is planned for: 0 = domingo … 6 = sábado.
  days: integer("days").array().notNull().default([]),
  // "fuerza" o "natacion": decide si el contenido vive en routine_exercises
  // o en swim_blocks, y qué pantalla de entrenamiento usar. No cambia
  // después de creada (ver docs/app/natacion.md).
  kind: text("kind").notNull().default("fuerza"),
  // Quién la armó, si no fue el dueño: su coach ("De Karin"). Null en las
  // que se hizo uno mismo.
  createdBy: uuid("created_by").references(() => users.id, { onDelete: "set null" }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const bodyWeights = pgTable("body_weights", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  weight: numeric("weight").notNull(),
  loggedAt: timestamp("logged_at").defaultNow().notNull(),
});

export const routineExercises = pgTable(
  "routine_exercises",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    routineId: uuid("routine_id").notNull().references(() => routines.id, { onDelete: "cascade" }),
    exerciseId: uuid("exercise_id").notNull().references(() => exercises.id),
    sortOrder: integer("sort_order").default(0).notNull(),
    targetSets: integer("target_sets").notNull(),
    targetReps: integer("target_reps").notNull(),
    targetWeight: numeric("target_weight"),
    // "kg", "lbs", or "plates" — plate-stack machines without marked weights
    // log a plate count instead, and some equipment is only marked in lbs.
    loadUnit: text("load_unit").notNull().default("kg"),
  },
  (table) => [index("routine_exercises_routine_idx").on(table.routineId)]
);

/**
 * El plan de una rutina de natación: una secuencia de bloques (calentamiento,
 * serie principal, patada, drill, enfriamiento), cada uno con su propio
 * estilo, repeticiones, distancia y descanso — reemplaza a routine_exercises
 * cuando routines.kind = 'natacion'. Ver docs/app/natacion.md sobre por qué no
 * se estiró el modelo de pesas en vez de esto.
 */
export const swimBlocks = pgTable(
  "swim_blocks",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    routineId: uuid("routine_id").notNull().references(() => routines.id, { onDelete: "cascade" }),
    sortOrder: integer("sort_order").default(0).notNull(),
    // 'calentamiento' | 'principal' | 'patada' | 'drill' | 'enfriamiento' | 'libre'
    label: text("label").notNull(),
    // 'libre' | 'dorso' | 'pecho' | 'mariposa' | 'combinado' | 'patada' | 'drill'
    stroke: text("stroke").notNull(),
    reps: integer("reps").notNull(),
    distanceMeters: integer("distance_meters").notNull(),
    restSeconds: integer("rest_seconds"),
    notes: text("notes"),
  },
  (table) => [index("swim_blocks_routine_idx").on(table.routineId)]
);

export const workoutSessions = pgTable(
  "workout_sessions",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
    // Nullable + SET NULL so deleting a routine keeps the session history.
    routineId: uuid("routine_id").references(() => routines.id, { onDelete: "set null" }),
    startedAt: timestamp("started_at").defaultNow().notNull(),
    finishedAt: timestamp("finished_at"),
    notes: text("notes"),
  },
  (table) => [
    index("workout_sessions_user_finished_idx").on(table.userId, table.finishedAt),
    // At most one open session per routine per user (double-tap on "Empezar").
    uniqueIndex("workout_sessions_one_open_idx")
      .on(table.userId, table.routineId)
      .where(sql`finished_at is null`),
  ]
);

export const setLogs = pgTable(
  "set_logs",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    sessionId: uuid("session_id").notNull().references(() => workoutSessions.id, { onDelete: "cascade" }),
    exerciseId: uuid("exercise_id").notNull().references(() => exercises.id),
    setNumber: integer("set_number").notNull(),
    weight: numeric("weight"),
    // Unit "weight" was logged in ("kg" or "lbs") — kept per set so a later
    // change to the exercise's default unit never relabels past history.
    weightUnit: text("weight_unit").notNull().default("kg"),
    // Alternative to weight for plate-stack machines.
    plates: integer("plates"),
    reps: integer("reps"),
    completed: boolean("completed").default(false).notNull(),
    loggedAt: timestamp("logged_at").defaultNow().notNull(),
  },
  (table) => [
    uniqueIndex("set_logs_session_exercise_set_idx").on(
      table.sessionId,
      table.exerciseId,
      table.setNumber
    ),
    index("set_logs_exercise_idx").on(table.exerciseId),
  ]
);

/**
 * Lo que de verdad se nadó de cada bloque planeado — equivalente a set_logs,
 * pero por bloque en vez de por serie: en la pileta el teléfono no entra al
 * agua, así que el logueo real es "marqué el bloque hecho al salir", no
 * serie por serie en vivo (docs/app/natacion.md).
 */
export const swimBlockLogs = pgTable(
  "swim_block_logs",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    sessionId: uuid("session_id").notNull().references(() => workoutSessions.id, { onDelete: "cascade" }),
    // Nullable + SET NULL: si el bloque planeado se edita o se borra después,
    // el log de lo que de verdad se nadó no se debe perder.
    swimBlockId: uuid("swim_block_id").references(() => swimBlocks.id, { onDelete: "set null" }),
    completed: boolean("completed").default(false).notNull(),
    actualReps: integer("actual_reps"),
    actualDistanceMeters: integer("actual_distance_meters"),
    actualSeconds: integer("actual_seconds"),
    loggedAt: timestamp("logged_at").defaultNow().notNull(),
  },
  (table) => [
    uniqueIndex("swim_block_logs_session_block_idx").on(table.sessionId, table.swimBlockId),
    index("swim_block_logs_session_idx").on(table.sessionId),
  ]
);

/**
 * Lo que el coach le escribe a un alumno: suelto, o sobre una sesión
 * en particular. El alumno lo ve en Hoy hasta que lo marca como leído, y los de
 * una sesión se quedan para siempre en el detalle de esa sesión.
 */
export const coachComments = pgTable(
  "coach_comments",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    // El alumno al que va dirigido.
    userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
    // SET NULL: si se borra la cuenta del coach, lo que escribió no se pierde.
    authorId: uuid("author_id").references(() => users.id, { onDelete: "set null" }),
    sessionId: uuid("session_id").references(() => workoutSessions.id, { onDelete: "cascade" }),
    body: text("body").notNull(),
    readAt: timestamp("read_at"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => [
    index("coach_comments_user_idx").on(table.userId, table.createdAt),
    index("coach_comments_session_idx").on(table.sessionId),
  ]
);

/**
 * Retos del grupo que arma el coach: una métrica, un rango de fechas
 * (locales, hora de Buenos Aires, ambos inclusive) y una meta por persona opcional.
 * Participa todo el que tenga `show_in_ranking`; el progreso no se guarda, se
 * calcula de `set_logs` / `swim_block_logs` igual que el ranking.
 */
export const challenges = pgTable("challenges", {
  id: uuid("id").defaultRandom().primaryKey(),
  title: text("title").notNull(),
  // 'volume' (kg) | 'days' | 'sets' | 'distance' (m de natación)
  metric: text("metric").notNull(),
  goal: integer("goal"),
  startsOn: date("starts_on").notNull(),
  endsOn: date("ends_on").notNull(),
  createdBy: uuid("created_by").references(() => users.id, { onDelete: "set null" }),
  // De qué grupo es el reto: el coach cuyos alumnos participan. Nullable sólo
  // porque la columna llegó con retos ya creados; todo reto nuevo lo lleva.
  coachId: uuid("coach_id").references(() => users.id, { onDelete: "cascade" }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const pushSubscriptions = pgTable(
  "push_subscriptions",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
    // Un endpoint por navegador/dispositivo; único para que resuscribirse no
    // duplique filas.
    endpoint: text("endpoint").notNull().unique(),
    p256dh: text("p256dh").notNull(),
    auth: text("auth").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => [index("push_subscriptions_user_idx").on(table.userId)]
);

const bytea = customType<{ data: Buffer; driverData: Buffer }>({
  dataType: () => "bytea",
});

/**
 * La foto de perfil, en la base y no en Blob (docs/app/gamificacion.md): el
 * teléfono la manda ya recortada a 256 × 256 en JPEG (unos 15 KB). Tabla
 * aparte para que leer `users` no arrastre imágenes.
 */
export const userAvatars = pgTable("user_avatars", {
  userId: uuid("user_id")
    .primaryKey()
    .references(() => users.id, { onDelete: "cascade" }),
  image: bytea("image").notNull(),
  mime: text("mime").notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

/* ── Coach y grupo (docs/app/coach-y-grupo.md) ─────────────────────────── */

/**
 * Perfil de coach: una fila por `users.role = 'coach'`, o sea la de Karin.
 * Las columnas de plan y cobro no se usan: la app no cobra. Quitarlas es una
 * migración pendiente de tener base propia (docs/app/pendientes.md).
 */
export const coaches = pgTable("coaches", {
  userId: uuid("user_id")
    .primaryKey()
    .references(() => users.id, { onDelete: "cascade" }),
  // Para invitar: KA-7K3P (4 caracteres sin 0/O ni 1/I).
  code: text("code").notNull().unique(),
  // Nombre de su marca, el que ven sus alumnos al ligarse.
  brandName: text("brand_name"),
  accentColor: text("accent_color"),
  // Si el coach compite en el ranking y los retos de su grupo. Por omisión
  // no: es el coach, no un alumno más.
  inRanking: boolean("in_ranking").notNull().default(false),
  // "coach" (hasta 30 alumnos) | "coach_plus" (sin tope) | "comp" (gratis).
  plan: text("plan").notNull().default("coach"),
  // "trialing" | "active" | "past_due" | "locked" | "canceled".
  billingStatus: text("billing_status").notNull().default("trialing"),
  trialEndsAt: timestamp("trial_ends_at"),
  currentPeriodEnd: timestamp("current_period_end"),
  // Desde cuándo falla el cobro: a los 7 días el panel se bloquea.
  pastDueSince: timestamp("past_due_since"),
  stripeCustomerId: text("stripe_customer_id").unique(),
  stripeSubscriptionId: text("stripe_subscription_id").unique(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

/**
 * Alumno ↔ coach. Un alumno tiene a lo más un vínculo abierto (pendiente o
 * activo), y lo garantiza la base. Los terminados se quedan como historial.
 * Desligarse no borra nada del alumno: sólo le quita la vista al coach.
 */
export const coachClients = pgTable(
  "coach_clients",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    coachId: uuid("coach_id").notNull().references(() => users.id, { onDelete: "cascade" }),
    clientId: uuid("client_id").notNull().references(() => users.id, { onDelete: "cascade" }),
    // "pending" (lo pidió el alumno) | "active" | "ended".
    status: text("status").notNull(),
    // "link" | "code" | "request" | "migration".
    source: text("source").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    acceptedAt: timestamp("accepted_at"),
    endedAt: timestamp("ended_at"),
    endedBy: uuid("ended_by").references(() => users.id, { onDelete: "set null" }),
  },
  (table) => [
    uniqueIndex("coach_clients_one_open_idx")
      .on(table.clientId)
      .where(sql`status in ('pending', 'active')`),
    index("coach_clients_coach_idx").on(table.coachId, table.status),
  ]
);

/** Sin uso: la app no cobra (docs/app/pendientes.md). */
export const stripeEvents = pgTable("stripe_events", {
  id: text("id").primaryKey(),
  receivedAt: timestamp("received_at").defaultNow().notNull(),
});

/**
 * Recetas (docs/app/plan-kit-guerreras.md, fase 6). Cada una es del coach que la
 * cargó y la ve su grupo. `category` es uno de los slugs de src/lib/recetas.ts.
 * Ingredientes y pasos van como texto, uno por renglón.
 */
export const recipes = pgTable(
  "recipes",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    coachId: uuid("coach_id").notNull().references(() => users.id, { onDelete: "cascade" }),
    category: text("category").notNull(),
    title: text("title").notNull(),
    minutes: integer("minutes"),
    servings: integer("servings"),
    ingredients: text("ingredients").notNull().default(""),
    steps: text("steps").notNull().default(""),
    note: text("note"),
    // Como en `users.avatar_updated_at`: versiona la URL de la foto.
    photoUpdatedAt: timestamp("photo_updated_at"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (table) => [index("recipes_coach_category_idx").on(table.coachId, table.category)]
);

/**
 * La foto que el coach le pone a un ejercicio desde el panel. `gif_blob_url`
 * apunta a `/api/ejercicio/<id>/foto`, así que toda la app la toma sola.
 */
export const exercisePhotos = pgTable("exercise_photos", {
  exerciseId: uuid("exercise_id")
    .primaryKey()
    .references(() => exercises.id, { onDelete: "cascade" }),
  image: bytea("image").notNull(),
  mime: text("mime").notNull(),
});

/** La foto de una receta, ya achicada por el teléfono. Aparte, para no leerla en las listas. */
export const recipePhotos = pgTable("recipe_photos", {
  recipeId: uuid("recipe_id")
    .primaryKey()
    .references(() => recipes.id, { onDelete: "cascade" }),
  image: bytea("image").notNull(),
  mime: text("mime").notNull(),
});
