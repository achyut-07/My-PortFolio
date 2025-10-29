import { Menu, X, Sun, Moon } from 'lucide-react';
import { useState } from 'react';
import { useTheme } from '../contexts/ThemeContext';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 glass-effect z-50 transition-all duration-500">
      <nav className="container-custom px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-12 h-12 gradient-bg rounded-2xl flex items-center justify-center shadow-lg animate-gradient">
                <span className="text-white font-bold text-lg">PA</span>
              </div>
            </div>
            <span className="text-xl font-bold text-slate-900 dark:text-white hidden sm:block">
              Pawan Achyutanand
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <button 
              onClick={() => scrollToSection('about')} 
              className="text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors font-medium"
            >
              About
            </button>
            <button 
              onClick={() => scrollToSection('projects')} 
              className="text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors font-medium"
            >
              Projects
            </button>
            <button 
              onClick={() => scrollToSection('academics')} 
              className="text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors font-medium"
            >
              Experience
            </button>
            <button 
              onClick={() => scrollToSection('skills')} 
              className="text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors font-medium"
            >
              Skills
            </button>
            <button 
              onClick={() => scrollToSection('contact')} 
              className="text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors font-medium"
            >
              Contact
            </button>
          </div>

          {/* Theme Toggle & Mobile Menu */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              {/* Debug info */}
              <span className="text-xs text-slate-500 dark:text-slate-400 hidden md:block">
                {theme}
              </span>
              
              <button
                onClick={() => {
                  console.log('Current theme:', theme);
                  toggleTheme();
                  console.log('Toggled to:', theme === 'light' ? 'dark' : 'light');
                }}
                className="relative p-3 bg-slate-100 dark:bg-slate-800 rounded-xl hover:bg-slate-200 dark:hover:bg-slate-700 transition-all duration-300 hover:scale-110 group"
                aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
              >
                <div className="relative w-6 h-6">
                  {theme === 'light' ? (
                    <Moon className="w-6 h-6 text-slate-600 transition-all duration-300 group-hover:rotate-12" />
                  ) : (
                    <Sun className="w-6 h-6 text-yellow-500 transition-all duration-300 group-hover:rotate-180" />
                  )}
                </div>
                
                {/* Visual indicator */}
                <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </button>
            </div>

            <button
              className="md:hidden p-2 bg-slate-100 dark:bg-slate-800 rounded-xl hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? (
                <X className="w-5 h-5 text-slate-600 dark:text-slate-300" />
              ) : (
                <Menu className="w-5 h-5 text-slate-600 dark:text-slate-300" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden mt-6 pb-4 space-y-4 animate-slide-up">
            <div className="flex flex-col gap-4 p-4 bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-2xl border border-slate-200/50 dark:border-slate-700/50">
              <button 
                onClick={() => scrollToSection('about')} 
                className="text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors text-left py-2 font-medium"
              >
                About
              </button>
              <button 
                onClick={() => scrollToSection('projects')} 
                className="text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors text-left py-2 font-medium"
              >
                Projects
              </button>
              <button 
                onClick={() => scrollToSection('academics')} 
                className="text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors text-left py-2 font-medium"
              >
                Experience
              </button>
              <button 
                onClick={() => scrollToSection('skills')} 
                className="text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors text-left py-2 font-medium"
              >
                Skills
              </button>
              <button 
                onClick={() => scrollToSection('contact')} 
                className="text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors text-left py-2 font-medium"
              >
                Contact
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
