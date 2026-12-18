# Plan: las instrucciones de los ejercicios, en español

**Estado: terminado el 17 de diciembre de 2026.** Los 1500 ejercicios ya muestran
sus pasos en español en la app publicada.

**El pedido:** traducir al español el «cómo se hace» de los 1500 ejercicios del
catálogo, que hoy se ve en inglés.

## 1. Qué hay

- 1500 ejercicios, todos con sus pasos en inglés (`exercises.instructions`), casi
  todos de 6 pasos: 8999 pasos en total.
- Los pasos se repiten entre ejercicios: son **2006 frases distintas**.
- `exercises.instructions_es` está vacío en los 1500. Cuando tiene algo, la app
  muestra eso en vez del inglés, sin tocar código.

## 2. Decisiones

| # | Decisión |
|---|---|
| T1 | **Se traduce cada frase distinta una sola vez** y con eso se arma cada ejercicio. Así la misma indicación dice lo mismo en todos. |
| T2 | **Español rioplatense, de vos** («Apoyá», «Mantené», «Bajá»), como el resto de la app, y con las palabras de un gimnasio de Argentina: mancuerna, barra, polea, banda, sentadilla, estocada, flexión de brazos, dominada, plancha, peso muerto, remo. |
| T3 | **La traducción queda en el repo** (`scripts/instrucciones-es.json`) con un comando que la aplica (`npm run instrucciones:es`). Si mañana se recarga el catálogo, no se pierde. |
| T4 | **No se pisa lo corregido a mano**: el comando sólo completa los ejercicios que no tienen pasos en español. Lo que Karin escriba desde el panel manda. |
| T5 | **El inglés no se borra**: queda como original, y el panel lo sigue mostrando de referencia. |

## 3. Pasos

- [x] Sacar las 2006 frases distintas, ordenadas.
- [x] Traducirlas, en 12 tandas, con un solo vocabulario.
- [x] Revisar con chequeos automáticos: ninguna sin traducir, mismos números que
      el original, sin palabras en inglés sueltas, largo razonable, y sin
      adjetivos que le hablen a la persona en femenino o masculino.
- [x] Archivo de traducción y comando en el repo
      (`scripts/instrucciones-es.json`, `npm run instrucciones:es`).
- [x] Aplicado a la base: los 1500 con pasos en español, en el formato del
      catálogo y con la misma cantidad de pasos que el original.
- [x] Comprobado en la app publicada: la prueba de humo tiene un chequeo nuevo
      («catalogue steps are in Spanish») y pasa 40 de 40.
- [x] Documentación al día.

## 4. Cómo quedó

- **Tres números no son iguales al original, a propósito:** «6 inches» quedó en
  «unos 15 centímetros», «two feet» en «unos 60 centímetros» y «3 point stance»
  en «tres apoyos».
- **Algunas frases del original venían rotas** (por ejemplo «palms facing up,
  palm facing down»). Se tradujo lo que tenía sentido para ese ejercicio.
- **Para corregir una frase en todos los ejercicios:** se cambia en
  `scripts/instrucciones-es.json` y se corre
  `npm run instrucciones:es -- --apply --todo`. Ojo: `--todo` también pisa lo
  que se haya escrito a mano desde el panel.
- **Para corregir un solo ejercicio:** desde Panel → Ejercicios, que es lo que
  manda.

## 5. El equipo, también en español

Pedido después, el mismo día. Eran 27 valores («dumbbell», «barbell», «cable»…).

| # | Decisión |
|---|---|
| E1 | **El dato no se toca; se traduce al mostrarlo**, igual que las zonas del cuerpo. En la base sigue «dumbbell» y la app muestra «Mancuernas» (o «Dumbbells» con la app en inglés). Así no se pierde si se recarga el catálogo y sirve para los dos idiomas. Los nombres están en `ejercicios.equipos` del diccionario y la regla en `src/lib/equipos.ts`. |
| E2 | **En el panel se escribe y se elige en español.** Al guardar, «mancuernas» o «barra ez» vuelven al valor del catálogo, para que el filtro los junte. Un equipo que no está en la lista («colchoneta») queda como se escribió. |

- [x] Los 27 nombres en español y en inglés.
- [x] Se ven en el buscador de ejercicios, en la ficha de «cómo se hace» y en el
      panel (tabla, filtro y formulario).
- [x] Probado en el navegador: filtro con los 27 en español, tabla, crear
      escribiendo en español, editar, y el buscador y la ficha de la app.
- [x] La prueba de humo comprueba el filtro del panel (sigue en 40 chequeos).
