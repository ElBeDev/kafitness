'use client'

import React from 'react'

import { Flecha } from './Iconos'

/** El formulario de contacto: arma el mensaje y abre WhatsApp con todo escrito. */
export function Escribile({ numero, mensaje, boton }: { numero: string; mensaje: string; boton: string }) {
  function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const dato = (k: string) => String(f.get(k) ?? '').trim()
    const texto = [mensaje, dato('nombre') && `Soy ${dato('nombre')}.`, dato('text')].filter(Boolean).join(' ')
    window.open(`https://wa.me/${numero}?text=${encodeURIComponent(texto)}`, '_blank', 'noopener')
  }
  return (
    <form className="escribile" action={`https://wa.me/${numero}`} target="_blank" onSubmit={enviar}>
      <label>
        Tu nombre
        <input name="nombre" maxLength={80} autoComplete="given-name" />
      </label>
      <label>
        ¿Qué querés lograr?
        <textarea name="text" rows={3} maxLength={500} />
      </label>
      <button type="submit" className="btn-cta btn-cta--grande">
        {boton}
        <Flecha />
      </button>
    </form>
  )
}
