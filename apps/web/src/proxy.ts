import { NextResponse } from 'next/server'

/**
 * Payload deja que el primero que llega se haga una cuenta mientras no haya
 * ninguna. En un sitio público eso es regalar el panel: acá queda cerrado
 * siempre, y la primera cuenta se crea con `npm run admin:alta`.
 */
export function proxy() {
  return NextResponse.json({ errors: [{ message: 'La primera cuenta se crea con npm run admin:alta.' }] }, { status: 404 })
}

export const config = { matcher: ['/api/users/first-register', '/api/users/first-register/'] }
