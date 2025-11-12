import Head from 'next/head'
import Link from 'next/link'
import { useTranslation } from 'react-i18next'
import { ArrowRight, CheckCircle, Smartphone, Zap, Shield, Globe } from 'lucide-react'

export default function Home() {
  const { t } = useTranslation()

  const features = [
    {
      icon: Smartphone,
      title: t('landing.mobileFirstTitle'),
      description: t('landing.mobileFirstDesc'),
    },
    {
      icon: Zap,
      title: t('landing.whatsappTitle'),
      description: t('landing.whatsappDesc'),
    },
    {
      icon: Shield,
      title: t('landing.secureTitle'),
      description: t('landing.secureDesc'),
    },
    {
      icon: Globe,
      title: t('landing.multiLangTitle'),
      description: t('landing.multiLangDesc'),
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-white">
      <Head>
        <title>BillGenie - Billing Software for Indian Businesses</title>
        <meta name="description" content="Create invoices, manage inventory, and send payments via WhatsApp. Free billing software for kirana shops, clinics, and small businesses in India." />
        <meta name="keywords" content="billing software, invoice generator, WhatsApp billing, GST invoice, small business software, India" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      {/* Hero Section */}
      <section className="relative px-4 pt-16 pb-20 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <h1 className="text-4xl sm:text-6xl font-bold text-gray-900 mb-6">
              {t('landing.heroTitle')}
              <span className="block text-2xl sm:text-4xl text-primary-600 mt-2">
                {t('landing.heroSubtitle')}
              </span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              {t('landing.heroDescription')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/auth/signup" className="btn-primary text-lg px-8 py-4">
                {t('landing.startFreeTrial')}
                <ArrowRight className="ml-2 h-5 w-5 inline" />
              </Link>
              <Link href="/dashboard" className="btn-secondary text-lg px-8 py-4">
                {t('landing.viewDemo')}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              {t('landing.featuresTitle')}
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              {t('landing.featuresSubtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <div key={index} className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-4">
                    <Icon className="h-8 w-8 text-primary-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600">
                    {feature.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-4">
            {t('landing.ctaTitle')}
          </h2>
          <p className="text-xl text-primary-100 mb-8">
            {t('landing.ctaSubtitle')}
          </p>
          <Link href="/auth/signup" className="bg-white text-primary-600 hover:bg-gray-50 font-semibold py-3 px-8 rounded-lg transition-colors duration-200">
            {t('landing.createAccount')}
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-4">BillGenie</h3>
              <p className="text-gray-400">
                {t('landing.footerTagline')}
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">{t('landing.product')}</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/features">{t('landing.features')}</Link></li>
                <li><Link href="/pricing">{t('landing.pricing')}</Link></li>
                <li><Link href="/integrations">{t('landing.integrations')}</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">{t('landing.support')}</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/help">{t('landing.helpCenter')}</Link></li>
                <li><Link href="/contact">{t('landing.contactUs')}</Link></li>
                <li><Link href="/blog">{t('landing.blog')}</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">{t('landing.legal')}</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/privacy">{t('landing.privacyPolicy')}</Link></li>
                <li><Link href="/terms">{t('landing.termsOfService')}</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>{t('landing.copyright')}</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
