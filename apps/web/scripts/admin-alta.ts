/**
 * Crea una cuenta que administra el sitio. Pregunta el usuario y la contraseña
 * en la terminal (la contraseña no se ve ni queda en el historial):
 *
 *   npm run admin:alta
 *
 * Es la única forma de crear la primera cuenta (src/proxy.ts). Escribe en la
 * base de DATABASE_URL. Si el usuario ya existe, le cambia la contraseña.
 *
 * Si están ADMIN_USUARIO y ADMIN_PASSWORD no pregunta: así la usan
 * `npm run local` y crear-acceso.sh.
 */
import { createInterface } from 'node:readline/promises'
import { Writable } from 'node:stream'

import config from '@payload-config'
import { getPayload } from 'payload'

const MINIMO = 6

async function preguntar(texto: string, oculto = false): Promise<string> {
  process.stdout.write(texto)
  const salida = new Writable({ write: (c, _e, cb) => (oculto || process.stdout.write(c), cb()) })
  const rl = createInterface({ input: process.stdin, output: salida, terminal: true })
  const r = await rl.question('')
  rl.close()
  if (oculto) process.stdout.write('\n')
  return r.trim()
}
function salir(motivo: string): never {
  console.error(motivo)
  process.exit(1)
}

const nombre = process.env.ADMIN_USUARIO ?? (await preguntar('Usuario: '))
const username = nombre.toLowerCase()
if (!/^[a-z0-9._-]{3,40}$/.test(username)) salir('El usuario lleva de 3 a 40 letras, números, puntos o guiones.')
const password = process.env.ADMIN_PASSWORD ?? (await preguntar(`Contraseña (${MINIMO} caracteres o más): `, true))
if (password.length < MINIMO) salir(`La contraseña tiene que tener al menos ${MINIMO} caracteres.`)
if (!process.env.ADMIN_PASSWORD && password !== (await preguntar('Repetila: ', true))) salir('No coinciden.')

const payload = await getPayload({ config })
const { docs } = await payload.find({ collection: 'users', where: { username: { equals: username } }, limit: 1 })
if (docs[0]) {
  await payload.update({ collection: 'users', id: docs[0].id, data: { password, roles: ['admin'] } })
  console.log(`Listo: ${nombre} ya existía. Se le cambió la contraseña.`)
} else {
  await payload.create({ collection: 'users', data: { username, password, name: nombre, roles: ['admin'] } })
  console.log(`Listo: ${nombre} ya puede entrar en /admin.`)
}
process.exit(0)
