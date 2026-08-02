'use client';

import { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext({
  theme: 'dark',
  setTheme: (theme) => {},
  toggleTheme: (theme) => {},
});

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState('dark');

  useEffect(() => {
    const savedTheme = localStorage.getItem('portal_theme') || 'dark';
    setThemeState(savedTheme);
    applyTheme(savedTheme);
  }, []);

  const applyTheme = (newTheme) => {
    const root = document.documentElement;
    if (newTheme === 'light') {
      root.classList.remove('dark');
      root.classList.add('light');
      root.setAttribute('data-theme', 'light');
    } else {
      root.classList.remove('light');
      root.classList.add('dark');
      root.setAttribute('data-theme', 'dark');
    }
  };

  const toggleTheme = (newTheme) => {
    const targetTheme = newTheme || (theme === 'dark' ? 'light' : 'dark');
    setThemeState(targetTheme);
    localStorage.setItem('portal_theme', targetTheme);
    applyTheme(targetTheme);
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme: toggleTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
