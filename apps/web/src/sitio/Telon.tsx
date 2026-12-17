import React from 'react'

import { Partido } from './Titular'

/**
 * La pantalla de entrada: el nombre en gigante, que sube letra por letra, y
 * después el telón entero se levanta. Sólo estilos (telon.css), sin esperar a
 * que cargue nada.
 */
export const Telon = () => (
  <div className="telon" aria-hidden>
    <p className="telon__nombre"><Partido palabras={['Karin', 'Schröder']} /></p>
    <p className="telon__pie">Coach Fitness · Personal Trainer</p>
  </div>
)

/**
 * Va en el <head>. Quien ya viene de otra página del sitio no vuelve a ver el
 * telón: corre antes del primer pintado para que no llegue a asomar.
 */
export const TelonUnaVez = () => (
  <script
    dangerouslySetInnerHTML={{
      __html: `if(document.referrer.indexOf(location.origin)===0)document.documentElement.classList.add('sin-telon')`,
    }}
  />
)
