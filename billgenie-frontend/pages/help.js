import Head from 'next/head'
import Link from 'next/link'
import { useTranslation } from 'react-i18next'
import { Search, Book, MessageCircle, Phone, Mail, ChevronRight } from 'lucide-react'

export default function Help() {
  const { t } = useTranslation()

  const helpCategories = [
    {
      icon: Book,
      title: 'Getting Started',
      description: 'Learn the basics of using BillGenie',
      articles: [
        'Creating your first invoice',
        'Setting up your business profile',
        'Adding products and services',
        'Managing customers'
      ]
    },
    {
      icon: MessageCircle,
      title: 'Billing & Invoices',
      description: 'Everything about creating and managing invoices',
      articles: [
        'Invoice templates and customization',
        'Adding taxes and discounts',
        'Sending invoices via WhatsApp',
        'Payment tracking and reminders'
      ]
    },
    {
      icon: Phone,
      title: 'Account & Settings',
      description: 'Manage your account and preferences',
      articles: [
        'Updating business information',
        'Managing user permissions',
        'Payment gateway setup',
        'Data export and backup'
      ]
    }
  ]

  const popularArticles = [
    'How to create a professional invoice',
    'Sending invoices via WhatsApp',
    'Setting up payment reminders',
    'Managing inventory and stock',
    'GST compliance for invoices'
  ]

  const contactOptions = [
    {
      icon: MessageCircle,
      title: 'Live Chat',
      description: 'Get instant help from our support team',
      availability: 'Mon-Fri, 9AM-6PM IST',
      action: 'Start Chat'
    },
    {
      icon: Mail,
      title: 'Email Support',
      description: 'Send us a detailed message',
      availability: '24/7 response within 24 hours',
      action: 'Send Email'
    },
    {
      icon: Phone,
      title: 'Phone Support',
      description: 'Speak directly with our experts',
      availability: 'Mon-Fri, 10AM-5PM IST',
      action: 'Call Now'
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-white">
      <Head>
        <title>Help Center - BillGenie Support</title>
        <meta name="description" content="Get help with BillGenie billing software. Find guides, tutorials, and contact support." />
        <meta name="keywords" content="BillGenie help, billing support, invoice help, customer support" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      {/* Hero Section */}
      <section className="relative px-4 pt-16 pb-20 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <h1 className="text-4xl sm:text-6xl font-bold text-gray-900 mb-6">
              How Can We
              <span className="block text-2xl sm:text-4xl text-primary-600 mt-2">
                Help You?
              </span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Find answers to your questions or get in touch with our support team.
            </p>

            {/* Search Bar */}
            <div className="max-w-2xl mx-auto">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search for help articles..."
                  className="w-full pl-12 pr-4 py-4 text-lg border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Articles */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Popular Articles
            </h2>
            <p className="text-lg text-gray-600">
              Most searched help topics by our users
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {popularArticles.map((article, index) => (
              <Link
                key={index}
                href="#"
                className="bg-gray-50 rounded-lg p-6 hover:bg-gray-100 transition-colors duration-200 group"
              >
                <div className="flex items-start justify-between">
                  <h3 className="text-lg font-semibold text-gray-900 group-hover:text-primary-600">
                    {article}
                  </h3>
                  <ChevronRight className="h-5 w-5 text-gray-400 group-hover:text-primary-600" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Help Categories */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Browse by Category
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Explore our comprehensive help articles organized by topic.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {helpCategories.map((category, index) => {
              const Icon = category.icon
              return (
                <div key={index} className="bg-white rounded-lg p-8 shadow-sm">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-primary-100 rounded-lg mb-6">
                    <Icon className="h-6 w-6 text-primary-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    {category.title}
                  </h3>
                  <p className="text-gray-600 mb-6">
                    {category.description}
                  </p>
                  <ul className="space-y-3">
                    {category.articles.map((article, idx) => (
                      <li key={idx}>
                        <Link
                          href="#"
                          className="text-gray-700 hover:text-primary-600 flex items-center group"
                        >
                          <ChevronRight className="h-4 w-4 mr-2 text-gray-400 group-hover:text-primary-600" />
                          {article}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Contact Support */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Still Need Help?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Can't find what you're looking for? Our support team is here to help.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {contactOptions.map((option, index) => {
              const Icon = option.icon
              return (
                <div key={index} className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-6">
                    <Icon className="h-8 w-8 text-primary-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    {option.title}
                  </h3>
                  <p className="text-gray-600 mb-4">
                    {option.description}
                  </p>
                  <p className="text-sm text-gray-500 mb-6">
                    {option.availability}
                  </p>
                  <button className="btn-primary">
                    {option.action}
                  </button>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Quick Answers
            </h2>
            <p className="text-lg text-gray-600">
              Common questions and their answers
            </p>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                How do I reset my password?
              </h3>
              <p className="text-gray-600">
                Click on "Forgot Password" on the login page and follow the instructions sent to your email.
              </p>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Can I export my data?
              </h3>
              <p className="text-gray-600">
                Yes, you can export your invoices, customers, and products from the Reports section.
              </p>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Is my data secure?
              </h3>
              <p className="text-gray-600">
                Absolutely. We use industry-standard encryption and security measures to protect your data.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
