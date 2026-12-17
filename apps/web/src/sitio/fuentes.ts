import {
  Anton,
  Bebas_Neue,
  Cormorant_Garamond,
  DM_Sans,
  Hanken_Grotesk,
  Instrument_Sans,
  Montserrat,
  Oswald,
  Playfair_Display,
  Roboto_Serif,
} from 'next/font/google'

// Las letras de la web (docs/marca.md). Las tres del diseño original se
// precargan; las demás son las que se pueden elegir en el panel (Diseño) y sólo
// se bajan si están en uso. Los nombres de las variables son los de
// src/sitio/opciones.ts.
const anton = Anton({ variable: '--font-anton', subsets: ['latin'], weight: '400' })
const acentos = Roboto_Serif({ variable: '--font-acentos', subsets: ['latin'], axes: ['wdth'] })
const instrument = Instrument_Sans({ variable: '--font-instrument', subsets: ['latin'] })

const bebas = Bebas_Neue({ variable: '--font-bebas', subsets: ['latin'], weight: '400', preload: false })
const oswald = Oswald({ variable: '--font-oswald', subsets: ['latin'], preload: false })
const montserrat = Montserrat({ variable: '--font-montserrat', subsets: ['latin'], preload: false })
const playfair = Playfair_Display({ variable: '--font-playfair', subsets: ['latin'], preload: false })
const cormorant = Cormorant_Garamond({ variable: '--font-cormorant', subsets: ['latin'], preload: false })
const hanken = Hanken_Grotesk({ variable: '--font-hanken', subsets: ['latin'], preload: false })
const dm = DM_Sans({ variable: '--font-dm', subsets: ['latin'], preload: false })

export const fuentes = [anton, acentos, instrument, bebas, oswald, montserrat, playfair, cormorant, hanken, dm]
  .map((f) => f.variable)
  .join(' ')
