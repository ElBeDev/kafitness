import type { NextRequest } from "next/server";
import { getCurrentUserId } from "@/lib/session";
import { fotoPara } from "@/server/recetas";

/**
 * La foto de una receta. Sólo con sesión iniciada y sólo para el grupo del
 * coach que la cargó. La URL lleva `?v=` con la fecha de la foto, así que se
 * puede guardar un año.
 */
export async function GET(_req: NextRequest, ctx: RouteContext<"/api/receta/[id]/foto">) {
  const viewerId = await getCurrentUserId();
  if (!viewerId) return new Response(null, { status: 401 });
  const { id } = await ctx.params;
  const foto = await fotoPara(viewerId, id);
  if (!foto) return new Response(null, { status: 404 });
  return new Response(new Uint8Array(foto.image), {
    headers: {
      "Content-Type": foto.mime,
      "Cache-Control": "private, max-age=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
