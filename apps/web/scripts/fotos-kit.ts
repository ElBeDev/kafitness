/**
 * Carga en la biblioteca del panel (Sitio → Imágenes) las fotos de Karin del kit
 * de Drive, para poder elegirlas en la portada sin subirlas a mano. Las fotos
 * están en scripts/fotos-kit/, ya achicadas. Se puede correr de nuevo: las que
 * ya están no se repiten.
 *
 *   npm run fotos:kit
 *
 * Ojo: escribe en la base y el almacenamiento de `.env.local`.
 */
import config from '@payload-config'
import path from 'path'
import { getPayload } from 'payload'
import { fileURLToPath } from 'url'

const carpeta = path.resolve(path.dirname(fileURLToPath(import.meta.url)), 'fotos-kit')

const FOTOS = [
  ['sentadilla', 'Karin haciendo una sentadilla, de perfil'],
  ['patada', 'Karin entrenando, con una pierna extendida hacia atrás'],
  ['de-espaldas', 'Karin de espaldas, con conjunto violeta'],
  ['de-frente', 'Karin de frente, con las manos en la cintura'],
  ['contra-la-pared', 'Karin apoyada contra una pared, con top blanco'],
  ['zancada', 'Karin en una zancada, con conjunto coral'],
  ['de-perfil', 'Karin de perfil, con top gris'],
  ['corriendo', 'Karin corriendo, con calzas verdes'],
  ['brazo-arriba', 'Karin estirando un brazo hacia arriba, con conjunto violeta'],
  ['estirando', 'Karin estirando una pierna, con conjunto violeta'],
] as const

const payload = await getPayload({ config })
let nuevas = 0
for (const [archivo, alt] of FOTOS) {
  const nombre = `karin-${archivo}`
  const { totalDocs } = await payload.count({ collection: 'media', where: { filename: { like: nombre } } })
  if (totalDocs) continue
  await payload.create({
    collection: 'media',
    data: { alt },
    file: await archivoDe(path.join(carpeta, `${archivo}.webp`), `${nombre}.webp`),
    context: { sinRevalidar: true },
  })
  nuevas++
}
console.log(`Listo: ${nuevas} fotos nuevas, ${FOTOS.length - nuevas} ya estaban.`)
process.exit(0)

async function archivoDe(ruta: string, name: string) {
  const { readFile } = await import('fs/promises')
  const data = await readFile(ruta)
  return { data, mimetype: 'image/webp', name, size: data.byteLength }
}
