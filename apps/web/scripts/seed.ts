/**
 * Carga las categorías y los productos DE MUESTRA. Salen de lo que Karin
 * muestra en su Instagram (docs/plan-web-y-app.md §2); los precios son
 * inventados. Van marcados como muestra: se ven, no se compran. Se puede
 * correr de nuevo: lo que ya existe no se toca.
 *
 *   npm run seed
 */
import config from '@payload-config'
import { getPayload } from 'payload'

const payload = await getPayload({ config })
const context = { sinRevalidar: true }

const parrafos = (...textos: string[]) => ({
  root: {
    type: 'root',
    version: 1,
    direction: 'ltr' as const,
    format: '' as const,
    indent: 0,
    children: textos.map((text) => ({
      type: 'paragraph',
      version: 1,
      direction: 'ltr' as const,
      format: '' as const,
      indent: 0,
      textFormat: 0,
      children: [{ type: 'text', version: 1, text, detail: 0, format: 0, mode: 'normal', style: '' }],
    })),
  },
})

const CATEGORIAS = [
  { title: 'Planes', slug: 'planes', orden: 1 },
  { title: 'Asesorías', slug: 'asesorias', orden: 2 },
  { title: 'Suplementos', slug: 'suplementos', orden: 3 },
  { title: 'Accesorios', slug: 'accesorios', orden: 4 },
]

const PRODUCTOS = [
  {
    title: 'Plan online · Gym',
    slug: 'plan-online-gym',
    categoria: 'planes',
    tipo: 'servicio' as const,
    pesos: 45000,
    resumen: 'Un mes de rutinas a tu medida para entrenar en el gym.',
    texto: [
      'Un plan personalizado según tu nivel, tus objetivos y tus tiempos, para hacer en el gimnasio.',
      'Lo seguís desde la app: cada ejercicio con su demostración, tus pesos y tu progreso.',
    ],
  },
  {
    title: 'Plan online · Casa',
    slug: 'plan-online-casa',
    categoria: 'planes',
    tipo: 'servicio' as const,
    pesos: 40000,
    resumen: 'Un mes de rutinas a tu medida para entrenar en casa.',
    texto: [
      'El mismo seguimiento, pensado para tu casa y con lo que tengas a mano.',
      'Lo seguís desde la app: cada ejercicio con su demostración, tus pesos y tu progreso.',
    ],
  },
  {
    title: 'Asesoría en suplementos',
    slug: 'asesoria-en-suplementos',
    categoria: 'asesorias',
    tipo: 'servicio' as const,
    pesos: 20000,
    resumen: 'Elegí sólo lo que necesitás, sin gastar de más.',
    texto: ['Una asesoría personalizada para elegir según tus objetivos, con marcas de confianza.'],
  },
  {
    title: 'Suplemento Star Nutrition',
    slug: 'suplemento-star-nutrition',
    categoria: 'suplementos',
    tipo: 'fisico' as const,
    pesos: 38000,
    resumen: 'Karin define cuál, el sabor y el tamaño.',
    texto: ['Producto de muestra. Falta cargar el producto exacto, su foto y su información nutricional.'],
  },
  {
    title: 'Pancakes proteicos Granger',
    slug: 'pancakes-proteicos-granger',
    categoria: 'suplementos',
    tipo: 'fisico' as const,
    pesos: 9500,
    resumen: 'Premezcla salada para preparar pancakes con proteína.',
    texto: ['Producto de muestra. Falta cargar su foto y su información nutricional.'],
  },
  {
    title: 'Barras IronBar, caja',
    slug: 'barras-ironbar-caja',
    categoria: 'suplementos',
    tipo: 'fisico' as const,
    pesos: 30000,
    resumen: 'Caja de barras con proteína.',
    texto: ['Producto de muestra. Falta cargar los sabores, la cantidad por caja y la foto.'],
  },
  {
    title: 'Shaker',
    slug: 'shaker',
    categoria: 'accesorios',
    tipo: 'fisico' as const,
    pesos: 12000,
    resumen: 'Vaso mezclador para el gym.',
    texto: ['Producto de muestra. Falta cargar los colores y la foto.'],
  },
]

const ids = new Map<string, number>()
for (const c of CATEGORIAS) {
  const { docs } = await payload.find({ collection: 'categories', where: { slug: { equals: c.slug } }, limit: 1 })
  ids.set(c.slug, (docs[0] ?? (await payload.create({ collection: 'categories', data: c, context }))).id)
}

let nuevos = 0
for (const { categoria, pesos, texto, ...p } of PRODUCTOS) {
  const { totalDocs } = await payload.count({ collection: 'products', where: { slug: { equals: p.slug } } })
  if (totalDocs) continue
  await payload.create({
    collection: 'products',
    context,
    data: {
      ...p,
      _status: 'published',
      muestra: true,
      categories: [ids.get(categoria)!],
      description: parrafos(...texto),
      priceInARSEnabled: true,
      priceInARS: pesos * 100,
      ...(p.tipo === 'fisico' ? { inventory: 10 } : {}),
    },
  })
  nuevos++
}
console.log(`Listo: ${nuevos} productos de muestra nuevos, ${PRODUCTOS.length - nuevos} ya estaban.`)
process.exit(0)
