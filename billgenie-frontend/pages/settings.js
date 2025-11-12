import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import { useTranslation } from 'react-i18next'
import Layout from '../components/Layout'
import { useAuth } from '../hooks/useAuth'
import {
  User,
  CreditCard,
  Globe,
  Bell,
  Shield,
} from 'lucide-react'

export default function Settings() {
  const { user, loading: authLoading } = useAuth()
  const { t, i18n } = useTranslation()
  const router = useRouter()

  const [activeTab, setActiveTab] = useState('business')
  const [businessInfo, setBusinessInfo] = useState({
    name: '',
    address: '',
    gstin: '',
    phone: '',
    email: ''
  })
  const [selectedLanguage, setSelectedLanguage] = useState('en')

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/auth/login')
      return
    }
    if (user) {
      // Load user/business data
      setBusinessInfo({
        name: user.businessName || '',
        address: user.address || '',
        gstin: user.gstin || '',
        phone: user.phone || '',
        email: user.email || ''
      })
      setSelectedLanguage(i18n.language)
    }
  }, [user, authLoading, router, i18n.language])

  const handleSaveBusinessInfo = () => {
    // Placeholder: Save business info
    alert('Business information saved successfully!')
  }

  const handleLanguageChange = (lang) => {
    setSelectedLanguage(lang)
    i18n.changeLanguage(lang)
  }

  if (authLoading) {
    return (
      <Layout>
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">{t('common.loading')}</p>
          </div>
        </div>
      </Layout>
    )
  }

  if (!user) {
    return null
  }

  const tabs = [
    { id: 'business', label: t('settings.businessInfo'), icon: User },
    { id: 'payment', label: t('settings.paymentGateway'), icon: CreditCard },
    { id: 'languages', label: t('settings.languages'), icon: Globe },
    { id: 'notifications', label: t('settings.notifications'), icon: Bell },
    { id: 'security', label: t('settings.security'), icon: Shield },
  ]

  return (
    <Layout>
      <div className="p-6">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            {t('navigation.settings')}
          </h1>
          <p className="text-gray-600">
            Manage your account and application settings
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              {tabs.map((tab) => {
                const Icon = tab.icon
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center ${
                      activeTab === tab.id
                        ? 'border-primary-500 text-primary-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    <Icon className="h-4 w-4 mr-2" />
                    {tab.label}
                  </button>
                )
              })}
            </nav>
          </div>

          <div className="p-6">
            {activeTab === 'business' && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  {t('settings.businessInfo')}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Business Name
                    </label>
                    <input
                      type="text"
                      value={businessInfo.name}
                      onChange={(e) => setBusinessInfo({ ...businessInfo, name: e.target.value })}
                      className="input"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      GSTIN
                    </label>
                    <input
                      type="text"
                      value={businessInfo.gstin}
                      onChange={(e) => setBusinessInfo({ ...businessInfo, gstin: e.target.value })}
                      className="input"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Address
                    </label>
                    <textarea
                      value={businessInfo.address}
                      onChange={(e) => setBusinessInfo({ ...businessInfo, address: e.target.value })}
                      rows={3}
                      className="input"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Phone
                    </label>
                    <input
                      type="tel"
                      value={businessInfo.phone}
                      onChange={(e) => setBusinessInfo({ ...businessInfo, phone: e.target.value })}
                      className="input"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      value={businessInfo.email}
                      onChange={(e) => setBusinessInfo({ ...businessInfo, email: e.target.value })}
                      className="input"
                    />
                  </div>
                </div>
                <div className="mt-6">
                  <button onClick={handleSaveBusinessInfo} className="btn-primary">
                    {t('common.save')}
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'payment' && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  {t('settings.paymentGateway')}
                </h3>
                <p className="text-gray-600 mb-4">
                  Configure your payment gateway settings for online payments.
                </p>
                <div className="text-center py-12">
                  <CreditCard className="mx-auto h-12 w-12 text-gray-400" />
                  <h3 className="mt-2 text-sm font-medium text-gray-900">Payment Gateway Setup</h3>
                  <p className="mt-1 text-sm text-gray-500">
                    Payment gateway configuration coming soon.
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'languages' && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  {t('settings.languages')}
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center">
                    <input
                      id="english"
                      name="language"
                      type="radio"
                      checked={selectedLanguage === 'en'}
                      onChange={() => handleLanguageChange('en')}
                      className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300"
                    />
                    <label htmlFor="english" className="ml-3 block text-sm font-medium text-gray-700">
                      {t('settings.english')}
                    </label>
                  </div>
                  <div className="flex items-center">
                    <input
                      id="hindi"
                      name="language"
                      type="radio"
                      checked={selectedLanguage === 'hi'}
                      onChange={() => handleLanguageChange('hi')}
                      className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300"
                    />
                    <label htmlFor="hindi" className="ml-3 block text-sm font-medium text-gray-700">
                      {t('settings.hindi')}
                    </label>
                  </div>
                  <div className="flex items-center">
                    <input
                      id="bhojpuri"
                      name="language"
                      type="radio"
                      checked={selectedLanguage === 'bho'}
                      onChange={() => handleLanguageChange('bho')}
                      className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300"
                    />
                    <label htmlFor="bhojpuri" className="ml-3 block text-sm font-medium text-gray-700">
                      {t('settings.bhojpuri')}
                    </label>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'notifications' && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  {t('settings.notifications')}
                </h3>
                <p className="text-gray-600 mb-4">
                  Manage your notification preferences.
                </p>
                <div className="text-center py-12">
                  <Bell className="mx-auto h-12 w-12 text-gray-400" />
                  <h3 className="mt-2 text-sm font-medium text-gray-900">Notification Settings</h3>
                  <p className="mt-1 text-sm text-gray-500">
                    Notification preferences coming soon.
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'security' && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  {t('settings.security')}
                </h3>
                <p className="text-gray-600 mb-4">
                  Manage your account security settings.
                </p>
                <div className="text-center py-12">
                  <Shield className="mx-auto h-12 w-12 text-gray-400" />
                  <h3 className="mt-2 text-sm font-medium text-gray-900">Security Settings</h3>
                  <p className="mt-1 text-sm text-gray-500">
                    Security settings coming soon.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  )
}
