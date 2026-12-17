import { MARCA } from "@/lib/marca";

/**
 * Los datos de la responsable para la política de privacidad y los términos.
 * Nombre y mail salen del sitio de Karin; el domicilio legal lo tiene que dar
 * ella: no se inventa. Mientras falte alguno, /terminos y /privacidad muestran
 * arriba que son un borrador (docs/app/pendientes.md).
 */
export const RESPONSABLE = {
  /** Nombre completo o razón social de quien ofrece la app. */
  nombre: MARCA.coach as string,
  /** Domicilio legal para notificaciones (calle, número y ciudad). */
  domicilio: "",
  /** Mail para privacidad, derechos sobre los datos y soporte. */
  correo: MARCA.correo as string,
};

/** Fecha de la última versión de los dos documentos (YYYY-MM-DD). */
export const LEGAL_ACTUALIZADO = "2026-12-16";

export function legalCompleto(): boolean {
  return Boolean(RESPONSABLE.nombre && RESPONSABLE.domicilio && RESPONSABLE.correo);
}

/** Lo que va en el texto mientras falte un dato: visible a propósito. */
export function dato(valor: string): string {
  return valor || "[pendiente]";
}
