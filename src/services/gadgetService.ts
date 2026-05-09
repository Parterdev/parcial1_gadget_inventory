import Realm from 'realm';

import {getRealm} from '../database';
import {Gadget, NewGadget} from '../types';
import {sanitizeGadgetForm} from '../utils';
import {GadgetRealm} from '../database/gadgetSchema';

function mapGadgetRealmToGadget(gadget: GadgetRealm): Gadget {
  return {
    id: gadget.id,
    name: gadget.name,
    brand: gadget.brand,
    category: gadget.category,
    price: gadget.price,
    purchaseYear: gadget.purchaseYear,
    createdAt: gadget.createdAt,
    updatedAt: gadget.updatedAt,
  };
}

export async function createGadget(newGadget: NewGadget): Promise<void> {
  const realm = await getRealm();

  const sanitizedGadget = sanitizeGadgetForm(newGadget);
  const now = new Date();

  realm.write(() => {
    realm.create<GadgetRealm>('Gadget', {
      id: new Realm.BSON.ObjectId().toHexString(),
      name: sanitizedGadget.name,
      brand: sanitizedGadget.brand,
      category: sanitizedGadget.category,
      price: Number(sanitizedGadget.price),
      purchaseYear: Number(sanitizedGadget.purchaseYear),
      createdAt: now,
      updatedAt: now,
    });
  });
}

export async function getGadgets(): Promise<Gadget[]> {
  const realm = await getRealm();

  const gadgets = realm
    .objects<GadgetRealm>('Gadget')
    .sorted('createdAt', true);

  return gadgets.map(mapGadgetRealmToGadget);
}

export async function getGadgetById(
  gadgetId: string,
): Promise<Gadget | undefined> {
  const realm = await getRealm();

  const gadget = realm.objectForPrimaryKey<GadgetRealm>('Gadget', gadgetId);

  if (!gadget) {
    return undefined;
  }

  return mapGadgetRealmToGadget(gadget);
}

export async function updateGadget(
  gadgetId: string,
  updatedGadget: NewGadget,
): Promise<void> {
  const realm = await getRealm();

  const gadget = realm.objectForPrimaryKey<GadgetRealm>('Gadget', gadgetId);

  if (!gadget) {
    throw new Error('No se encontró el gadget para actualizar.');
  }

  const sanitizedGadget = sanitizeGadgetForm(updatedGadget);

  realm.write(() => {
    gadget.name = sanitizedGadget.name;
    gadget.brand = sanitizedGadget.brand;
    gadget.category = sanitizedGadget.category;
    gadget.price = Number(sanitizedGadget.price);
    gadget.purchaseYear = Number(sanitizedGadget.purchaseYear);
    gadget.updatedAt = new Date();
  });
}

export async function deleteGadget(gadgetId: string): Promise<void> {
  const realm = await getRealm();

  const gadget = realm.objectForPrimaryKey<GadgetRealm>('Gadget', gadgetId);

  if (!gadget) {
    throw new Error('No se encontró el gadget para eliminar.');
  }

  realm.write(() => {
    realm.delete(gadget);
  });
}