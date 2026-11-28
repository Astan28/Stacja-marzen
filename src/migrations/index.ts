import * as migration_20261128_225921_initial from './20261128_225921_initial';

export const migrations = [
  {
    up: migration_20261128_225921_initial.up,
    down: migration_20261128_225921_initial.down,
    name: '20261128_225921_initial'
  },
];
