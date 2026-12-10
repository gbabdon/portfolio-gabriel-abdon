import { createContext, useContext, useLayoutEffect, useState } from 'react';

const ThemeContext = createContext(null);
const storageKey = 'gabriel-abdon-tema';

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem(storageKey) === 'claro' ? 'claro' : 'escuro';
    } catch {
      return 'escuro';
    }
  });

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem(storageKey, theme);
    } catch {
      // A preferência continua ativa durante esta visita.
    }
  }, [theme]);

  function toggleTheme() {
    setTheme(current => current === 'escuro' ? 'claro' : 'escuro');
  }

  return <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  return useContext(ThemeContext);
}
