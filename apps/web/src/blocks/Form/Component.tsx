'use client'

import { RichText } from '@payloadcms/richtext-lexical/react'
import React, { useState } from 'react'

import type { FormBlock as FormBlockProps } from '@/payload-types'

/** Un formulario armado en el panel. Las respuestas quedan en «Respuestas». */
export function FormBlock({ form, enableIntro, introContent }: FormBlockProps) {
  const [estado, setEstado] = useState<'listo' | 'enviando' | 'enviado' | 'error'>('listo')
  if (typeof form !== 'object') return null

  async function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const submissionData = [...new FormData(e.currentTarget)].map(([field, value]) => ({ field, value: String(value) }))
    setEstado('enviando')
    try {
      const res = await fetch('/api/form-submissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ form: (form as { id: number }).id, submissionData }),
      })
      setEstado(res.ok ? 'enviado' : 'error')
    } catch {
      setEstado('error')
    }
  }

  if (estado === 'enviado') {
    return (
      <div className="container">
        {form.confirmationMessage ? <RichText data={form.confirmationMessage} /> : <p>¡Gracias! Ya lo recibimos.</p>}
      </div>
    )
  }

  return (
    <div className="container">
      <form className="pedido__form" style={{ maxWidth: 640 }} onSubmit={enviar}>
        {enableIntro && introContent && <RichText data={introContent} />}
        {form.fields?.map((f) => {
          if (f.blockType === 'message') return f.message ? <RichText key={f.id} data={f.message} /> : null
          if (!('name' in f)) return null
          const comun = { name: f.name, required: Boolean(f.required) }
          if (f.blockType === 'checkbox') {
            return (
              <label key={f.id} style={{ display: 'flex', gap: '0.7rem', alignItems: 'center' }}>
                <input type="checkbox" value="sí" {...comun} /> {f.label}
              </label>
            )
          }
          return (
            <label key={f.id} className="campo">
              {f.label || f.name}
              {f.blockType === 'textarea' ? (
                <textarea maxLength={2000} {...comun} />
              ) : f.blockType === 'select' ? (
                <select defaultValue={f.defaultValue ?? ''} {...comun}>
                  <option value="">Elegí</option>
                  {f.options?.map((o) => (
                    <option key={o.id} value={o.value}>{o.label}</option>
                  ))}
                </select>
              ) : (
                <input type={f.blockType} maxLength={200} {...comun} />
              )}
            </label>
          )
        })}
        {estado === 'error' && <p className="aviso aviso--error" role="alert">No se pudo enviar. Probá de nuevo.</p>}
        <div>
          <button type="submit" className="btn-cta btn-cta--grande" disabled={estado === 'enviando'}>
            {form.submitButtonLabel || 'Enviar'}
          </button>
        </div>
      </form>
    </div>
  )
}
