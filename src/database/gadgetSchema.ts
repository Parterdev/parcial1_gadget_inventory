import Realm from 'realm';

export class GadgetRealm extends Realm.Object<GadgetRealm> {
  id!: string;
  name!: string;
  brand!: string;
  category!: string;
  price!: number;
  purchaseYear!: number;
  createdAt!: Date;
  updatedAt!: Date;

  static schema: Realm.ObjectSchema = {
    name: 'Gadget',
    primaryKey: 'id',
    properties: {
      id: 'string',
      name: 'string',
      brand: 'string',
      category: 'string',
      price: 'double',
      purchaseYear: 'int',
      createdAt: 'date',
      updatedAt: 'date',
    },
  };
}