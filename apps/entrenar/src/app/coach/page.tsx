import { redirect } from "next/navigation";

/**
 * El panel del coach se mudó a `/panel` (docs/app/plan-panel-app.md). Esta
 * dirección queda para los links y avisos viejos.
 */
export default function CoachPage() {
  redirect("/panel/alumnos");
}
