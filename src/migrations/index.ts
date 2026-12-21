import * as migration_20261128_225921_initial from './20261128_225921_initial';
import * as migration_20261221_223322 from './20261221_223322';
import * as migration_20261221_225943 from './20261221_225943';
import * as migration_20261221_234458 from './20261221_234458';

export const migrations = [
  {
    up: migration_20261128_225921_initial.up,
    down: migration_20261128_225921_initial.down,
    name: '20261128_225921_initial',
  },
  {
    up: migration_20261221_223322.up,
    down: migration_20261221_223322.down,
    name: '20261221_223322',
  },
  {
    up: migration_20261221_225943.up,
    down: migration_20261221_225943.down,
    name: '20261221_225943',
  },
  {
    up: migration_20261221_234458.up,
    down: migration_20261221_234458.down,
    name: '20261221_234458'
  },
];
