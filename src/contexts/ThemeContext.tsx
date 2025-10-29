import React, { createContext, useContext, useEffect, useState } from 'react';
import Toast from '../components/Toast';

interface ThemeContextType {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    // Initialize theme on mount
    if (typeof window !== 'undefined') {
      const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null;
      if (savedTheme) {
        return savedTheme;
      }
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      return prefersDark ? 'dark' : 'light';
    }
    return 'light';
  });
  const [showToast, setShowToast] = useState(false);
  const [isInitialLoad, setIsInitialLoad] = useState(true);

  useEffect(() => {
    // After initial load, enable toast notifications
    setTimeout(() => setIsInitialLoad(false), 1000);
  }, []);

  useEffect(() => {
    // Apply theme to document
    const root = window.document.documentElement;
    
    console.log('Applying theme:', theme); // Debug log
    
    if (theme === 'dark') {
      root.classList.add('dark');
      console.log('Dark mode applied'); // Debug log
    } else {
      root.classList.remove('dark');
      console.log('Light mode applied'); // Debug log
    }
    
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
    // Show toast notification if not initial load
    if (!isInitialLoad) {
      setShowToast(true);
    }
  };

  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      // Toggle theme with Ctrl/Cmd + Shift + T
      if ((event.ctrlKey || event.metaKey) && event.shiftKey && event.key === 'T') {
        event.preventDefault();
        toggleTheme();
      }
    };

    document.addEventListener('keydown', handleKeyPress);
    return () => document.removeEventListener('keydown', handleKeyPress);
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
      <Toast 
        show={showToast} 
        theme={theme} 
        onHide={() => setShowToast(false)} 
      />
    </ThemeContext.Provider>
  );
};