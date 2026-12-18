import type { NextRequest } from "next/server";
import { getCurrentUserId } from "@/lib/session";
import { fotoDeEjercicio } from "@/server/ejercicios";

/**
 * La foto que el coach le subió a un ejercicio desde el panel. Sólo con sesión
 * iniciada. La dirección lleva `?v=` y cambia con cada foto nueva, así que se
 * puede guardar un año.
 */
export async function GET(_req: NextRequest, ctx: RouteContext<"/api/ejercicio/[id]/foto">) {
  if (!(await getCurrentUserId())) return new Response(null, { status: 401 });
  const { id } = await ctx.params;
  const foto = await fotoDeEjercicio(id);
  if (!foto) return new Response(null, { status: 404 });
  return new Response(new Uint8Array(foto.image), {
    headers: {
      "Content-Type": foto.mime,
      "Cache-Control": "private, max-age=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
