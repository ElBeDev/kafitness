import Image from 'next/image'
import React from 'react'

import { Flecha, Icono } from '@/sitio/Iconos'
import { Resaltado } from '@/sitio/Resaltado'
import { srcDe } from '@/lib/imagen'
import { getAjustes, getPortada, linkWhatsapp } from '@/sitio/datos'

/** La portada del sitio original, con sus mismas secciones y clases. */
export default async function Portada() {
  const [p, ajustes] = await Promise.all([getPortada(), getAjustes()])
  const wa = (mensaje: string) => linkWhatsapp(ajustes.whatsapp, mensaje)
  const { inicio, sobreMi, metodo, servicios, testimonios, cierre } = p

  return (
    <>
      <header className="hero" id="top">
        <div className="hero__type">
          <span className="eyebrow reveal">{inicio.antetitulo}</span>
          <h1 className="hero__title">
            <span className="reveal" data-delay="1">{inicio.titulo1}</span>
            <span className="reveal" data-delay="2">{inicio.titulo2}</span>
            <span className="hl reveal" data-delay="3">{inicio.titulo3}</span>
          </h1>
          <div className="hero__foot reveal" data-delay="3">
            <p className="hero__sub">{inicio.bajada}</p>
            <div className="hero__actions">
              <a className="btn-cta" href={wa(inicio.botonMensaje)} target="_blank" rel="noopener">
                {inicio.boton}
                <Flecha />
              </a>
              <a className="btn-ghost" href="#metodo">Cómo trabajo</a>
            </div>
          </div>
        </div>
        <figure className="hero__media">
          <Image
            src={srcDe(inicio.foto) ?? '/karin.jpg'}
            alt="Karin Schröder, Coach Fitness y Personal Trainer"
            fill
            priority
            sizes="(max-width: 767px) 100vw, min(46vw, 640px)"
          />
          <span className="hero__tag">{inicio.etiqueta}</span>
        </figure>
      </header>

      <section className="section about" id="sobre">
        <div className="wrap about__grid">
          <div className="about__intro reveal">
            <p className="about__lead"><Resaltado texto={sobreMi.frase} /></p>
          </div>
          <div className="about__body reveal" data-delay="1">
            {sobreMi.texto.split(/\n\s*\n/).map((parrafo, i) => <p key={i}>{parrafo}</p>)}
          </div>
          <div className="about__stats reveal" data-delay="1">
            {sobreMi.datos?.map((d) => (
              <div className="stat" key={d.id ?? d.detalle}>
                <b>{d.numero}</b>
                <span>{d.detalle}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--ink method" id="metodo">
        <div className="wrap">
          <div className="method__head reveal">
            <h2><Resaltado texto={metodo.titulo} como="i" /></h2>
          </div>
          {metodo.pilares?.map((pilar, i) => (
            <article className={`prow reveal${i % 2 ? ' prow--flip' : ''}`} key={pilar.id ?? pilar.titulo}>
              <span className="prow__n">{String(i + 1).padStart(2, '0')}</span>
              <div className="prow__body">
                <h3>{pilar.titulo}</h3>
                <p>{pilar.texto}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section statement">
        <p className="statement__text reveal"><Resaltado texto={metodo.frase} como="span" className="hl2" /></p>
      </section>

      <section className="section section--tint serv" id="servicios">
        <div className="wrap">
          <div className="serv__head reveal"><h2>{servicios.titulo}</h2></div>
          <div className="serv__layout">
            <article className="serv-feature reveal">
              <div className="serv-feature__top">
                <span className="serv__n">01</span>
                <h3>{servicios.principal.titulo}</h3>
              </div>
              <p>{servicios.principal.texto}</p>
              <a className="btn-cta" href={wa(servicios.principal.mensaje)} target="_blank" rel="noopener">
                {servicios.principal.boton}
                <Flecha />
              </a>
            </article>
            <aside className="serv-aside reveal" data-delay="1">
              <span className="serv__n">02</span>
              <h3>{servicios.secundario.titulo}</h3>
              <p>{servicios.secundario.texto}</p>
              <a className="serv-card__link" href={wa(servicios.secundario.mensaje)} target="_blank" rel="noopener">
                {servicios.secundario.boton} →
              </a>
            </aside>
          </div>
        </div>
      </section>

      <section className="section testi" id="testimonios">
        <div className="wrap">
          {testimonios.lista?.length ? (
            <div className="testi__lista">
              {testimonios.lista.map((t) => (
                <figure className="quote reveal" key={t.id ?? t.nombre}>
                  <blockquote>{t.texto}</blockquote>
                  <figcaption><b>{t.nombre.charAt(0)}</b> {t.nombre}</figcaption>
                </figure>
              ))}
            </div>
          ) : (
            <p className="testi__pending reveal"><Resaltado texto={testimonios.sinTestimonios} como="i" /></p>
          )}
        </div>
      </section>

      <section className="section section--ink cta" id="contacto">
        <div className="wrap reveal">
          <h2>{cierre.titulo1}<br /><i>{cierre.titulo2}</i></h2>
          <div className="cta__row">
            <p>{cierre.texto}</p>
            <div className="cta__actions">
              <a className="btn-light" href={wa(cierre.mensaje)} target="_blank" rel="noopener">
                <Icono nombre="whatsapp" fill="currentColor" width={18} height={18} />
                {cierre.boton}
              </a>
              {ajustes.instagram && (
                <a className="btn-outline-light" href={ajustes.instagram} target="_blank" rel="noopener">Ver Instagram</a>
              )}
            </div>
          </div>
          <p className="cta__mail">O por mail: <a href={`mailto:${ajustes.mail}`}>{ajustes.mail}</a></p>
        </div>
      </section>
    </>
  )
}
