import Head from 'next/head'
import Link from 'next/link'
import { useTranslation } from 'react-i18next'
import { ArrowRight, Smartphone, CreditCard, Truck, Store, Zap } from 'lucide-react'

export default function Integrations() {
  const { t } = useTranslation()

  const integrations = [
    {
      icon: Smartphone,
      name: 'WhatsApp Business',
      description: 'Send invoices and payment reminders directly through WhatsApp',
      status: 'active',
      category: 'communication'
    },
    {
      icon: CreditCard,
      name: 'Payment Gateways',
      description: 'Integrate with popular Indian payment gateways like Razorpay, PayU',
      status: 'coming-soon',
      category: 'payment'
    },
    {
      icon: Truck,
      name: 'Shipping APIs',
      description: 'Connect with courier services for automated shipping calculations',
      status: 'coming-soon',
      category: 'logistics'
    },
    {
      icon: Store,
      name: 'E-commerce Platforms',
      description: 'Sync orders from Shopify, WooCommerce, and other platforms',
      status: 'coming-soon',
      category: 'ecommerce'
    },
    {
      icon: Zap,
      name: 'Accounting Software',
      description: 'Export data to Tally, QuickBooks, and other accounting tools',
      status: 'coming-soon',
      category: 'accounting'
    }
  ]

  const categories = [
    { name: 'Communication', count: 1 },
    { name: 'Payment', count: 1 },
    { name: 'Logistics', count: 1 },
    { name: 'E-commerce', count: 1 },
    { name: 'Accounting', count: 1 }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-white">
      <Head>
        <title>Integrations - BillGenie Billing Software</title>
        <meta name="description" content="Connect BillGenie with your favorite tools. WhatsApp, payment gateways, and more integrations coming soon." />
        <meta name="keywords" content="billing integrations, WhatsApp integration, payment gateway integration, accounting software integration" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      {/* Hero Section */}
      <section className="relative px-4 pt-16 pb-20 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <h1 className="text-4xl sm:text-6xl font-bold text-gray-900 mb-6">
              Connect Your
              <span className="block text-2xl sm:text-4xl text-primary-600 mt-2">
                Favorite Tools
              </span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Seamlessly integrate BillGenie with the tools you already use to streamline your workflow.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/auth/signup" className="btn-primary text-lg px-8 py-4">
                Get Started
                <ArrowRight className="ml-2 h-5 w-5 inline" />
              </Link>
              <Link href="/features" className="btn-secondary text-lg px-8 py-4">
                View Features
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Current Integrations */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Available Integrations
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Start with our core integrations and stay tuned for more.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {integrations.map((integration, index) => {
              const Icon = integration.icon
              return (
                <div key={index} className="bg-gray-50 rounded-lg p-6 hover:shadow-lg transition-shadow duration-200">
                  <div className="flex items-center justify-between mb-4">
                    <div className="inline-flex items-center justify-center w-12 h-12 bg-primary-100 rounded-lg">
                      <Icon className="h-6 w-6 text-primary-600" />
                    </div>
                    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                      integration.status === 'active'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {integration.status === 'active' ? 'Active' : 'Coming Soon'}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {integration.name}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    {integration.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Integration Categories */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Integration Categories
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We're building integrations across all major business tool categories.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {categories.map((category, index) => (
              <div key={index} className="text-center">
                <div className="bg-white rounded-lg p-6 shadow-sm">
                  <h3 className="font-semibold text-gray-900 mb-2">
                    {category.name}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {category.count} integration{category.count !== 1 ? 's' : ''}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* API Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Developer-Friendly API
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Build custom integrations with our comprehensive REST API.
            </p>
          </div>

          <div className="bg-gray-50 rounded-lg p-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                  Integrate with Anything
                </h3>
                <p className="text-gray-600 mb-6">
                  Our API allows you to connect BillGenie with any system or application. Access invoices, customers, products, and more programmatically.
                </p>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-center text-gray-700">
                    <div className="w-2 h-2 bg-primary-600 rounded-full mr-3"></div>
                    RESTful API with JSON responses
                  </li>
                  <li className="flex items-center text-gray-700">
                    <div className="w-2 h-2 bg-primary-600 rounded-full mr-3"></div>
                    Comprehensive documentation
                  </li>
                  <li className="flex items-center text-gray-700">
                    <div className="w-2 h-2 bg-primary-600 rounded-full mr-3"></div>
                    Secure authentication with API keys
                  </li>
                  <li className="flex items-center text-gray-700">
                    <div className="w-2 h-2 bg-primary-600 rounded-full mr-3"></div>
                    Webhook support for real-time updates
                  </li>
                </ul>
                <Link href="/api-docs" className="btn-primary">
                  View API Documentation
                </Link>
              </div>
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <pre className="text-sm text-gray-800 overflow-x-auto">
{`// Example: Create an invoice
const response = await fetch('/api/invoices', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer YOUR_API_KEY'
  },
  body: JSON.stringify({
    customerId: 'customer_123',
    items: [
      {
        productId: 'product_456',
        quantity: 2,
        price: 100
      }
    ]
  })
})`}
                </pre>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Integrate?
          </h2>
          <p className="text-xl text-primary-100 mb-8">
            Start building your custom integrations today.
          </p>
          <Link href="/auth/signup" className="bg-white text-primary-600 hover:bg-gray-50 font-semibold py-3 px-8 rounded-lg transition-colors duration-200">
            Get Started
          </Link>
        </div>
      </section>
    </div>
  )
}
