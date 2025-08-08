import React from 'react';
import { useTranslation } from 'react-i18next';

export const LanguageToggle: React.FC = () => {
    const { i18n } = useTranslation();

    const toggleLanguage = () => {
    const newLang = i18n.language === 'es' ? 'en' : 'es';
    i18n.changeLanguage(newLang);
  };

  return (
    <button onClick={toggleLanguage} type="button" className="w-10 h-10  cursor-pointer flex items-center justify-center text-sm font-semibold text-gray-800 dark:text-gray-200 bg-white/50 dark:bg-black/50 backdrop-blur-sm border border-gray-200 dark:border-gray-800 rounded-full focus:outline-none focus:ring-2 focus:ring-gray-300 dark:focus:ring-gray-600 transition-colors duration-200 hover:border-cyan-500 hover:text-cyan-500 dark:hover:border-fuchsia-500 dark:hover:text-fuchsia-500 shadow-md dark:shadow-violet-600">
      {i18n.language.toUpperCase()}
    </button>
  );
};