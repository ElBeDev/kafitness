import type { acceso as Es } from "../es/acceso";

/** Login, signup and the cover with Karin's photo. */
export const acceso: typeof Es = {
  portada: {
    rol: "Fitness Coach · Personal Trainer",
    titulo: "Let's train together,",
    destacado: "warrior",
    empezar: "Start today",
    bajada: "Training, nutrition and mindset in one place. Habits that stick, results that last.",
    foto: "Karin Schröder, fitness coach and personal trainer",
    mensajeWhatsapp: "Hi Karin! I'd like to start training with you.",
  },

  login: {
    subtitulo: "Sign in to see your routines.",
    usuario: "Username",
    contrasena: "Password",
    entrar: "Sign in",
    sinCuenta: "Don't have an account?",
    registrate: "Sign up",
    errores: {
      invalid: "Incorrect username or password.",
      locked: "Too many attempts. Wait 15 minutes and try again.",
    },
  },

  registro: {
    titulo: "Create your account",
    subtitulo: "Just a username and a password.",
    usuario: "Username",
    contrasena: "Password",
    crearCuenta: "Create account",
    avisoSinCorreo:
      "We don't ask for an email: if you forget your password there's no way to recover it. Keep it somewhere safe.",
    yaTienesCuenta: "Already have an account?",
    iniciaSesion: "Sign in",
    errores: {
      invalid:
        "Username must be 3 to 40 characters (letters, numbers, . _ @ -) and password 4 to 128.",
      taken: "That username is already taken, pick another one.",
    },
  },

  /** Cuando el código de error del querystring no es ninguno de los conocidos. */
  errorGenerico: "Something went wrong, try again.",
};
