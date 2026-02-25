'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export type Theme = 'earth' | 'clay' | 'mehandi' | 'navy';

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  isDark: boolean;
  setIsDark: (isDark: boolean) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

interface ThemeProviderProps {
  children: React.ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const [theme, setTheme] = useState<Theme>('earth');
  const [isDark, setIsDark] = useState(false);

  const isValidTheme = (value: string | null): value is Theme =>
    value === 'earth' || value === 'clay' || value === 'mehandi' || value === 'navy';

  useEffect(() => {
    // Load theme from localStorage
    const savedTheme = localStorage.getItem('theme');
    const savedDarkMode = localStorage.getItem('isDark') === 'true';
    const nextTheme: Theme = isValidTheme(savedTheme) ? savedTheme : 'earth';

    setTheme(nextTheme);
    setIsDark(savedDarkMode);

    // Apply theme to document
    document.documentElement.setAttribute('data-theme', nextTheme);
    document.documentElement.classList.toggle('dark', savedDarkMode);
  }, []);

  useEffect(() => {
    // Save to localStorage and apply theme
    localStorage.setItem('theme', theme);
    localStorage.setItem('isDark', isDark.toString());

    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.classList.toggle('dark', isDark);
  }, [theme, isDark]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, isDark, setIsDark }}>
      {children}
    </ThemeContext.Provider>
  );
};
