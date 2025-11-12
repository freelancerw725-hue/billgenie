import Head from 'next/head'
import { useTranslation } from 'react-i18next'
import { Shield, Lock, Eye, Database } from 'lucide-react'

export default function Privacy() {
  const { t } = useTranslation()

  const sections = [
    {
      icon: Eye,
      title: 'Information We Collect',
      content: [
        'Personal information you provide (name, email, phone, business details)',
        'Usage data and analytics to improve our service',
        'Payment information processed securely through our partners',
        'Device and browser information for security and optimization'
      ]
    },
    {
      icon: Database,
      title: 'How We Use Your Information',
      content: [
        'Provide and maintain our billing services',
        'Process payments and manage subscriptions',
        'Send important updates and security notifications',
        'Improve our services through analytics and feedback',
        'Comply with legal obligations and prevent fraud'
      ]
    },
    {
      icon: Lock,
      title: 'Data Security',
      content: [
        'Industry-standard encryption for data transmission and storage',
        'Regular security audits and vulnerability assessments',
        'Access controls and employee training on data protection',
        'Secure data centers with multiple backup systems',
        'Regular software updates and security patches'
      ]
    },
    {
      icon: Shield,
      title: 'Your Rights',
      content: [
        'Access and download your personal data',
        'Correct inaccurate or incomplete information',
        'Delete your account and associated data',
        'Object to certain data processing activities',
        'Data portability to another service'
      ]
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-white">
      <Head>
        <title>Privacy Policy - BillGenie</title>
        <meta name="description" content="Learn how BillGenie protects your privacy and handles your data. Our comprehensive privacy policy." />
        <meta name="keywords" content="privacy policy, data protection, BillGenie privacy, data security" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      {/* Hero Section */}
      <section className="relative px-4 pt-16 pb-20 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <h1 className="text-4xl sm:text-6xl font-bold text-gray-900 mb-6">
              Privacy Policy
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Your privacy is important to us. This policy explains how we collect, use, and protect your information.
            </p>
            <p className="text-sm text-gray-500">
              Last updated: January 15, 2024
            </p>
          </div>
        </div>
      </section>

      {/* Privacy Overview */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Our Commitment to Privacy
            </h2>
            <p className="text-lg text-gray-600">
              At BillGenie, we are committed to protecting your privacy and ensuring the security of your personal information.
            </p>
          </div>

          <div className="prose prose-lg max-w-none">
            <p className="text-gray-700 mb-6">
              This Privacy Policy describes how BillGenie Technologies Pvt Ltd ("we," "us," or "our") collects, uses, and protects the information you provide when using our billing software platform and related services.
            </p>

            <p className="text-gray-700 mb-6">
              By using BillGenie, you agree to the collection and use of information in accordance with this policy. We will not use or share your information except as described in this Privacy Policy.
            </p>
          </div>
        </div>
      </section>

      {/* Detailed Sections */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {sections.map((section, index) => {
              const Icon = section.icon
              return (
                <div key={index} className="bg-white rounded-lg p-8 shadow-sm">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-primary-100 rounded-lg mb-6">
                    <Icon className="h-6 w-6 text-primary-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">
                    {section.title}
                  </h3>
                  <ul className="space-y-3">
                    {section.content.map((item, idx) => (
                      <li key={idx} className="flex items-start">
                        <div className="w-2 h-2 bg-primary-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        <span className="text-gray-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Data Sharing */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Information Sharing
          </h2>

          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                We Do Not Sell Your Data
              </h3>
              <p className="text-gray-700 mb-4">
                We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, except as described in this policy.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Service Providers
              </h3>
              <p className="text-gray-700 mb-4">
                We may share information with trusted third-party service providers who assist us in operating our platform, such as payment processors, cloud hosting providers, and analytics services. These providers are contractually obligated to maintain the confidentiality and security of your information.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Legal Requirements
              </h3>
              <p className="text-gray-700 mb-4">
                We may disclose your information if required by law, court order, or government regulation, or if we believe such disclosure is necessary to protect our rights, prevent fraud, or ensure public safety.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Cookies */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Cookies and Tracking
          </h2>

          <div className="prose prose-lg max-w-none">
            <p className="text-gray-700 mb-6">
              We use cookies and similar technologies to enhance your experience with BillGenie. Cookies are small text files stored on your device that help us remember your preferences and improve our services.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              Types of Cookies We Use:
            </h3>

            <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-6">
              <li><strong>Essential Cookies:</strong> Required for the basic functioning of our platform</li>
              <li><strong>Analytics Cookies:</strong> Help us understand how you use our services</li>
              <li><strong>Preference Cookies:</strong> Remember your language and display preferences</li>
              <li><strong>Security Cookies:</strong> Help protect your account and prevent fraud</li>
            </ul>

            <p className="text-gray-700">
              You can control cookie settings through your browser preferences. However, disabling certain cookies may affect the functionality of our platform.
            </p>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Questions About Privacy?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            If you have any questions about this Privacy Policy or our data practices, please contact us.
          </p>
          <div className="bg-gray-50 rounded-lg p-8 inline-block">
            <div className="text-left">
              <h3 className="font-semibold text-gray-900 mb-2">Data Protection Officer</h3>
              <p className="text-gray-700 mb-4">
                Email: privacy@billgenie.com<br />
                Phone: +91 98765 43210
              </p>
              <p className="text-sm text-gray-600">
                We will respond to your inquiry within 30 days.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Updates */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Policy Updates
          </h2>
          <div className="prose prose-lg max-w-none text-center">
            <p className="text-gray-700">
              We may update this Privacy Policy from time to time. We will notify you of any material changes by posting the new policy on this page and updating the "Last updated" date. We encourage you to review this policy periodically.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
