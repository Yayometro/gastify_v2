import React from 'react';
import { useTheme } from '@/providers/theme-provider';
import { SunIcon, MoonIcon } from '@/assets/icons/icons';

export const ThemeToggle: React.FC = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button onClick={toggleTheme} type="button" className="w-10 h-10 flex items-center justify-center text-purple-600 dark:text-yellow-300 bg-white/50 dark:bg-black/50 backdrop-blur-sm border border-gray-200 dark:border-gray-800 rounded-full focus:outline-none focus:ring-2 focus:ring-gray-300 dark:focus:ring-gray-600 transition-colors duration-200 hover:border-cyan-500 hover:text-cyan-500 dark:hover:border-fuchsia-500 dark:hover:text-fuchsia-500 cursor-pointer shadow-md dark:shadow-violet-600">
      {theme === 'dark' ? <SunIcon className="w-4 h-4" /> : <MoonIcon className="w-5 h-5" />}
    </button>
  );
};
