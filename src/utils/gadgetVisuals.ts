import {GadgetVisualStyle} from '../types';

export const gadgetCategories = [
  {
    label: 'Laptop',
    value: 'Laptop',
    icon: '💻',
  },
  {
    label: 'Phone',
    value: 'Phone',
    icon: '📱',
  },
  {
    label: 'Tablet',
    value: 'Tablet',
    icon: '📲',
  },
  {
    label: 'Watch',
    value: 'Watch',
    icon: '⌚',
  },
  {
    label: 'Audio',
    value: 'Audio',
    icon: '🎧',
  },
  {
    label: 'Camera',
    value: 'Camera',
    icon: '📷',
  },
  {
    label: 'Other',
    value: 'Other',
    icon: '🔌',
  },
];

const visualPalette = [
  {
    accent: '#18A8E8',
    background: '#E5F6FE',
    text: '#005B89',
  },
  {
    accent: '#7B61FF',
    background: '#F0EDFF',
    text: '#4B32A8',
  },
  {
    accent: '#F39C12',
    background: '#FFF4E0',
    text: '#A35E00',
  },
  {
    accent: '#138A57',
    background: '#E6F6EF',
    text: '#0B6B43',
  },
  {
    accent: '#C0392B',
    background: '#FDEDEC',
    text: '#922B21',
  },
  {
    accent: '#00897B',
    background: '#E0F2F1',
    text: '#00695C',
  },
];

function getStableIndex(value: string, total: number): number {
  const hash = value.split('').reduce((accumulator, character) => {
    return accumulator + character.charCodeAt(0);
  }, 0);

  return hash % total;
}

export function getGadgetIcon(category: string): string {
  const normalizedCategory = category.trim().toLowerCase();

  const categoryFound = gadgetCategories.find(item => {
    return item.value.toLowerCase() === normalizedCategory;
  });

  return categoryFound?.icon ?? '🔌';
}

export function getGadgetVisualStyle(category: string): GadgetVisualStyle {
  const index = getStableIndex(category, visualPalette.length);
  const palette = visualPalette[index];

  return {
    icon: getGadgetIcon(category),
    accent: palette.accent,
    background: palette.background,
    text: palette.text,
  };
}