import React, {
  createContext,
  ReactNode,
  useContext,
  useMemo,
  useState,
} from 'react';

import {
  AppThemeColors,
  AppThemeMode,
  getThemeColors,
} from '../styles/appStyles';

interface ThemeContextValue {
  themeMode: AppThemeMode;
  colors: AppThemeColors;
  isDarkMode: boolean;
  toggleTheme: () => void;
  setLightTheme: () => void;
  setDarkTheme: () => void;
}

interface ThemeProviderProps {
  children: ReactNode;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export function ThemeProvider({
  children,
}: ThemeProviderProps): React.JSX.Element {
  const [themeMode, setThemeMode] = useState<AppThemeMode>('light');

  const colors = useMemo(() => getThemeColors(themeMode), [themeMode]);

  const isDarkMode = themeMode === 'dark';

  const toggleTheme = (): void => {
    setThemeMode(currentTheme => (currentTheme === 'light' ? 'dark' : 'light'));
  };

  const setLightTheme = (): void => {
    setThemeMode('light');
  };

  const setDarkTheme = (): void => {
    setThemeMode('dark');
  };

  const value = useMemo(
    () => ({
      themeMode,
      colors,
      isDarkMode,
      toggleTheme,
      setLightTheme,
      setDarkTheme,
    }),
    [themeMode, colors, isDarkMode],
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useAppTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error('useAppTheme must be used within ThemeProvider');
  }

  return context;
}