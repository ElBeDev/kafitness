import type { Field, GlobalConfig } from 'payload'

import { adminOnly } from '@/access/adminOnly'
import { conVistaPrevia } from './borrador'
import { letra } from './letra'

const DESTACAR = 'Lo que pongas entre *asteriscos* sale destacado en color.'

const texto = (name: string, label: string, defaultValue: string, description?: string): Field => ({
  name,
  type: 'text',
  label,
  defaultValue,
  required: true,
  ...(description ? { admin: { description } } : {}),
})
const parrafo = (name: string, label: string, defaultValue: string, description?: string): Field => ({
  name,
  type: 'textarea',
  label,
  defaultValue,
  required: true,
  ...(description ? { admin: { description } } : {}),
})

const { livePreview, ...borrador } = conVistaPrevia('/sitio')

/**
 * «Mi sitio web» (/sitio), a donde lleva el botón de la página de inicio.
 * La portada del sitio de Karin, sección por sección. Los valores por omisión
 * son los textos del sitio original (docs/plan-web-y-app.md, fase 2): con la
 * base vacía se ve igual que el que reemplaza.
 */
export const Portada: GlobalConfig = {
  slug: 'portada',
  label: 'Portada',
  access: { read: () => true, update: adminOnly },
  admin: { group: 'Sitio', description:
      'Los textos y la foto de «Mi sitio web» (/sitio). Debajo de cada texto hay un desplegable «Letra» para cambiarle la tipografía, el tamaño, el grosor y el color sólo a ese texto.', livePreview },
  ...borrador,
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          name: 'inicio',
          label: 'Inicio',
          fields: [
            texto('antetitulo', 'Antetítulo', 'Coach Fitness · Personal Trainer'),
            letra('letraAntetitulo', 'Letra del antetítulo'),
            {
              type: 'row',
              fields: [
                texto('titulo1', 'Título, línea 1', 'El cambio'),
                texto('titulo2', 'Título, línea 2', 'que buscás'),
                texto('titulo3', 'Título, línea 3', 'es posible'),
              ],
            },
            letra('letraTitulo', 'Letra del título'),
            parrafo(
              'bajada',
              'Bajada',
              'Entrenamiento, nutrición y mentalidad en un mismo lugar. Hábitos que se sostienen, resultados que duran.',
            ),
            letra('letraBajada', 'Letra de la bajada'),
            texto('etiqueta', 'Etiqueta sobre la foto', 'Buenos Aires · Online y presencial'),
            {
              name: 'foto',
              type: 'upload',
              relationTo: 'media',
              label: 'Foto',
              admin: {
                description:
                  'Elegí una de la biblioteca o subí otra. Para que no se corte lo importante, abrí la foto, tocá «Editar imagen» y marcá el punto de foco.',
              },
            },
            texto('boton', 'Botón principal', 'Empezá hoy'),
            letra('letraCinta', 'Letra de la cinta gigante (repite el texto del botón)'),
            texto('botonMensaje', 'Mensaje de WhatsApp del botón', 'Hola Karin! Quiero empezar a entrenar con vos.'),
          ],
        },
        {
          name: 'sobreMi',
          label: 'Sobre mí',
          fields: [
            parrafo(
              'frase',
              'Frase grande',
              'Hace más de 6 años acompaño a personas de todas las edades a transformar sus hábitos, su salud y su bienestar.',
            ),
            letra('letraFrase', 'Letra de la frase grande'),
            parrafo(
              'texto',
              'Texto',
              'Soy Karin Schröder, Coach Fitness y Personal Trainer. Mi enfoque combina entrenamiento, nutrición y mentalidad, porque una verdadera transformación necesita equilibrio entre los tres.\n\nMi objetivo es ayudarte a sentirte y verte mejor, ganar energía y construir hábitos que puedas sostener. Quiero demostrarte que el cambio que buscás es posible.',
              'Una línea en blanco separa los párrafos.',
            ),
            letra('letraEntrada', 'Letra del primer párrafo'),
            letra('letraTexto', 'Letra del resto del texto'),
            {
              name: 'datos',
              type: 'array',
              label: 'Datos',
              labels: { singular: 'Dato', plural: 'Datos' },
              maxRows: 3,
              defaultValue: [
                { numero: '6+', detalle: 'Años de experiencia' },
                { numero: '3', detalle: 'Pilares de trabajo' },
                { numero: 'Todas', detalle: 'Las edades y niveles' },
              ],
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'numero', type: 'text', label: 'Dato', required: true },
                    { name: 'detalle', type: 'text', label: 'Detalle', required: true },
                  ],
                },
              ],
            },
          ],
        },
        {
          name: 'metodo',
          label: 'Método',
          fields: [
            texto('titulo', 'Título', 'Tres pilares, una transformación real.'),
            letra('letraTitulo', 'Letra del título'),
            {
              name: 'pilares',
              type: 'array',
              label: 'Pilares',
              labels: { singular: 'Pilar', plural: 'Pilares' },
              defaultValue: [
                {
                  titulo: 'Entrenamiento',
                  texto:
                    'Planes personalizados según tu nivel, tus objetivos y tus tiempos. En el gym o en casa, para todas las edades. Resultados reales de forma saludable y sostenible.',
                },
                {
                  titulo: 'Nutrición',
                  texto:
                    'Alimentación y suplementación que acompañan tu esfuerzo. Sin dietas imposibles ni gastar de más: solo lo que tu cuerpo y tus objetivos necesitan.',
                },
                {
                  titulo: 'Mentalidad',
                  texto:
                    'El cambio empieza en la cabeza. Trabajamos la constancia y los hábitos para que los resultados no sean un momento, sino tu nueva forma de vivir.',
                },
              ],
              fields: [
                { name: 'titulo', type: 'text', label: 'Título', required: true },
                { name: 'texto', type: 'textarea', label: 'Texto', required: true },
              ],
            },
            letra('letraPilares', 'Letra de los títulos de los pilares'),
            letra('letraTexto', 'Letra de los textos de los pilares'),
            texto(
              'frase',
              'Frase entre secciones',
              'Tu mejor versión no llega de golpe. Se *construye*, hábito a hábito.',
              DESTACAR,
            ),
            letra('letraFrase', 'Letra de la frase'),
          ],
        },
        {
          name: 'servicios',
          label: 'Servicios',
          fields: [
            texto('titulo', 'Título', 'En qué te puedo acompañar'),
            {
              name: 'principal',
              type: 'group',
              label: 'Servicio principal',
              fields: [
                texto('titulo', 'Título', 'Planes de Entrenamiento'),
                parrafo(
                  'texto',
                  'Texto',
                  'Bajar de peso, ganar masa muscular, tonificar o simplemente sentirte mejor. Un plan 100% personalizado que se adapta a tu nivel, tus objetivos y tus tiempos. Para el gym o para casa, pensado para lograr resultados reales de forma saludable y sostenible.',
                ),
                texto('boton', 'Botón', 'Quiero mi plan'),
                texto('mensaje', 'Mensaje de WhatsApp', 'Hola Karin! Me interesa un plan de entrenamiento.'),
              ],
            },
            {
              name: 'secundario',
              type: 'group',
              label: 'Segundo servicio',
              fields: [
                texto('titulo', 'Título', 'Asesoría en Suplementos'),
                parrafo(
                  'texto',
                  'Texto',
                  'Te asesoro de forma personalizada para que elijas solo lo que realmente necesitás según tus objetivos, con marcas de confianza y sin gastar de más.',
                ),
                texto('boton', 'Botón', 'Consultar'),
                texto('mensaje', 'Mensaje de WhatsApp', 'Hola Karin! Quiero asesoría en suplementos.'),
              ],
            },
            letra('letraTitulo', 'Letra de los nombres de los servicios'),
            letra('letraTexto', 'Letra de los textos de los servicios'),
          ],
        },
        {
          name: 'testimonios',
          label: 'Testimonios',
          fields: [
            // Ya no se muestra: sin testimonios, la sección entera no aparece.
            {
              name: 'sinTestimonios',
              type: 'text',
              defaultValue: 'Historias de clientas y clientes, próximamente.',
              required: true,
              admin: { hidden: true },
            },
            {
              name: 'lista',
              type: 'array',
              label: 'Testimonios',
              labels: { singular: 'Testimonio', plural: 'Testimonios' },
              admin: { description: 'Sólo testimonios reales y con permiso de la persona. La sección aparece cuando cargás el primero.' },
              fields: [
                { name: 'texto', type: 'textarea', label: 'Qué dijo', required: true },
                { name: 'nombre', type: 'text', label: 'Nombre', required: true },
              ],
            },
            letra('letraTitulo', 'Letra del título'),
            letra('letraCitas', 'Letra de lo que dijeron'),
          ],
        },
        {
          name: 'cierre',
          label: 'Cierre',
          fields: [
            {
              type: 'row',
              fields: [
                texto('titulo1', 'Título, línea 1', 'Tu mejor versión'),
                texto('titulo2', 'Título, línea 2', 'empieza hoy.'),
              ],
            },
            letra('letraTitulo', 'Letra del título'),
            parrafo(
              'texto',
              'Texto',
              'Escribime por WhatsApp y armamos juntos el plan que mejor se adapte a vos. Sin apuro y a tu ritmo. El primer paso lo damos hoy.',
            ),
            letra('letraTexto', 'Letra del texto'),
            texto('boton', 'Botón', 'Escribir a Karin'),
            texto('mensaje', 'Mensaje de WhatsApp', 'Hola Karin! Quiero empezar.'),
          ],
        },
      ],
    },
  ],
}
