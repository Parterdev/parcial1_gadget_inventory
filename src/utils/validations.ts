import {GadgetFormErrors, NewGadget} from '../types';

const MIN_PURCHASE_YEAR = 2000;
const MAX_PURCHASE_YEAR = 2026;

export function validateGadgetForm(form: NewGadget): GadgetFormErrors {
  const errors: GadgetFormErrors = {};

  const name = form.name.trim();
  const brand = form.brand.trim();
  const category = form.category.trim();
  const price = form.price.trim();
  const purchaseYear = form.purchaseYear.trim();

  if (!name) {
    errors.name = 'El nombre del gadget es obligatorio.';
  }

  if (!brand) {
    errors.brand = 'La marca es obligatoria.';
  }

  if (!category) {
    errors.category = 'La categoría es obligatoria.';
  }

  if (!price) {
    errors.price = 'El precio es obligatorio.';
  } else {
    const numericPrice = Number(price);

    if (Number.isNaN(numericPrice)) {
      errors.price = 'El precio debe ser un número válido.';
    } else if (numericPrice <= 0) {
      errors.price = 'El precio debe ser mayor a 0.';
    }
  }

  if (!purchaseYear) {
    errors.purchaseYear = 'El año de compra es obligatorio.';
  } else if (!/^\d+$/.test(purchaseYear)) {
    errors.purchaseYear = 'El año de compra debe contener solo números.';
  } else {
    const numericYear = Number(purchaseYear);

    if (
      numericYear < MIN_PURCHASE_YEAR ||
      numericYear > MAX_PURCHASE_YEAR
    ) {
      errors.purchaseYear = `El año debe estar entre ${MIN_PURCHASE_YEAR} y ${MAX_PURCHASE_YEAR}.`;
    }
  }

  return errors;
}

export function hasGadgetFormErrors(errors: GadgetFormErrors): boolean {
  return Object.keys(errors).length > 0;
}

export function getFirstGadgetFormError(
  errors: GadgetFormErrors,
): string | undefined {
  return (
    errors.name ??
    errors.brand ??
    errors.category ??
    errors.price ??
    errors.purchaseYear
  );
}

export function sanitizeGadgetForm(form: NewGadget): NewGadget {
  return {
    name: form.name.trim(),
    brand: form.brand.trim(),
    category: form.category.trim(),
    price: form.price.trim(),
    purchaseYear: form.purchaseYear.trim(),
  };
}