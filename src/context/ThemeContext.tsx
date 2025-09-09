import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { darkColors, lightColors, Palette } from '../theme/colors';

type ThemeContextValue = {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  colors: Palette;
};

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    (async () => {
      const saved = await AsyncStorage.getItem('app:isDarkMode');
      if (saved != null) setIsDarkMode(saved === '1');
    })();
  }, []);

  useEffect(() => {
    AsyncStorage.setItem('app:isDarkMode', isDarkMode ? '1' : '0').catch(() => {});
  }, [isDarkMode]);

  const colors: Palette = isDarkMode ? darkColors : lightColors;

  const value = useMemo(
    () => ({
      isDarkMode,
      toggleDarkMode: () => setIsDarkMode((v) => !v),
      colors,
    }),
    [isDarkMode, colors]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useThemeContext(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useThemeContext must be used within ThemeProvider');
  return ctx;
}


