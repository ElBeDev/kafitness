/**
 * Crea una cuenta que administra el sitio. Pregunta el mail y la contraseña en
 * la terminal (no se ve mientras se escribe ni queda en el historial):
 *
 *   npm run admin:alta
 *
 * Es la única forma de crear la primera cuenta (src/proxy.ts). Escribe en la
 * base de DATABASE_URL. Para pruebas acepta ADMIN_EMAIL y ADMIN_PASSWORD.
 */
import { createInterface } from 'node:readline/promises'
import { Writable } from 'node:stream'

import config from '@payload-config'
import { getPayload } from 'payload'

async function preguntar(texto: string, oculto = false): Promise<string> {
  process.stdout.write(texto)
  const salida = new Writable({ write: (c, _e, cb) => (oculto || process.stdout.write(c), cb()) })
  const rl = createInterface({ input: process.stdin, output: salida, terminal: true })
  const r = await rl.question('')
  rl.close()
  if (oculto) process.stdout.write('\n')
  return r.trim()
}

const email = (process.env.ADMIN_EMAIL ?? (await preguntar('Mail: '))).toLowerCase()
const password = process.env.ADMIN_PASSWORD ?? (await preguntar('Contraseña (12 caracteres o más): ', true))
if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error('Ese mail no es válido.')
if (password.length < 12) throw new Error('La contraseña tiene que tener al menos 12 caracteres.')
if (!process.env.ADMIN_PASSWORD && password !== (await preguntar('Repetila: ', true))) throw new Error('No coinciden.')

const payload = await getPayload({ config })
const { docs } = await payload.find({ collection: 'users', where: { email: { equals: email } }, limit: 1 })
if (docs[0]) {
  await payload.update({ collection: 'users', id: docs[0].id, data: { password, roles: ['admin'] } })
  console.log(`Listo: ${email} ya existía. Se le cambió la contraseña y administra el sitio.`)
} else {
  const name = process.env.ADMIN_NAME ?? (process.env.ADMIN_EMAIL ? 'Prueba' : await preguntar('Nombre: '))
  await payload.create({ collection: 'users', data: { email, password, name, roles: ['admin'] } })
  console.log(`Listo: ${email} ya puede entrar en /admin.`)
}
process.exit(0)
