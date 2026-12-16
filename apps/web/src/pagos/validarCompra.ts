import type { PayloadRequest } from 'payload'

export type Comprador = { nombre: string; telefono: string; notas: string }

type Linea = { product: unknown; variant?: unknown; quantity: number }
type Direccion = { addressLine1: string; addressLine2: string; city: string; state: string; postalCode: string }

const idDe = (v: unknown) => (typeof v === 'object' && v !== null && 'id' in v ? (v as { id: number }).id : (v as number))
const limpio = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '')

const MAX_UNIDADES = 20

/**
 * Lee de la base cada producto del carrito y arma el pedido con esos datos.
 * Tira un error si algo no se puede vender. Lo usa todo medio de pago.
 */
export async function validarCompra({
  req,
  items,
  comprador,
  direccion,
  email,
}: {
  req: PayloadRequest
  items: Linea[]
  comprador?: Partial<Comprador>
  direccion?: Record<string, unknown>
  email: string
}) {
  if (!items?.length) throw new Error('El carrito está vacío.')

  let total = 0
  let hayEnvio = false
  const lineas: { product: number; variant?: number; quantity: number }[] = []

  for (const item of items) {
    const quantity = Math.floor(Number(item.quantity))
    if (!(quantity >= 1 && quantity <= MAX_UNIDADES)) throw new Error('Cantidad inválida.')

    const product = await req.payload.findByID({ collection: 'products', id: idDe(item.product), depth: 0, req })
    if (product._status !== 'published') throw new Error('Un producto ya no está a la venta.')
    if (product.muestra) throw new Error('Un producto es de muestra y no se puede comprar.')

    let precio = product.priceInARS
    let stock = product.inventory
    let variant: number | undefined
    if (product.enableVariants) {
      if (!item.variant) throw new Error('Falta elegir una opción del producto.')
      const v = await req.payload.findByID({ collection: 'variants', id: idDe(item.variant), depth: 0, req })
      if (idDe(v.product) !== product.id) throw new Error('La opción no es de ese producto.')
      variant = v.id
      precio = v.priceInARS
      stock = v.inventory
    }
    if (!precio || precio <= 0) throw new Error('Un producto no tiene precio.')
    if (product.tipo === 'fisico') {
      hayEnvio = true
      if ((stock ?? 0) < quantity) throw new Error('No hay stock suficiente.')
    }

    total += precio * quantity
    lineas.push({ product: product.id, quantity, ...(variant ? { variant } : {}) })
  }

  const quien: Comprador = {
    nombre: limpio(comprador?.nombre, 80),
    telefono: limpio(comprador?.telefono, 30),
    notas: limpio(comprador?.notas, 500),
  }
  if (!quien.nombre || !quien.telefono) throw new Error('Faltan el nombre o el teléfono.')

  const mail = limpio(email, 120).toLowerCase()
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)) throw new Error('El mail no es válido.')

  let envio: (Direccion & { country: string; firstName: string; phone: string }) | undefined
  if (hayEnvio) {
    envio = {
      firstName: quien.nombre,
      phone: quien.telefono,
      addressLine1: limpio(direccion?.addressLine1, 120),
      addressLine2: limpio(direccion?.addressLine2, 80),
      city: limpio(direccion?.city, 80),
      state: limpio(direccion?.state, 80),
      postalCode: limpio(direccion?.postalCode, 12),
      country: 'AR',
    }
    if (!envio.addressLine1 || !envio.city || !envio.state || !envio.postalCode) {
      throw new Error('Falta la dirección de envío.')
    }
  }

  return { total, items: lineas, comprador: quien, email: mail, direccion: envio }
}
