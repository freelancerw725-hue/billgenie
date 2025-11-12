import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import { useTranslation } from 'react-i18next'
import Layout from '../components/Layout'
import { useAuth } from '../hooks/useAuth'
import {
  Download,
  Calendar,
  TrendingUp,
  DollarSign,
  FileText,
} from 'lucide-react'

export default function Reports() {
  const { user, loading: authLoading } = useAuth()
  const { t } = useTranslation()
  const router = useRouter()

  const [loading, setLoading] = useState(false)
  const [dateRange, setDateRange] = useState({
    from: new Date(new Date().getFullYear(), new Date().getMonth(), 1).toISOString().split('T')[0],
    to: new Date().toISOString().split('T')[0]
  })

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/auth/login')
      return
    }
  }, [user, authLoading, router])

  const handleExport = (reportType) => {
    setLoading(true)
    // Placeholder: Replace with actual export logic
    setTimeout(() => {
      alert(`${reportType} report exported successfully!`)
      setLoading(false)
    }, 2000)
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

  return (
    <Layout>
      <div className="p-6">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            {t('navigation.reports')}
          </h1>
          <p className="text-gray-600">
            Generate and export business reports
          </p>
        </div>

        {/* Date Range Filter */}
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 mb-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Select Date Range</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t('reports.fromDate')}
              </label>
              <input
                type="date"
                value={dateRange.from}
                onChange={(e) => setDateRange({ ...dateRange, from: e.target.value })}
                className="input"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t('reports.toDate')}
              </label>
              <input
                type="date"
                value={dateRange.to}
                onChange={(e) => setDateRange({ ...dateRange, to: e.target.value })}
                className="input"
              />
            </div>
          </div>
        </div>

        {/* Report Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center mb-4">
              <DollarSign className="h-8 w-8 text-green-600 mr-3" />
              <h3 className="text-lg font-semibold text-gray-900">
                {t('reports.sales')}
              </h3>
            </div>
            <p className="text-gray-600 mb-4">
              View sales performance and revenue trends
            </p>
            <button
              onClick={() => handleExport('Sales')}
              disabled={loading}
              className="btn-primary w-full flex items-center justify-center"
            >
              <Download className="h-4 w-4 mr-2" />
              {t('reports.export')}
            </button>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center mb-4">
              <TrendingUp className="h-8 w-8 text-blue-600 mr-3" />
              <h3 className="text-lg font-semibold text-gray-900">
                {t('reports.profitLoss')}
              </h3>
            </div>
            <p className="text-gray-600 mb-4">
              Analyze profit and loss statements
            </p>
            <button
              onClick={() => handleExport('Profit & Loss')}
              disabled={loading}
              className="btn-primary w-full flex items-center justify-center"
            >
              <Download className="h-4 w-4 mr-2" />
              {t('reports.export')}
            </button>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center mb-4">
              <FileText className="h-8 w-8 text-purple-600 mr-3" />
              <h3 className="text-lg font-semibold text-gray-900">
                {t('reports.balanceSheet')}
              </h3>
            </div>
            <p className="text-gray-600 mb-4">
              Generate balance sheet reports
            </p>
            <button
              onClick={() => handleExport('Balance Sheet')}
              disabled={loading}
              className="btn-primary w-full flex items-center justify-center"
            >
              <Download className="h-4 w-4 mr-2" />
              {t('reports.export')}
            </button>
          </div>
        </div>

        {/* Loading Overlay */}
        {loading && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600 mx-auto"></div>
              <p className="mt-4 text-gray-600">Generating report...</p>
            </div>
          </div>
        )}
      </div>
    </Layout>
  )
}
