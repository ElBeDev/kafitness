import type { publico as Es } from "../es/publico";

/** Legal pages: the public footer and the consent line at signup. */
export const publico: typeof Es = {
  legal: {
    terminos: "Terms",
    privacidad: "Privacy policy",
    borrador: "Draft: some of the controller's details and a lawyer's review are still missing.",
    actualizado: (fecha) => `Last updated: ${fecha}`,
    soloEspanol: "These documents are governed by Argentine law and are only available in Spanish.",
    aceptas: "By creating your account you accept the",
    y: "and the",
  },
};
