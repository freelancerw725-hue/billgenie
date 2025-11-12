import Head from 'next/head'
import Link from 'next/link'
import { useTranslation } from 'react-i18next'
import { ArrowRight, Smartphone, Zap, Shield, Globe, CheckCircle } from 'lucide-react'

export default function Features() {
  const { t } = useTranslation()

  const features = [
    {
      icon: Smartphone,
      title: t('landing.mobileFirstTitle'),
      description: t('landing.mobileFirstDesc'),
      details: [
        'Responsive design optimized for phones and tablets',
        'Touch-friendly interface for easy navigation',
        'Works offline for basic operations',
        'Quick access to frequently used features'
      ]
    },
    {
      icon: Zap,
      title: t('landing.whatsappTitle'),
      description: t('landing.whatsappDesc'),
      details: [
        'One-click invoice sharing via WhatsApp',
        'Automated payment reminders',
        'Direct customer communication',
        'Track message delivery status'
      ]
    },
    {
      icon: Shield,
      title: t('landing.secureTitle'),
      description: t('landing.secureDesc'),
      details: [
        'End-to-end encryption for data security',
        'GST-compliant invoice generation',
        'Secure payment processing',
        'Regular security audits and updates'
      ]
    },
    {
      icon: Globe,
      title: t('landing.multiLangTitle'),
      description: t('landing.multiLangDesc'),
      details: [
        'Support for English, Hindi, and Bhojpuri',
        'Localized date and currency formats',
        'Region-specific business practices',
        'Easy language switching'
      ]
    },
  ]

  const additionalFeatures = [
    'Automated invoice numbering',
    'Tax calculation and GST compliance',
    'Customer management with credit limits',
    'Inventory tracking and low stock alerts',
    'Payment tracking and overdue reminders',
    'PDF invoice generation and download',
    'Business analytics and reporting',
    'Multi-branch support',
    'Backup and data export',
    '24/7 customer support'
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-white">
      <Head>
        <title>Features - BillGenie Billing Software</title>
        <meta name="description" content="Discover all the powerful features of BillGenie billing software designed for Indian businesses." />
        <meta name="keywords" content="billing features, invoice features, WhatsApp billing, GST compliance, mobile billing" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      {/* Hero Section */}
      <section className="relative px-4 pt-16 pb-20 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <h1 className="text-4xl sm:text-6xl font-bold text-gray-900 mb-6">
              Powerful Features for
              <span className="block text-2xl sm:text-4xl text-primary-600 mt-2">
                Modern Businesses
              </span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Everything you need to manage your billing, inventory, and customer relationships efficiently.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/auth/signup" className="btn-primary text-lg px-8 py-4">
                Start Free Trial
                <ArrowRight className="ml-2 h-5 w-5 inline" />
              </Link>
              <Link href="/dashboard" className="btn-secondary text-lg px-8 py-4">
                View Demo
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Main Features */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Core Features
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Built specifically for Indian businesses with local requirements in mind.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <div key={index} className="bg-gray-50 rounded-lg p-8">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-6">
                    <Icon className="h-8 w-8 text-primary-600" />
                  </div>
                  <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 mb-6">
                    {feature.description}
                  </p>
                  <ul className="space-y-3">
                    {feature.details.map((detail, idx) => (
                      <li key={idx} className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Additional Features */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Everything You Need
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Comprehensive billing solution with all the tools you need to run your business.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {additionalFeatures.map((feature, index) => (
              <div key={index} className="flex items-start">
                <CheckCircle className="h-6 w-6 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                <span className="text-gray-700">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-primary-100 mb-8">
            Join thousands of Indian businesses using BillGenie for their billing needs.
          </p>
          <Link href="/auth/signup" className="bg-white text-primary-600 hover:bg-gray-50 font-semibold py-3 px-8 rounded-lg transition-colors duration-200">
            Create Your Free Account
          </Link>
        </div>
      </section>
    </div>
  )
}
