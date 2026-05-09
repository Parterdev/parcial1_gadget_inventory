export interface Gadget {
  id: string;
  name: string;
  brand: string;
  category: string;
  price: number;
  purchaseYear: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface NewGadget {
  name: string;
  brand: string;
  category: string;
  price: string;
  purchaseYear: string;
}

export interface GadgetFormErrors {
  name?: string;
  brand?: string;
  category?: string;
  price?: string;
  purchaseYear?: string;
}

export type GadgetFormMode = 'create' | 'edit';

export interface GadgetFormState {
  values: NewGadget;
  errors: GadgetFormErrors;
  isSubmitting: boolean;
  mode: GadgetFormMode;
}

export interface GadgetCategoryOption {
  label: string;
  value: string;
  icon: string;
}

export interface GadgetVisualStyle {
  icon: string;
  accent: string;
  background: string;
  text: string;
}