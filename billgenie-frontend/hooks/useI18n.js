import { useTranslation } from 'react-i18next'

export const useI18n = () => {
  const { t, i18n } = useTranslation()

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng)
    localStorage.setItem('i18nextLng', lng)
  }

  const getCurrentLanguage = () => {
    return i18n.language
  }

  const isLanguageSupported = (lng) => {
    return ['en', 'hi', 'bho'].includes(lng)
  }

  return {
    t,
    changeLanguage,
    getCurrentLanguage,
    isLanguageSupported,
    languages: [
      { code: 'en', name: 'English' },
      { code: 'hi', name: 'हिंदी' },
      { code: 'bho', name: 'भोजपुरी' },
    ],
  }
}
