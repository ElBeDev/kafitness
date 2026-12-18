/**
 * Smoke test: creates a throwaway account straight in the DB, drives the
 * main flows in a real browser, and deletes the account (cascade) at the end.
 *
 *   node --env-file=.env.local tests/smoke.mjs            # against http://localhost:3000
 *   BASE_URL=https://<dominio> node --env-file=.env.local tests/smoke.mjs
 *
 * Needs DATABASE_URL and a Chromium for Playwright (`npx playwright install chromium`).
 */
import { chromium } from "playwright";
import { neon } from "@neondatabase/serverless";
import { execFileSync } from "node:child_process";
import { randomBytes, scryptSync } from "node:crypto";

const BASE = process.env.BASE_URL ?? "http://localhost:3000";
const consulta = neon(process.env.DATABASE_URL);
// La base es remota. Si no se llega a conectar se reintenta: un corte de red no
// tiene que dejar cuentas de prueba a medias en la base publicada.
const sql = async (strings, ...values) => {
  for (let intento = 0; ; intento++) {
    try {
      return await consulta(strings, ...values);
    } catch (e) {
      const sinConexion = /UND_ERR_CONNECT_TIMEOUT|ECONNRESET|ENOTFOUND|EAI_AGAIN/.test(`${e?.sourceError?.cause?.code} ${e?.sourceError?.code}`);
      if (!sinConexion || intento >= 6) throw e;
      await new Promise((r) => setTimeout(r, 6000));
    }
  }
};
const username = `smoke_${Date.now().toString(36)}`;
const password = "smoke1234";

const results = [];

/**
 * Espera a que la pantalla termine de llegar. Desde que hay `loading.tsx`, la
 * URL cambia al instante y primero se ve el esqueleto (`aria-busy`); leer la
 * página antes daría el esqueleto y no el contenido.
 */
async function ready(page) {
  await page.waitForFunction(() => !document.querySelector('[aria-busy="true"]'), null, { timeout: 30000 });
}
function check(name, ok, extra = "") {
  results.push({ name, ok });
  console.log(`${ok ? "✓" : "✗"} ${name}${extra ? ` — ${extra}` : ""}`);
}

async function createUser() {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(password, salt, 64).toString("hex");
  // Oculta del ranking: corriendo contra producción, la cuenta desechable no
  // debe asomarse en la tabla de Retos que ven los alumnos reales.
  const [u] = await sql`insert into users (username, password_hash, show_in_ranking) values (${username}, ${salt + ":" + hash}, false) returning id`;
  return u.id;
}

/**
 * Aislamiento entre coaches (docs/app/coach-y-grupo.md): el coach A no puede ver
 * nada del alumno del coach B, ni entrando a la URL directa; a su propio
 * alumno sí, aunque esté oculto del ranking. Y por grupos (§5): un alumno
 * visible de A sólo compite con su grupo y no ve la foto ni la tarjeta del
 * alumno de B. Ningún socio real las ve: cada coach desechable es su propio
 * grupo. Se borran al final.
 */
async function isolation(browser) {
  const tag = Date.now().toString(36);
  const salt = randomBytes(16).toString("hex");
  const hash = salt + ":" + scryptSync(password, salt, 64).toString("hex");
  const mk = async (name, role, visible = false) => {
    const [u] = await sql`insert into users (username, password_hash, show_in_ranking, role) values (${`smoke_${name}_${tag}`}, ${hash}, ${visible}, ${role}) returning id, username`;
    return u;
  };
  const coachA = await mk("coacha", "coach");
  const coachB = await mk("coachb", "coach");
  const clientA = await mk("alumnoa", "member");
  const clientA2 = await mk("alumnoa2", "member", true);
  const clientB = await mk("alumnob", "member", true);
  const ids = [coachA.id, coachB.id, clientA.id, clientA2.id, clientB.id];
  try {
    await sql`insert into coaches (user_id, code, plan, billing_status) values (${coachA.id}, ${`SMK-A${tag}`}, 'comp', 'active'), (${coachB.id}, ${`SMK-B${tag}`}, 'comp', 'active')`;
    await sql`insert into coach_clients (coach_id, client_id, status, source, accepted_at) values (${coachA.id}, ${clientA.id}, 'active', 'migration', now()), (${coachA.id}, ${clientA2.id}, 'active', 'migration', now()), (${coachB.id}, ${clientB.id}, 'active', 'migration', now())`;
    const jpeg = Buffer.from([0xff, 0xd8, 0xff, 0xd9]);
    await sql`insert into user_avatars (user_id, image, mime) values (${clientA.id}, ${jpeg}, 'image/jpeg'), (${clientB.id}, ${jpeg}, 'image/jpeg')`;
    const [routineB] = await sql`insert into routines (user_id, name) values (${clientB.id}, 'Smoke B') returning id`;
    const [sessionB] = await sql`insert into workout_sessions (user_id, routine_id, finished_at) values (${clientB.id}, ${routineB.id}, now()) returning id`;

    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
    await ctx.addCookies([{ name: "kafitness:idioma", value: "es", url: BASE }]);
    const page = await ctx.newPage();
    await page.goto(`${BASE}/login`);
    await page.fill('input[name="username"]', coachA.username);
    await page.fill('input[name="password"]', password);
    await Promise.all([page.waitForURL(`${BASE}/`), page.click('button[type="submit"]')]);
    await ready(page);

    const status = async (path) => (await page.request.get(`${BASE}${path}`, { maxRedirects: 0 })).status();
    await page.goto(`${BASE}/coach`, { waitUntil: "networkidle" });
    const panel = await page.textContent("body");
    check("coach panel: only own members", panel.includes(clientA.username) && !panel.includes(clientB.username));
    const own = await (await page.request.get(`${BASE}/coach/usuarios/${clientA.id}`)).text();
    check("own member visible", own.includes(clientA.username) && !own.includes("NEXT_HTTP_ERROR_FALLBACK;404"));
    check("own hidden member's photo", (await status(`/api/avatar/${clientA.id}`)) === 200);
    // Las páginas van en streaming (loading.tsx), así que el código HTTP ya
    // salió como 200 cuando notFound() corre: se revisa el contenido. El
    // texto "could not be found" viene en todas las páginas; la marca de que
    // de verdad fue 404 es NEXT_HTTP_ERROR_FALLBACK;404. La foto es un route
    // handler y sí da 404 de verdad.
    const blockedPage = async (path) => {
      const html = await (await page.request.get(`${BASE}${path}`)).text();
      return html.includes("NEXT_HTTP_ERROR_FALLBACK;404") && !html.includes(clientB.username) && !html.includes("Smoke B");
    };
    const blocked = await Promise.all([
      blockedPage(`/coach/usuarios/${clientB.id}`),
      blockedPage(`/coach/usuarios/${clientB.id}/sesion/${sessionB.id}`),
      blockedPage(`/rutinas/${routineB.id}`),
      blockedPage(`/retos/alumno/${clientB.id}`),
      status(`/api/avatar/${clientB.id}`).then((s) => s === 404),
    ]);
    check("other coach's member: not found everywhere", blocked.every(Boolean), blocked.join(","));

    // Recetas: cada una es de un coach y la ve sólo su grupo (docs/app/plan-kit-guerreras.md, fase 6).
    await sql`insert into recipes (coach_id, category, title, ingredients, steps) values (${coachA.id}, 'snacks', 'Smoke receta A', 'uno', 'paso')`;
    const [recetaB] = await sql`insert into recipes (coach_id, category, title) values (${coachB.id}, 'snacks', 'Smoke receta B') returning id`;
    await page.goto(`${BASE}/recetas`, { waitUntil: "networkidle" });
    await ready(page);
    check("recetas: 8 categories, own count", (await page.locator('a[href^="/recetas/"]').count()) === 8 && (await page.textContent("body")).includes("1 receta"));
    await page.goto(`${BASE}/recetas/snacks`, { waitUntil: "networkidle" });
    await ready(page);
    const lista = await page.textContent("body");
    check("recetas: coach sees only own, can add", lista.includes("Smoke receta A") && !lista.includes("Smoke receta B") && (await page.locator('a[aria-label="Agregar receta"]').count()) === 1);
    check("recetas: other coach's recipe not found", await blockedPage(`/recetas/receta/${recetaB.id}`));

    // El panel (docs/app/plan-panel-app.md): sólo del coach, cada uno con lo suyo, y
    // el catálogo de ejercicios sólo lo cambia quien administra la app.
    await sql`insert into exercises (name, name_es, body_part, hidden) values (${`smoke ej visible ${tag}`}, ${`Smoke ej visible ${tag}`}, 'waist', false), (${`smoke ej oculto ${tag}`}, ${`Smoke ej oculto ${tag}`}, 'waist', true)`;
    await page.goto(`${BASE}/panel/recetas`, { waitUntil: "networkidle" });
    await ready(page);
    const tabla = await page.textContent("main");
    check("panel: coach sees own recipes only", tabla.includes("Smoke receta A") && !tabla.includes("Smoke receta B") && (await page.locator("aside nav a").count()) === 6);
    await page.goto(`${BASE}/panel/ejercicios?q=${encodeURIComponent(`Smoke ej`)}%20`, { waitUntil: "networkidle" });
    await ready(page);
    const catalogo = await page.textContent("main");
    check(
      "panel: catalogue shows hidden ones, read-only without admin",
      catalogo.includes(`Smoke ej visible ${tag}`) && catalogo.includes(`Smoke ej oculto ${tag}`) && (await page.locator('select[name="equipo"] option[value="dumbbell"]').textContent()) === "Mancuernas" && (await page.locator('a[href="/panel/ejercicios/nuevo"]').count()) === 0 && (await page.locator('button[aria-label="Ocultar"]').count()) === 0
    );
    await ctx.close();

    const ctx2 = await browser.newContext({ viewport: { width: 390, height: 844 } });
    await ctx2.addCookies([{ name: "kafitness:idioma", value: "es", url: BASE }]);
    const page2 = await ctx2.newPage();
    await page2.goto(`${BASE}/login`);
    await page2.fill('input[name="username"]', clientA2.username);
    await page2.fill('input[name="password"]', password);
    await Promise.all([page2.waitForURL(`${BASE}/`), page2.click('button[type="submit"]')]);
    await ready(page2);
    await page2.goto(`${BASE}/retos`, { waitUntil: "networkidle" });
    const board = (await page2.textContent("body")).toLowerCase();
    check(
      "ranking: only own group",
      board.includes(clientA2.username) && !board.includes(clientB.username) && !board.includes(coachA.username)
    );
    const card = await (await page2.request.get(`${BASE}/retos/alumno/${clientB.id}`)).text();
    const photo = (await page2.request.get(`${BASE}/api/avatar/${clientB.id}`, { maxRedirects: 0 })).status();
    const other = [card.includes("NEXT_HTTP_ERROR_FALLBACK;404") && !card.includes(clientB.username), photo === 404];
    const suya = await (await page2.request.get(`${BASE}/recetas/receta/${(await sql`select id from recipes where coach_id = ${coachA.id}`)[0].id}`)).text();
    const ajena = await (await page2.request.get(`${BASE}/recetas/receta/${(await sql`select id from recipes where coach_id = ${coachB.id}`)[0].id}`)).text();
    check(
      "recetas: member sees own coach's, not another's, can't edit",
      suya.includes("Smoke receta A") && !suya.includes("Borrar receta") && ajena.includes("NEXT_HTTP_ERROR_FALLBACK;404") && !ajena.includes("Smoke receta B")
    );
    check("other group's visible member: not found", other.every(Boolean), other.join(","));
    await page2.goto(`${BASE}/panel/recetas`, { waitUntil: "networkidle" });
    await ready(page2);
    check("panel: members are sent home", page2.url() === `${BASE}/`);
    const hallados = (await (await page2.request.get(`${BASE}/api/exercises/search?q=${encodeURIComponent(`smoke ej`)}`)).json()).items.map((i) => i.nameEs);
    check("exercises: hidden ones are not offered in the app", hallados.includes(`Smoke ej visible ${tag}`) && !hallados.includes(`Smoke ej oculto ${tag}`), hallados.join(","));
    // El «cómo se hace» del catálogo va en español (docs/app/plan-instrucciones-es.md).
    const sentadillas = (await (await page2.request.get(`${BASE}/api/exercises/search?q=sentadilla`)).json()).items;
    const enIngles = sentadillas.filter((i) => !/^Step:1 /.test(i.instructions ?? "") || /\b(the|your|with|and)\b/i.test(i.instructions));
    check("exercises: catalogue steps are in Spanish", sentadillas.length > 5 && enIngles.length === 0, `${sentadillas.length} vistos, ${enIngles.length} en inglés`);
    await ctx2.close();
  } finally {
    await sql`delete from exercises where name in (${`smoke ej visible ${tag}`}, ${`smoke ej oculto ${tag}`}) and user_id is null and external_id is null`;
    await sql`delete from users where id = any(${ids})`;
    console.log(`cleanup: deleted the 5 isolation accounts`);
  }
}

/**
 * El grupo de Karin (docs/app/coach-y-grupo.md), como lo haría una persona: alta
 * de coach con el script, alumno nuevo que entra por el link, solicitud por usuario que el
 * coach acepta, copiar una rutina a los dos ("De Karin") y dejar al coach.
 * Todo con un sufijo propio y borrado al final.
 */
async function coachFlow(browser) {
  const tag = Date.now().toString(36);
  const coachUser = `smoke_coach_${tag}`;
  const linkUser = `smoke_liga_${tag}`;
  const reqUser = `smoke_pide_${tag}`;
  const newPage = async () => {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
    await ctx.addCookies([{ name: "kafitness:idioma", value: "es", url: BASE }]);
    return { ctx, page: await ctx.newPage() };
  };
  const idOf = async (u) => (await sql`select id from users where username = ${u}`)[0]?.id;
  const link = async (coachId, clientId) =>
    (await sql`select status from coach_clients where coach_id = ${coachId} and client_id = ${clientId} order by created_at desc limit 1`)[0]?.status;
  try {
    // 1. Alta de coach
    const coach = await newPage();
    await coach.page.goto(`${BASE}/registro`);
    await coach.page.fill('input[name="username"]', coachUser);
    await coach.page.fill('input[name="password"]', password);
    await Promise.all([coach.page.waitForURL(`${BASE}/`), coach.page.click('button[type="submit"]')]);
    execFileSync("node_modules/.bin/tsx", ["scripts/alta-coach.ts", coachUser], { env: process.env });
    await coach.page.goto(`${BASE}/coach`, { waitUntil: "networkidle" });
    const code = (await coach.page.textContent("body")).match(/KA-[0-9A-Z]{4}/)?.[0];
    check("coach script → panel with code", Boolean(code), code ?? "");
    const coachId = await idOf(coachUser);

    // 2. Alumno nuevo por el link
    const viaLink = await newPage();
    await viaLink.page.goto(`${BASE}/unirse/${code}`);
    await Promise.all([viaLink.page.waitForURL(`${BASE}/registro`), viaLink.page.click("text=Crear cuenta")]);
    await ready(viaLink.page);
    check("join link → signup shows coach", (await viaLink.page.textContent("body")).includes("Entrená con"));
    await viaLink.page.fill('input[name="username"]', linkUser);
    await viaLink.page.fill('input[name="password"]', password);
    await Promise.all([viaLink.page.waitForURL(`${BASE}/`), viaLink.page.click('button[type="submit"]')]);
    await ready(viaLink.page);
    const linkId = await idOf(linkUser);
    check("signup via link → linked", (await link(coachId, linkId)) === "active");

    // 3. Solicitud por usuario, aceptada por el coach
    const salt = randomBytes(16).toString("hex");
    await sql`insert into users (username, password_hash) values (${reqUser}, ${salt + ":" + scryptSync(password, salt, 64).toString("hex")})`;
    const reqId = await idOf(reqUser);
    const asks = await newPage();
    await asks.page.goto(`${BASE}/login`);
    await asks.page.fill('input[name="username"]', reqUser);
    await asks.page.fill('input[name="password"]', password);
    await Promise.all([asks.page.waitForURL(`${BASE}/`), asks.page.click('button[type="submit"]')]);
    await ready(asks.page);
    await asks.page.goto(`${BASE}/perfil`);
    await asks.page.fill("#coach-username", coachUser);
    await Promise.all([asks.page.waitForURL(/coach=enviada/), asks.page.click("text=Pedir unirme")]);
    await ready(asks.page);
    check("request by username → pending", (await link(coachId, reqId)) === "pending");
    await coach.page.goto(`${BASE}/coach`, { waitUntil: "networkidle" });
    await coach.page.click("text=Aceptar");
    // Se espera a la base y no al texto: los títulos de sección van en
    // mayúsculas por CSS y innerText las devuelve así.
    for (let i = 0; i < 30 && (await link(coachId, reqId)) !== "active"; i++) await new Promise((r) => setTimeout(r, 500));
    check("coach accepts → active", (await link(coachId, reqId)) === "active");
    await coach.page.goto(`${BASE}/coach`, { waitUntil: "networkidle" });
    const panel = await coach.page.textContent("body");
    check("panel lists both members", panel.includes(linkUser) && panel.includes(reqUser));

    // 4. Copiar una rutina del coach a los dos
    const [ex] = await sql`select id from exercises where user_id is null order by name limit 1`;
    const [r] = await sql`insert into routines (user_id, name) values (${coachId}, 'Smoke Copia') returning id`;
    await sql`insert into routine_exercises (routine_id, exercise_id, sort_order, target_sets, target_reps) values (${r.id}, ${ex.id}, 0, 2, 12)`;
    await coach.page.goto(`${BASE}/coach/copiar/${r.id}`, { waitUntil: "networkidle" });
    for (const box of await coach.page.locator('input[name="clientId"]').all()) await box.check();
    await Promise.all([coach.page.waitForURL(/ok=2/), coach.page.click("button:has-text('Copiar')")]);
    await ready(coach.page);
    const copias = await sql`select count(*)::int n from routines where created_by = ${coachId} and user_id in (${linkId}, ${reqId}) and name = 'Smoke Copia'`;
    check("copy routine to 2 members", copias[0].n === 2);
    await viaLink.page.goto(`${BASE}/rutinas`, { waitUntil: "networkidle" });
    check("member sees 'De Karin'", (await viaLink.page.textContent("body")).includes("De Karin"));

    // 5. Dejar al coach
    await asks.page.goto(`${BASE}/perfil`, { waitUntil: "networkidle" });
    await asks.page.click("text=Dejar a mi coach");
    await Promise.all([asks.page.waitForURL(/perfil/), asks.page.click("text=Sí, dejarlo")]);
    await ready(asks.page);
    await asks.page.waitForFunction(() => document.body.innerText.includes("Todavía no estás en el grupo"), null, { timeout: 15000 });
    check("member leaves coach → ended", (await link(coachId, reqId)) === "ended");

    for (const p of [coach, viaLink, asks]) await p.ctx.close();
  } finally {
    await sql`delete from users where username in (${coachUser}, ${linkUser}, ${reqUser})`;
    console.log("cleanup: deleted the 3 coach-flow accounts");
  }
}

/**
 * Páginas públicas sin sesión, con la marca de Karin, y /admin: una cuenta
 * normal no entra; la de mantenimiento sí, y no es un panel de alumnos.
 */
async function adminAndPublic(browser, normalPage) {
  const ctx = await browser.newContext();
  const anon = await ctx.newPage();
  for (const [path, text] of [["/login", "Karin Schröder"], ["/terminos", "No es consejo médico"], ["/privacidad", "25.326"]]) {
    const res = await anon.goto(`${BASE}${path}`, { waitUntil: "networkidle" });
    check(`public ${path}`, res.status() === 200 && (await anon.textContent("body")).includes(text));
  }
  await ctx.close();

  await normalPage.goto(`${BASE}/admin`, { waitUntil: "networkidle" });
  check("normal account can't open /admin", new URL(normalPage.url()).pathname === "/");

  const tag = Date.now().toString(36);
  const salt = randomBytes(16).toString("hex");
  const hash = salt + ":" + scryptSync(password, salt, 64).toString("hex");
  const [admin] = await sql`insert into users (username, password_hash, is_admin, show_in_ranking) values (${`smoke_admin_${tag}`}, ${hash}, true, false) returning id, username`;
  try {
    const actx = await browser.newContext();
    await actx.addCookies([{ name: "kafitness:idioma", value: "es", url: BASE }]);
    const page = await actx.newPage();
    await page.goto(`${BASE}/login`);
    await page.fill('input[name="username"]', admin.username);
    await page.fill('input[name="password"]', password);
    await Promise.all([page.waitForURL(`${BASE}/`), page.click('button[type="submit"]')]);
    await ready(page);
    await page.goto(`${BASE}/admin`, { waitUntil: "networkidle" });
    check("maintenance account opens /admin", (await page.textContent("body")).includes("Respaldo de los gifs"));
    await actx.close();
  } finally {
    await sql`delete from users where id = ${admin.id}`;
    console.log("cleanup: deleted the maintenance account");
  }
}

async function main() {
  const userId = await createUser();
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  // La suite busca textos en español: se fija el idioma para que no dependa de
  // la preferencia del navegador ni se caiga cuando la app está en inglés.
  await ctx.addCookies([{ name: "kafitness:idioma", value: "es", url: BASE }]);
  const page = await ctx.newPage();
  try {
    await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
    check("unauthenticated → /login", page.url().endsWith("/login"));

    await page.fill('input[name="username"]', username);
    await page.fill('input[name="password"]', password);
    await Promise.all([page.waitForURL(`${BASE}/`), page.click('button[type="submit"]')]);
    await ready(page);
    check("login", page.url() === `${BASE}/`);

    await page.goto(`${BASE}/rutinas`, { waitUntil: "networkidle" });
    await page.click('button[aria-label="Nueva rutina"]');
    await page.waitForSelector('input[name="name"]');
    await page.fill('input[name="name"]', "Smoke Push");
    await Promise.all([page.waitForURL(/\/rutinas\/[0-9a-f-]{36}$/), page.click("text=Crear rutina")]);
    await ready(page);
    check("create routine", /\/rutinas\/[0-9a-f-]{36}$/.test(page.url()));
    const routineUrl = page.url();

    await page.click("text=Agregar ejercicio");
    await page.waitForSelector('input[placeholder^="Buscar"]');
    // The picker already shows a browse list before typing, so "a card
    // appeared" proves nothing: wait for this query's response, then for
    // cards that actually match it. A fixed 1 s wait lost the race against
    // a cold start in production (8/9 on 2026-09-23 with results that did
    // arrive a moment later).
    const searchDone = page.waitForResponse(
      (r) => r.url().includes("/api/exercises/search") && new URL(r.url()).searchParams.get("q") === "press de banca",
      { timeout: 20000 }
    );
    await page.fill('input[placeholder^="Buscar"]', "press de banca");
    await searchDone.catch(() => {});
    const matches = page.locator(".grid button[type=button]", { hasText: /press de banca/i });
    await matches.first().waitFor({ timeout: 10000 }).catch(() => {});
    const cards = await matches.count();
    check("search in Spanish", cards > 0, `${cards} resultados`);
    await matches.first().click();
    await page.click("text=Agregar a la rutina");
    // El botón aparece cuando la rutina ya tiene el ejercicio. Una espera fija
    // perdía la carrera contra la base cuando tarda (igual que la búsqueda).
    const empezar = page.getByText("Empezar entrenamiento").first();
    await empezar.waitFor({ timeout: 15000 }).catch(() => {});
    check("add exercise", await empezar.isVisible());

    await page.click("text=Empezar entrenamiento");
    await page.waitForURL(/\/entrenar\//);
    await ready(page);
    await page.waitForTimeout(500);
    await page.locator('input[name="load"]').first().fill("40");
    await page.locator('input[name="reps"]').first().fill("10");
    await page.locator("form[data-exercise] button[type=submit]").first().click();
    // La serie queda hecha cuando su botón pasa a dorado. Mirar sólo que no
    // diga «Guardando» pasaba de largo si todavía no había empezado a guardar.
    const hecha = page.locator("form[data-exercise] button.bg-sets").first();
    await hecha.waitFor({ timeout: 15000 }).catch(() => {});
    check("log a set", (await page.locator("form[data-exercise] button.bg-sets").count()) >= 1);

    await page.click("text=Terminar entrenamiento");
    await page.waitForURL(/\/progreso/);
    await ready(page);
    check("finish session → progreso", (await page.textContent("body")).includes("Smoke Push"));

    // Gamificación (docs/app/gamificacion.md): la sesión da XP y Hoy enseña el rango.
    await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
    check("rank on Hoy", /Bronce I{1,3}/.test(await page.textContent("body")));

    await page.goto(`${BASE}/perfil`, { waitUntil: "networkidle" });
    check("perfil loads", (await page.textContent("body")).includes(username));

    await page.goto(`${BASE}/retos`, { waitUntil: "networkidle" });
    // La cuenta del smoke no tiene coach: en lugar de ranking, la tarjeta.
    check("retos loads", (await page.textContent("body")).includes("Cuando te sumes al grupo de Karin"));

    await page.goto(routineUrl, { waitUntil: "networkidle" });
    await page.click("text=Eliminar rutina");
    await Promise.all([page.waitForURL(`${BASE}/rutinas`), page.click("text=Sí, eliminar")]);
    await ready(page);
    check("delete routine", page.url() === `${BASE}/rutinas`);
    await isolation(browser);
    await coachFlow(browser);
    await adminAndPublic(browser, page);
  } catch (err) {
    check("unexpected error", false, String(err).slice(0, 200));
  } finally {
    await browser.close();
    await sql`delete from users where id = ${userId}`;
    console.log(`cleanup: deleted ${username}`);
  }

  const failed = results.filter((r) => !r.ok);
  console.log(`\n${results.length - failed.length}/${results.length} passed`);
  process.exit(failed.length ? 1 : 0);
}

main();
