export type AppThemeMode = 'light' | 'dark';

export interface AppThemeColors {
  primary: string;
  primaryDark: string;
  primaryLight: string;

  background: string;
  surface: string;
  surfaceMuted: string;

  text: string;
  textMuted: string;
  textLight: string;

  border: string;

  success: string;
  successLight: string;

  danger: string;
  dangerLight: string;

  warning: string;
  warningLight: string;

  inputBackground: string;
  inputFocusedBorder: string;

  fabBackground: string;
  overlay: string;
}

export const lightColors: AppThemeColors = {
  primary: '#005B89',
  primaryDark: '#003D5C',
  primaryLight: '#E5F4FB',

  background: '#F4F7FA',
  surface: '#FFFFFF',
  surfaceMuted: '#EEF3F7',

  text: '#1F2933',
  textMuted: '#6B7280',
  textLight: '#FFFFFF',

  border: '#D9E2EC',

  success: '#138A57',
  successLight: '#E6F6EF',

  danger: '#C0392B',
  dangerLight: '#FDEDEC',

  warning: '#F39C12',
  warningLight: '#FFF4E0',

  inputBackground: '#FFFFFF',
  inputFocusedBorder: '#005B89',

  fabBackground: '#005B89',
  overlay: 'rgba(0, 0, 0, 0.45)',
};

export const darkColors: AppThemeColors = {
  primary: '#18A8E8',
  primaryDark: '#0B1B2B',
  primaryLight: '#12344A',

  background: '#0B1220',
  surface: '#162033',
  surfaceMuted: '#1D2A3F',

  text: '#F8FAFC',
  textMuted: '#AAB6C5',
  textLight: '#FFFFFF',

  border: '#27364E',

  success: '#32D583',
  successLight: '#0D3B2A',

  danger: '#FF6B6B',
  dangerLight: '#3B1518',

  warning: '#FDBA38',
  warningLight: '#3A2A0A',

  inputBackground: '#162033',
  inputFocusedBorder: '#18A8E8',

  fabBackground: '#18A8E8',
  overlay: 'rgba(0, 0, 0, 0.65)',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 40,
};

export const radius = {
  sm: 8,
  md: 12,
  lg: 18,
  xl: 24,
  round: 999,
};

export const fontSize = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 20,
  xl: 26,
  xxl: 32,
};

export const fontWeight = {
  regular: '400' as const,
  medium: '500' as const,
  semibold: '600' as const,
  bold: '700' as const,
};

export const shadow = {
  card: {
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowRadius: 6,
  },
  floating: {
    elevation: 6,
    shadowColor: '#000',
    shadowOpacity: 0.18,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowRadius: 8,
  },
};

export const cardPalette = [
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

export function getCardColorById(id: string) {
  const hash = id.split('').reduce((accumulator, character) => {
    return accumulator + character.charCodeAt(0);
  }, 0);

  return cardPalette[hash % cardPalette.length];
}

export function getThemeColors(themeMode: AppThemeMode): AppThemeColors {
  return themeMode === 'dark' ? darkColors : lightColors;
}