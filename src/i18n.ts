// src/i18n.ts
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Importa tus archivos de traducción (namespaces)
import esAuth from './locales/es/auth.json';
import enAuth from './locales/en/auth.json';

// Define los recursos. La estructura es: language -> namespace -> keys
export const resources = {
  es: {
    auth: esAuth, // El namespace se llama 'auth'
  },
  en: {
    auth: enAuth,
  },
} as const; // 'as const' ayuda a TypeScript a inferir los tipos exactos

i18n
  // Plugin para detectar el idioma del navegador del usuario
  .use(LanguageDetector)
  // Pasa la instancia de i18n a react-i18next
  .use(initReactI18next)
  .init({
    // Los recursos de traducción que cargamos directamente
    resources,

    // Lenguaje por defecto si el detectado no está disponible
    fallbackLng: 'en',

    // Namespace por defecto a usar si no se especifica uno
    defaultNS: 'auth',

    // Desactiva el escaping de valores, ya que React ya lo hace por defecto
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;