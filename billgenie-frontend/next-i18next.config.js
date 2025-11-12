module.exports = {
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'hi', 'bho'],
    localeDetection: false, // We'll handle detection manually
  },
  reloadOnPrerender: process.env.NODE_ENV === 'development',
}
