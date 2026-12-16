import * as migration_20261216_192702_inicial from './20261216_192702_inicial';

export const migrations = [
  {
    up: migration_20261216_192702_inicial.up,
    down: migration_20261216_192702_inicial.down,
    name: '20261216_192702_inicial'
  },
];
