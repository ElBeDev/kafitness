import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { es } from '@payloadcms/translations/languages/es'
import path from 'path'
import { buildConfig } from 'payload'
import sharp from 'sharp'
import { fileURLToPath } from 'url'

import { Categories } from '@/collections/Categories'
import { Media } from '@/collections/Media'
import { Pages } from '@/collections/Pages'
import { Users } from '@/collections/Users'
import { Ajustes } from '@/globals/Ajustes'
import { Diseno } from '@/globals/Diseno'
import { Links } from '@/globals/Links'
import { Portada } from '@/globals/Portada'
import { plugins } from './plugins'
import { getServerSideURL } from './utilities/getURL'

const dirname = path.dirname(fileURLToPath(import.meta.url))

export default buildConfig({
  serverURL: getServerSideURL(),
  admin: {
    user: Users.slug,
    importMap: { baseDir: path.resolve(dirname) },
    meta: { titleSuffix: ' · Karin Schröder', icons: [{ rel: 'icon', type: 'image/svg+xml', url: '/favicon.svg' }] },
    dateFormat: "d 'de' MMMM yyyy, HH:mm",
    theme: 'light',
    // Los tamaños de la vista previa, al lado de cada formulario.
    livePreview: {
      breakpoints: [
        { name: 'celular', label: 'Celular', width: 390, height: 844 },
        { name: 'tablet', label: 'Tablet', width: 820, height: 1180 },
        { name: 'compu', label: 'Computadora', width: 1440, height: 900 },
      ],
    },
    components: {
      graphics: { Logo: '@/panel/Marca#Logo', Icon: '@/panel/Marca#Icono' },
      beforeDashboard: ['@/panel/Inicio#Inicio'],
    },
  },
  i18n: { supportedLanguages: { es }, fallbackLanguage: 'es' },
  // El orden es el del menú: primero la tienda, al final el equipo.
  collections: [Categories, Pages, Media, Users],
  globals: [Links, Portada, Diseno, Ajustes],
  db: postgresAdapter({
    pool: { connectionString: process.env.DATABASE_URL || '' },
    migrationDir: path.resolve(dirname, 'migrations'),
    // Los cambios de esquema van siempre por migraciones, también en local.
    push: false,
  }),
  editor: lexicalEditor(),
  graphQL: { disable: true },
  plugins,
  secret: process.env.PAYLOAD_SECRET || '',
  sharp,
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
})
