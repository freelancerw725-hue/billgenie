import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import LanguageDetector from 'i18next-browser-languagedetector'

import en from '../public/locales/en.json'
import hi from '../public/locales/hi.json'
import bho from '../public/locales/bho.json'

const resources = {
  en: {
    translation: en,
  },
  hi: {
    translation: hi,
  },
  bho: {
    translation: bho,
  },
}

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    debug: process.env.NODE_ENV === 'development',

    interpolation: {
      escapeValue: false, // React already escapes values
    },

    detection: {
      order: ['localStorage', 'navigator', 'htmlTag'],
      caches: ['localStorage'],
    },

    // Prevent hydration mismatch by ensuring consistent language detection
    initImmediate: false,
    react: {
      useSuspense: false,
    },
  })

export default i18n
