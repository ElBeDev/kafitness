import { Bricolage_Grotesque, Hanken_Grotesk } from 'next/font/google'

// Las letras del sitio de Karin (docs/marca.md).
const bricolage = Bricolage_Grotesque({ variable: '--font-bricolage', subsets: ['latin'], axes: ['opsz'] })
const hanken = Hanken_Grotesk({ variable: '--font-hanken', subsets: ['latin'] })

export const fuentes = `${bricolage.variable} ${hanken.variable}`
