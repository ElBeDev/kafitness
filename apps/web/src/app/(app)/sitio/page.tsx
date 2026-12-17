import type { Metadata } from 'next'
import Image from 'next/image'
import React from 'react'

import { focoDe, srcDe } from '@/lib/imagen'
import { Escribile } from '@/sitio/Escribile'
import { Flecha, FlechaLarga, Icono } from '@/sitio/Iconos'
import { Testimonios } from '@/sitio/Testimonios'
import { Letras, Parrafo, Titular } from '@/sitio/Titular'
import { getAjustes, getDiseno, getPortada, linkWhatsapp } from '@/sitio/datos'
import { con, letraDeTexto, letraDeTitulo } from '@/sitio/letra'

const Etiqueta = ({ children }: { children: React.ReactNode }) => <p className="etiqueta reveal">{children}</p>

/** «Mi sitio web». Los textos y la foto salen del panel (src/globals/Portada.ts). */
export const metadata: Metadata = { alternates: { canonical: '/sitio' } }

export default async function Sitio() {
  const [p, ajustes, diseno] = await Promise.all([getPortada(), getAjustes(), getDiseno()])
  // La letra que se le eligió a cada texto en el panel (src/globals/letra.ts).
  const titulo = (l: Parameters<typeof letraDeTitulo>[0]) => letraDeTitulo(l, diseno).style
  const wa = (mensaje: string) => linkWhatsapp(ajustes.whatsapp, mensaje)
  const { inicio, sobreMi, metodo, servicios, testimonios, cierre } = p
  const foto = srcDe(inicio.foto) ?? '/karin.jpg'
  const [entrada = '', ...resto] = sobreMi.texto.split(/\n\s*\n/)
  const cinta = inicio.boton.replace(/^¡|[\s.!]+$/g, '')

  return (
    <>
      <header className="hero" id="top">
        <div className="hero__media">
          <Image
            src={foto}
            alt="Karin Schröder, Coach Fitness y Personal Trainer"
            fill
            priority
            sizes="(max-width: 899px) 100vw, 54vw"
            style={focoDe(inicio.foto)}
          />
        </div>
        <div className="hero__cuerpo">
          <Titular
            como="h1"
            className="hero__title"
            lineas={[inicio.titulo1, inicio.titulo2, inicio.titulo3]}
            style={titulo(inicio.letraTitulo)}
          />
          <div className="hero__intro">
            <div className="reveal">
              <p {...con('hero__antetitulo', letraDeTexto(inicio.letraAntetitulo, true))}>{inicio.antetitulo}</p>
              <p {...con('hero__sub', letraDeTexto(inicio.letraBajada))}>{inicio.bajada}</p>
            </div>
            <a className="btn-cta btn-cta--grande reveal" href={wa(inicio.botonMensaje)} target="_blank" rel="noopener">
              {inicio.boton}
              <Flecha />
            </a>
          </div>
          <div className="ficha reveal">
            <Image src="/karin-avatar.jpg" alt="" width={60} height={60} />
            <p>
              Karin Schröder
              <span>{inicio.etiqueta}</span>
            </p>
            <div>
              <a className="redondo" href={wa(inicio.botonMensaje)} target="_blank" rel="noopener" aria-label="WhatsApp">
                <Icono nombre="whatsapp" />
              </a>
              <a className="redondo" href={`mailto:${ajustes.mail}`} aria-label="Mail">
                <Icono nombre="mail" />
              </a>
            </div>
          </div>
        </div>
      </header>

      <section className="section" id="sobre">
        <div className="wrap fila">
          <Etiqueta>Sobre mí</Etiqueta>
          <Titular lineas={sobreMi.frase} className="titular--largo" style={titulo(sobreMi.letraFrase)} />
        </div>
        <div className="wrap about">
          {Boolean(sobreMi.datos?.length) && (
            <dl className="datos reveal">
              {sobreMi.datos?.map((d) => (
                <div key={d.id ?? d.detalle}>
                  <dt>{d.detalle}</dt>
                  <dd>{d.numero}</dd>
                </div>
              ))}
            </dl>
          )}
          <div className="about__lado">
            <Parrafo className="entrada" texto={entrada} style={letraDeTexto(sobreMi.letraEntrada, true).style} />
            <div {...con('about__texto', letraDeTexto(sobreMi.letraTexto))}>
              {resto.map((parrafo, i) => <Parrafo key={i} texto={parrafo} />)}
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="servicios">
        <div className="wrap fila">
          <div className="fila__lado">
            <Etiqueta>Servicios</Etiqueta>
            <h2 className="reveal">{servicios.titulo}</h2>
          </div>
          <div className="servicios">
            {[servicios.principal, servicios.secundario].map((s, i) => (
              <details className="servicio" key={i} name="servicios" open={i === 0}>
                <summary>
                  <h3 style={titulo(servicios.letraTitulo)}><Letras texto={s.titulo} /></h3>
                  <FlechaLarga />
                </summary>
                <div className="servicio__cuerpo">
                  <p {...con('', letraDeTexto(servicios.letraTexto))}>{s.texto}</p>
                  <a className="btn-cta" href={wa(s.mensaje)} target="_blank" rel="noopener">
                    {s.boton}
                    <Flecha />
                  </a>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="metodo">
        <div className="wrap fila">
          <Etiqueta>Método</Etiqueta>
          <Titular lineas={metodo.titulo} style={titulo(metodo.letraTitulo)} />
        </div>
        <div className="wrap pilares">
          {metodo.pilares?.map((pilar, i) => (
            <article className="pilar" key={pilar.id ?? pilar.titulo}>
              <span className="pilar__n reveal">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="reveal" style={letraDeTexto(metodo.letraPilares, true).style}>{pilar.titulo}</h3>
              <Parrafo texto={pilar.texto} {...con('', letraDeTexto(metodo.letraTexto))} />
            </article>
          ))}
        </div>
        <div className="wrap"><Parrafo alBajar texto={metodo.frase} style={titulo(metodo.letraFrase)} /></div>
      </section>

      {Boolean(testimonios.lista?.length) && (
        <section className="section" id="testimonios">
          <div className="wrap fila">
            <Etiqueta>Testimonios</Etiqueta>
            <Titular lineas="Esto dicen quienes entrenan conmigo" style={titulo(testimonios.letraTitulo)} />
          </div>
          <div className="wrap"><Testimonios lista={testimonios.lista!} letra={letraDeTexto(testimonios.letraCitas, true).style} /></div>
        </section>
      )}

      <div className="cinta" aria-hidden style={titulo(inicio.letraCinta)}>
        <div>
          {Array.from({ length: 6 }, (_, i) => <span key={i}>{cinta}<i>!</i></span>)}
        </div>
      </div>

      <section className="cierre" id="contacto">
        <div className="fila">
          <Etiqueta>Contacto</Etiqueta>
          <Titular lineas={[cierre.titulo1, cierre.titulo2]} style={titulo(cierre.letraTitulo)} />
        </div>
        <div className="cierre__pie">
          <Parrafo className="entrada" texto={cierre.texto} style={letraDeTexto(cierre.letraTexto, true).style} />
          <Escribile numero={ajustes.whatsapp} mensaje={cierre.mensaje} boton={cierre.boton} />
        </div>
      </section>
    </>
  )
}
