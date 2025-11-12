import Head from 'next/head'
import { useTranslation } from 'react-i18next'
import { FileText, Users, Shield, AlertTriangle } from 'lucide-react'

export default function Terms() {
  const { t } = useTranslation()

  const sections = [
    {
      icon: Users,
      title: 'User Agreement',
      content: [
        'By accessing BillGenie, you agree to be bound by these Terms of Service',
        'You must be at least 18 years old to use our services',
        'You are responsible for maintaining the confidentiality of your account',
        'You agree to provide accurate and complete information',
        'You must comply with all applicable laws and regulations'
      ]
    },
    {
      icon: FileText,
      title: 'Service Usage',
      content: [
        'BillGenie is provided "as is" without warranties of any kind',
        'We reserve the right to modify or discontinue services at any time',
        'Fair usage policies apply to prevent abuse of our platform',
        'You may not use our service for illegal or unauthorized purposes',
        'We may suspend accounts that violate our terms'
      ]
    },
    {
      icon: Shield,
      title: 'Data & Privacy',
      content: [
        'Your data remains your property; you control access and deletion',
        'We implement industry-standard security measures',
        'Data processing is governed by our Privacy Policy',
        'We may use aggregated data for service improvement',
        'You are responsible for backing up your data regularly'
      ]
    },
    {
      icon: AlertTriangle,
      title: 'Liability & Disputes',
      content: [
        'BillGenie is not liable for indirect or consequential damages',
        'Disputes are resolved through binding arbitration in India',
        'You agree to indemnify us against claims related to your use',
        'Our total liability is limited to fees paid in the past 12 months',
        'Governing law is Indian law with exclusive jurisdiction in Mumbai courts'
      ]
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-white">
      <Head>
        <title>Terms of Service - BillGenie</title>
        <meta name="description" content="Read BillGenie's Terms of Service. Understand your rights and responsibilities when using our billing platform." />
        <meta name="keywords" content="terms of service, BillGenie terms, user agreement, service conditions" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      {/* Hero Section */}
      <section className="relative px-4 pt-16 pb-20 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <h1 className="text-4xl sm:text-6xl font-bold text-gray-900 mb-6">
              Terms of Service
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Please read these terms carefully before using BillGenie. By using our service, you agree to be bound by these terms.
            </p>
            <p className="text-sm text-gray-500">
              Last updated: January 15, 2024
            </p>
          </div>
        </div>
      </section>

      {/* Terms Overview */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Agreement Overview
            </h2>
            <p className="text-lg text-gray-600">
              These terms govern your use of BillGenie and define the relationship between you and BillGenie Technologies Pvt Ltd.
            </p>
          </div>

          <div className="prose prose-lg max-w-none">
            <p className="text-gray-700 mb-6">
              Welcome to BillGenie! These Terms of Service ("Terms") govern your access to and use of the BillGenie billing platform, mobile application, and related services (collectively, the "Service") provided by BillGenie Technologies Pvt Ltd ("we," "us," or "our").
            </p>

            <p className="text-gray-700 mb-6">
              By creating an account or using the Service, you agree to be bound by these Terms. If you do not agree to these Terms, please do not use the Service.
            </p>

            <p className="text-gray-700 mb-6">
              These Terms constitute a legally binding agreement between you and BillGenie Technologies Pvt Ltd. Please read them carefully.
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

      {/* Payment Terms */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Payment and Billing
          </h2>

          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Subscription Fees
              </h3>
              <p className="text-gray-700 mb-4">
                Some features of BillGenie require payment of fees. You agree to pay all applicable fees for the services you select. Fees are billed in advance and are non-refundable except as expressly stated in our refund policy.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Payment Methods
              </h3>
              <p className="text-gray-700 mb-4">
                We accept payments through various methods including credit cards, debit cards, net banking, and digital wallets. You authorize us to charge your chosen payment method for all fees incurred.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Billing Cycle
              </h3>
              <p className="text-gray-700 mb-4">
                Subscriptions are billed monthly or annually depending on your plan. Your subscription will automatically renew unless you cancel it before the renewal date.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Taxes
              </h3>
              <p className="text-gray-700 mb-4">
                All fees are exclusive of applicable taxes. You are responsible for paying all applicable taxes, including GST, as required by Indian law.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Intellectual Property */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Intellectual Property
          </h2>

          <div className="prose prose-lg max-w-none">
            <p className="text-gray-700 mb-6">
              The Service and its original content, features, and functionality are and will remain the exclusive property of BillGenie Technologies Pvt Ltd and its licensors. The Service is protected by copyright, trademark, and other laws.
            </p>

            <p className="text-gray-700 mb-6">
              You retain ownership of the data and content you create using the Service. However, by using the Service, you grant us a limited license to use, store, and process your data to provide the Service.
            </p>

            <p className="text-gray-700">
              You may not reproduce, distribute, modify, or create derivative works of the Service without our prior written consent.
            </p>
          </div>
        </div>
      </section>

      {/* Termination */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Account Termination
          </h2>

          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Termination by You
              </h3>
              <p className="text-gray-700">
                You may terminate your account at any time by contacting our support team or using the account deletion feature in your settings. Upon termination, your right to use the Service will cease immediately.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Termination by Us
              </h3>
              <p className="text-gray-700">
                We may terminate or suspend your account immediately, without prior notice or liability, for any reason, including breach of these Terms. Upon termination, your right to use the Service will cease immediately.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Data Retention
              </h3>
              <p className="text-gray-700">
                After account termination, we will retain your data for a reasonable period as required by law or for legitimate business purposes. You can request data deletion subject to legal requirements.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Questions About Terms?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            If you have any questions about these Terms of Service, please contact us.
          </p>
          <div className="bg-white rounded-lg p-8 inline-block shadow-sm">
            <div className="text-left">
              <h3 className="font-semibold text-gray-900 mb-2">Legal Department</h3>
              <p className="text-gray-700 mb-4">
                Email: legal@billgenie.com<br />
                Phone: +91 98765 43210
              </p>
              <p className="text-sm text-gray-600">
                Address: BillGenie Technologies Pvt Ltd,<br />
                123 Business District, Mumbai, Maharashtra 400001, India
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Updates */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Terms Updates
          </h2>
          <div className="prose prose-lg max-w-none text-center">
            <p className="text-gray-700">
              We may update these Terms from time to time. We will notify you of any material changes by posting the new terms on this page and updating the "Last updated" date. Your continued use of the Service after such changes constitutes acceptance of the new terms.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
