import { useEffect, useState } from 'react';
import { Sun, Moon } from 'lucide-react';

interface ToastProps {
  show: boolean;
  theme: 'light' | 'dark';
  onHide: () => void;
}

const Toast = ({ show, theme, onHide }: ToastProps) => {
  useEffect(() => {
    if (show) {
      const timer = setTimeout(() => {
        onHide();
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [show, onHide]);

  if (!show) return null;

  return (
    <div
      className={`fixed top-20 right-4 z-50 p-4 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-lg backdrop-blur-xl transition-all duration-500 ${
        show ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'
      }`}
    >
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center">
          {theme === 'light' ? (
            <Sun className="w-5 h-5 text-white" />
          ) : (
            <Moon className="w-5 h-5 text-white" />
          )}
        </div>
        <div>
          <p className="font-medium text-slate-900 dark:text-white">
            {theme === 'light' ? 'Light Mode' : 'Dark Mode'}
          </p>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Theme switched successfully
          </p>
        </div>
      </div>
    </div>
  );
};

export default Toast;