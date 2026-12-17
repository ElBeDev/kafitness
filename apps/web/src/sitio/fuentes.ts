import { Anton, Instrument_Sans, Roboto_Serif } from 'next/font/google'

// Las letras de la web (docs/marca.md): Anton para los titulares, Roboto Serif
// ancha y fina para los acentos e Instrument Sans para leer.
const titulares = Anton({ variable: '--font-titulares', subsets: ['latin'], weight: '400' })
const acentos = Roboto_Serif({ variable: '--font-acentos', subsets: ['latin'], axes: ['wdth'] })
const texto = Instrument_Sans({ variable: '--font-texto', subsets: ['latin'] })

export const fuentes = `${titulares.variable} ${acentos.variable} ${texto.variable}`
