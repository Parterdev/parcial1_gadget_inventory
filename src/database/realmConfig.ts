import Realm from 'realm';

import {GadgetRealm} from './gadgetSchema';

export const realmConfig: Realm.Configuration = {
  schema: [GadgetRealm],
  schemaVersion: 1,
};