import * as migration_20260709_212032 from './20260709_212032';

export const migrations = [
  {
    up: migration_20260709_212032.up,
    down: migration_20260709_212032.down,
    name: '20260709_212032'
  },
];
