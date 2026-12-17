import * as migration_20261216_192702_inicial from './20261216_192702_inicial';
import * as migration_20261216_193811_fotos from './20261216_193811_fotos';
import * as migration_20261216_194548_usuario from './20261216_194548_usuario';
import * as migration_20261217_003357_sitio_aparte from './20261217_003357_sitio_aparte';
import * as migration_20261217_230106_panel_diseno from './20261217_230106_panel_diseno';
import * as migration_20261217_232436_letra_por_texto from './20261217_232436_letra_por_texto';

export const migrations = [
  {
    up: migration_20261216_192702_inicial.up,
    down: migration_20261216_192702_inicial.down,
    name: '20261216_192702_inicial',
  },
  {
    up: migration_20261216_193811_fotos.up,
    down: migration_20261216_193811_fotos.down,
    name: '20261216_193811_fotos',
  },
  {
    up: migration_20261216_194548_usuario.up,
    down: migration_20261216_194548_usuario.down,
    name: '20261216_194548_usuario',
  },
  {
    up: migration_20261217_003357_sitio_aparte.up,
    down: migration_20261217_003357_sitio_aparte.down,
    name: '20261217_003357_sitio_aparte',
  },
  {
    up: migration_20261217_230106_panel_diseno.up,
    down: migration_20261217_230106_panel_diseno.down,
    name: '20261217_230106_panel_diseno',
  },
  {
    up: migration_20261217_232436_letra_por_texto.up,
    down: migration_20261217_232436_letra_por_texto.down,
    name: '20261217_232436_letra_por_texto'
  },
];
