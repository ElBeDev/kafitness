import { redirect } from "next/navigation";

/** Los desafíos se manejan desde el panel (docs/app/plan-panel-app.md). */
export default function CoachRetosPage() {
  redirect("/panel/desafios");
}
