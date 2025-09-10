import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface Theme {
  name: string;
  primary: string;
  secondary: string;
  accent: string;
  text: string;
  textLight: string;
}

interface ThemeContextType {
  theme: Theme;
  font: string;
  setTheme: (theme: Theme) => void;
  setFont: (font: string) => void;
}

const defaultTheme: Theme = {
  name: 'Green Nature',
  primary: '#88ad35',
  secondary: '#698927',
  accent: '#ecf4d3',
  text: '#222222',
  textLight: '#454545'
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

interface ThemeProviderProps {
  children: ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const [theme, setTheme] = useState<Theme>(defaultTheme);
  const [font, setFont] = useState<string>('Inter, sans-serif');

  // Apply theme to CSS variables
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--primary-green', theme.primary);
    root.style.setProperty('--accent-green', theme.secondary);
    root.style.setProperty('--theme-accent', theme.accent);
    root.style.setProperty('--theme-text', theme.text);
    root.style.setProperty('--theme-text-light', theme.textLight);
  }, [theme]);

  // Apply font to body and root element
  useEffect(() => {
    document.body.style.fontFamily = font;
    document.documentElement.style.setProperty('--current-font', font);
  }, [font]);

  const value = {
    theme,
    font,
    setTheme,
    setFont
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};
