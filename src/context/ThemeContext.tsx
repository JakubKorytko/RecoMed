import React, { createContext, useContext, useState, useEffect } from 'react';
import { useColorScheme } from 'react-native';
import { getColors } from '@src/theme/colors';
import Storage from '@src/Storage';
import type { StorageValues } from '@src/Storage';
import type { ThemeColors } from '@src/theme/colors';
import type { ReactNode } from 'react';

interface ThemeContextType {
  isDarkMode: boolean;
  themeMode: StorageValues['themeMode'];
  colors: ThemeColors;
  setThemeMode: (mode: StorageValues['themeMode']) => void;
  toggleDarkMode: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

interface ThemeProviderProps {
  children: ReactNode;
}

const ThemeProvider = ({ children }: ThemeProviderProps) => {
  const systemColorScheme = useColorScheme();
  const [themeMode, setThemeModeState] =
    useState<StorageValues['themeMode']>('dark');
  const [isLoaded, setIsLoaded] = useState(false);

  // Load saved theme preference
  useEffect(() => {
    const loadTheme = async () => {
      const savedTheme = await Storage.getItem(Storage.keys.themeMode);
      const validThemes: StorageValues['themeMode'][] = [
        'light',
        'dark',
        'system',
      ];

      if (savedTheme && validThemes.includes(savedTheme)) {
        setThemeModeState(savedTheme);
      }
      setIsLoaded(true);
    };
    void loadTheme();
  }, []);

  // Calculate if dark mode should be active
  const isDarkMode =
    themeMode === 'system'
      ? systemColorScheme === 'dark'
      : themeMode === 'dark';

  // Get the appropriate colors based on the theme
  const colors = getColors(isDarkMode);

  const setThemeMode = (mode: StorageValues['themeMode']) => {
    setThemeModeState(mode);
    void Storage.setItem(Storage.keys.themeMode, mode);
  };

  const toggleDarkMode = () => {
    const newMode = isDarkMode ? 'light' : 'dark';
    setThemeMode(newMode);
  };

  // Don't render until the theme is loaded to prevent flash
  if (!isLoaded) {
    return null;
  }

  return (
    <ThemeContext.Provider
      value={{ isDarkMode, themeMode, colors, setThemeMode, toggleDarkMode }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

// Convenience hook to just get colors
const useColors = (): ThemeColors => {
  const { colors } = useTheme();
  return colors;
};

export default ThemeProvider;

export { useTheme, useColors };
