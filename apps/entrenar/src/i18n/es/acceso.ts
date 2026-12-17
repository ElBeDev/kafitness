/** Login, registro y la portada con la foto de Karin. */
export const acceso = {
  /** Los textos de la portada son los del kit de la app (docs/marca.md §3). */
  portada: {
    rol: "Coach Fitness · Personal Trainer",
    titulo: "Entrenemos juntas,",
    destacado: "guerrera",
    empezar: "Empezá hoy",
    bajada: "Entrenamiento, nutrición y mentalidad en un mismo lugar. Hábitos que se sostienen, resultados que duran.",
    foto: "Karin Schröder, Coach Fitness y Personal Trainer",
    mensajeWhatsapp: "Hola Karin! Quiero empezar a entrenar con vos.",
  },

  login: {
    subtitulo: "Entrá para ver tus rutinas y seguir tu progreso.",
    usuario: "Usuario",
    contrasena: "Contraseña",
    entrar: "Entrar",
    sinCuenta: "¿No tenés cuenta?",
    registrate: "Registrate",
    errores: {
      invalid: "Usuario o contraseña incorrectos.",
      locked: "Demasiados intentos. Esperá 15 minutos y probá de nuevo.",
    },
  },

  registro: {
    titulo: "Creá tu cuenta",
    subtitulo: "Sólo un usuario y una contraseña. El primer paso lo das hoy.",
    usuario: "Usuario",
    contrasena: "Contraseña",
    crearCuenta: "Crear cuenta",
    avisoSinCorreo:
      "No pedimos mail: si olvidás la contraseña no hay forma de recuperarla. Guardala bien.",
    yaTienesCuenta: "¿Ya tenés cuenta?",
    iniciaSesion: "Iniciá sesión",
    errores: {
      invalid: "Usuario de 3 a 40 caracteres (letras, números, . _ @ -) y contraseña de 4 a 128.",
      taken: "Ese usuario ya existe, elegí otro.",
    },
  },

  /** Cuando el código de error del querystring no es ninguno de los conocidos. */
  errorGenerico: "Algo salió mal, probá de nuevo.",
};
