import * as migration_20261128_225921_initial from './20261128_225921_initial';
import * as migration_20261221_223322 from './20261221_223322';
import * as migration_20261221_225943 from './20261221_225943';
import * as migration_20261221_234458 from './20261221_234458';
import * as migration_20261223_001619_add_events from './20261223_001619_add_events';
import * as migration_20261223_005012_add_facility_gallery from './20261223_005012_add_facility_gallery';
import * as migration_20261223_010239_add_documents from './20261223_010239_add_documents';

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
    name: '20261221_234458',
  },
  {
    up: migration_20261223_001619_add_events.up,
    down: migration_20261223_001619_add_events.down,
    name: '20261223_001619_add_events',
  },
  {
    up: migration_20261223_005012_add_facility_gallery.up,
    down: migration_20261223_005012_add_facility_gallery.down,
    name: '20261223_005012_add_facility_gallery',
  },
  {
    up: migration_20261223_010239_add_documents.up,
    down: migration_20261223_010239_add_documents.down,
    name: '20261223_010239_add_documents'
  },
];
