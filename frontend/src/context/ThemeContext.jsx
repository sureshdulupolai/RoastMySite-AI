import React, { createContext, useContext, useEffect, useState } from 'react';
import { safeStorage } from '../utils/localStorage';

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    return safeStorage.getItem('roastmysite_theme', 'dark'); // Force dark mode default
  });

  useEffect(() => {
    const root = window.document.documentElement;
    // Always keep dark theme enabled as the primary SaaS default
    if (theme === 'dark') {
      root.classList.add('dark');
      root.style.colorScheme = 'dark';
    } else {
      root.classList.remove('dark');
      root.style.colorScheme = 'light';
    }
    safeStorage.setItem('roastmysite_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, isDark: theme === 'dark' }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
