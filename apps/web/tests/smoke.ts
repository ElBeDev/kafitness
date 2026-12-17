/**
 * Prueba la tienda como la usaría una persona, en un navegador de verdad, y que
 * lo cerrado esté cerrado. Crea sus propios productos y pedidos y los borra.
 *
 *   npm run smoke                                (contra http://localhost:3000)
 *   BASE_URL=https://<dominio> npm run smoke     (usa la base de DATABASE_URL)
 */
import { chromium, type Page } from '@playwright/test'
import config from '@payload-config'
import { getPayload } from 'payload'

const BASE = process.env.BASE_URL ?? 'http://localhost:3000'
const payload = await getPayload({ config })
const context = { sinRevalidar: true }
const tag = Date.now().toString(36)
const mail = `smoke-${tag}@example.com`

const resultados: boolean[] = []
const check = (nombre: string, ok: boolean, extra = '') => {
  resultados.push(ok)
  console.log(`${ok ? '✓' : '✗'} ${nombre}${extra ? ` — ${extra}` : ''}`)
}
const crear = (title: string, data: Record<string, unknown>) =>
  payload.create({
    collection: 'products',
    context,
    data: { title, slug: `smoke-${title}-${tag}`, _status: 'published', priceInARSEnabled: true, ...data } as never,
  })
const post = (ruta: string, body: unknown) =>
  fetch(BASE + ruta, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })

const servicio = await crear('servicio', { tipo: 'servicio', priceInARS: 1000000 })
const fisico = await crear('fisico', { tipo: 'fisico', priceInARS: 250050, inventory: 3 })
const muestra = await crear('muestra', { tipo: 'servicio', priceInARS: 100, muestra: true })
const borrador = await crear('borrador', { tipo: 'servicio', priceInARS: 100, _status: 'draft' })

const agregar = async (page: Page, slug: string | null | undefined) => {
  await page.goto(`${BASE}/tienda/${slug}`, { waitUntil: 'networkidle' })
  await page.click('text=Agregar al carrito')
  await page.waitForSelector('dialog[open] .linea')
}

/** Compra directo por la API, como lo haría alguien que se saltea la página. */
async function intentar(product: number, quantity = 1, extra: Record<string, unknown> = {}) {
  const r = await (await post('/api/carts', { items: [{ product, quantity }], currency: 'ARS' })).json()
  const cart = r.doc
  if (!cart) return { status: 0, cart: null }
  const res = await post('/api/payments/acordar/initiate', {
    cartID: cart.id,
    secret: cart.secret,
    customerEmail: mail,
    comprador: { nombre: 'Smoke', telefono: '1' },
    ...extra,
  })
  return { status: res.status, cart, body: await res.json() }
}

const browser = await chromium.launch()
try {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } })
  const errores: string[] = []
  page.on('pageerror', (e) => errores.push(e.message))

  for (const [ruta, texto] of [['/', 'Suplementos'], ['/links', 'Mi sitio web'], ['/sitio', 'Sobre mí'], ['/tienda', 'Planes online']] as const) {
    const res = await page.goto(BASE + ruta, { waitUntil: 'networkidle' })
    check(`abre ${ruta}`, res?.status() === 200 && (await page.textContent('body'))!.includes(texto))
  }
  check('el borrador no se ve', (await page.goto(`${BASE}/tienda/${borrador.slug}`))?.status() === 404)
  await page.goto(`${BASE}/tienda/${muestra.slug}`, { waitUntil: 'networkidle' })
  check('la muestra no tiene botón de compra', (await page.locator('text=Agregar al carrito').count()) === 0)

  // Una compra con un servicio y dos unidades de algo con envío
  await agregar(page, servicio.slug)
  await agregar(page, fisico.slug)
  await page.click(`dialog[open] button[aria-label="Uno más de ${fisico.title}"]`)
  await page.waitForFunction(() => document.querySelector('dialog[open] .total')?.textContent?.includes('15.001'))
  check('el carrito suma bien', true, (await page.textContent('dialog[open] .total'))!.replace('Total', ''))
  await page.click('text=Hacer el pedido')
  await page.waitForURL('**/pedido')
  await page.waitForSelector('input[name=calle]')
  for (const [k, v] of Object.entries({ nombre: 'Smoke Prueba', telefono: '1155555555', email: mail, calle: 'Falsa 123', cp: '1000', ciudad: 'CABA', notas: 'Prueba' })) {
    await page.fill(`[name=${k}]`, v)
  }
  await page.selectOption('select[name=provincia]', 'CABA')
  await page.click('text=Enviar el pedido')
  await page.waitForURL('**/pedido/listo?n=*', { timeout: 30000 })
  const numero = Number(new URL(page.url()).searchParams.get('n'))
  const pedido = await payload.findByID({ collection: 'orders', id: numero, depth: 0 })
  check('el pedido llega al panel', pedido.nombre === 'Smoke Prueba' && pedido.status === 'processing' && pedido.pago === 'a_coordinar', `#${numero}`)
  check('con el total, los productos y la dirección', pedido.amount === 1500100 && pedido.items?.length === 2 && pedido.shippingAddress?.addressLine1 === 'Falsa 123')
  check('descuenta el stock', (await payload.findByID({ collection: 'products', id: fisico.id })).inventory === 1)
  await page.goto(`${BASE}/tienda`, { waitUntil: 'networkidle' })
  check('el carrito queda vacío', (await page.locator('.carrito__cantidad').count()) === 0)
  check('sin errores en la página', errores.length === 0, errores[0])

  // Lo que no se puede
  check('no se compra una muestra por la API', (await intentar(muestra.id)).status !== 200)
  check('no se compra un borrador por la API', (await intentar(borrador.id)).status !== 200)
  check('no se compra más que el stock', (await intentar(fisico.id, 2)).status !== 200)
  const legitima = await intentar(servicio.id, 1, { total: 1, amount: 1, cart: { subtotal: 1 } })
  const t = legitima.body?.transactionID
    ? await payload.findByID({ collection: 'transactions', id: legitima.body.transactionID, depth: 0 })
    : null
  check('el precio lo pone la base, no el navegador', t?.amount === 1000000)
  const ajeno = await post('/api/payments/acordar/confirm-order', {
    cartID: legitima.cart?.id, secret: legitima.cart?.secret, customerEmail: 'otro@example.com', transactionID: t?.id,
  })
  check('no se confirma con otro mail', ajeno.status !== 200)
  const cerradas = await Promise.all([
    post('/api/users/first-register', { email: `x${mail}`, password: 'x'.repeat(12) }),
    post('/api/users', { email: `y${mail}`, password: 'x'.repeat(12), roles: ['admin'] }),
    post('/api/products', { title: 'x' }),
    post('/api/orders', { amount: 1 }),
    fetch(`${BASE}/api/transactions`),
    fetch(`${BASE}/api/users`),
  ])
  check('lo del panel está cerrado', cerradas.every((r) => [401, 403, 404].includes(r.status)), cerradas.map((r) => r.status).join(','))
  const pedidos = await (await fetch(`${BASE}/api/orders`)).json()
  const carritos = await (await fetch(`${BASE}/api/carts`)).json()
  check('los pedidos y carritos ajenos no se ven', !pedidos.docs?.length && !carritos.docs?.length)
} catch (err) {
  check('error inesperado', false, String(err).slice(0, 300))
} finally {
  await browser.close()
  const porMail = { customerEmail: { equals: mail } }
  await payload.delete({ collection: 'orders', where: porMail, context })
  await payload.delete({ collection: 'transactions', where: porMail, context })
  const ids = [servicio.id, fisico.id, muestra.id, borrador.id]
  await payload.delete({ collection: 'carts', where: { 'items.product': { in: ids } }, context })
  await payload.delete({ collection: 'products', where: { id: { in: ids } }, context })
}

const bien = resultados.filter(Boolean).length
console.log(`\n${bien}/${resultados.length} bien`)
process.exit(bien === resultados.length ? 0 : 1)
