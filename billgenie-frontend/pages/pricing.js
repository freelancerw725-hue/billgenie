import Head from 'next/head'
import Link from 'next/link'
import { useTranslation } from 'react-i18next'
import { Check, Star } from 'lucide-react'

export default function Pricing() {
  const { t } = useTranslation()

  const plans = [
    {
      name: 'Free',
      price: '₹0',
      period: 'forever',
      description: 'Perfect for getting started',
      features: [
        'Up to 10 invoices per month',
        'Basic invoice templates',
        'WhatsApp sharing',
        'Customer management (up to 50)',
        'Basic reporting',
        'Email support'
      ],
      buttonText: 'Get Started',
      buttonVariant: 'secondary',
      popular: false
    },
    {
      name: 'Starter',
      price: '₹299',
      period: 'month',
      description: 'For growing businesses',
      features: [
        'Unlimited invoices',
        'Custom invoice templates',
        'Advanced WhatsApp features',
        'Customer management (unlimited)',
        'Inventory management',
        'Payment reminders',
        'GST compliance tools',
        'Priority support',
        'Data export'
      ],
      buttonText: 'Start Free Trial',
      buttonVariant: 'primary',
      popular: true
    },
    {
      name: 'Professional',
      price: '₹599',
      period: 'month',
      description: 'For established businesses',
      features: [
        'Everything in Starter',
        'Multi-branch support',
        'Advanced analytics',
        'API access',
        'Custom integrations',
        'Dedicated account manager',
        'Phone support',
        'White-label options',
        'Advanced security features'
      ],
      buttonText: 'Contact Sales',
      buttonVariant: 'secondary',
      popular: false
    }
  ]

  const faqs = [
    {
      question: 'Can I change my plan anytime?',
      answer: 'Yes, you can upgrade or downgrade your plan at any time. Changes will be reflected in your next billing cycle.'
    },
    {
      question: 'Is there a setup fee?',
      answer: 'No, there are no setup fees for any of our plans. You only pay the monthly subscription fee.'
    },
    {
      question: 'Do you offer annual discounts?',
      answer: 'Yes, we offer a 15% discount when you pay annually for any paid plan.'
    },
    {
      question: 'Can I cancel my subscription?',
      answer: 'Yes, you can cancel your subscription at any time. You\'ll continue to have access until the end of your billing period.'
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-white">
      <Head>
        <title>Pricing - BillGenie Billing Software</title>
        <meta name="description" content="Choose the perfect BillGenie plan for your business. Free trial available. No setup fees." />
        <meta name="keywords" content="billing software pricing, invoice software cost, small business billing plans" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      {/* Hero Section */}
      <section className="relative px-4 pt-16 pb-20 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <h1 className="text-4xl sm:text-6xl font-bold text-gray-900 mb-6">
              Simple, Transparent
              <span className="block text-2xl sm:text-4xl text-primary-600 mt-2">
                Pricing
              </span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Choose the plan that fits your business needs. Start free and upgrade as you grow.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <div
                key={index}
                className={`relative bg-white rounded-lg shadow-lg border-2 p-8 ${
                  plan.popular ? 'border-primary-500' : 'border-gray-200'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="bg-primary-500 text-white px-4 py-1 rounded-full text-sm font-semibold flex items-center">
                      <Star className="h-4 w-4 mr-1" />
                      Most Popular
                    </div>
                  </div>
                )}

                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    {plan.name}
                  </h3>
                  <div className="mb-4">
                    <span className="text-4xl font-bold text-gray-900">
                      {plan.price}
                    </span>
                    <span className="text-gray-600">/{plan.period}</span>
                  </div>
                  <p className="text-gray-600">
                    {plan.description}
                  </p>
                </div>

                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start">
                      <Check className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href={plan.buttonText === 'Contact Sales' ? '/contact' : '/auth/signup'}
                  className={`w-full py-3 px-6 rounded-lg font-semibold transition-colors duration-200 block text-center ${
                    plan.buttonVariant === 'primary'
                      ? 'bg-primary-600 text-white hover:bg-primary-700'
                      : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                  }`}
                >
                  {plan.buttonText}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-gray-600">
              Have questions about our pricing? Find answers here.
            </p>
          </div>

          <div className="space-y-8">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white rounded-lg p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  {faq.question}
                </h3>
                <p className="text-gray-600">
                  {faq.answer}
                </p>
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
            Start your free trial today. No credit card required.
          </p>
          <Link href="/auth/signup" className="bg-white text-primary-600 hover:bg-gray-50 font-semibold py-3 px-8 rounded-lg transition-colors duration-200">
            Start Free Trial
          </Link>
        </div>
      </section>
    </div>
  )
}
