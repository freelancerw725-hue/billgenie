import { useEffect } from 'react'
import { useRouter } from 'next/router'
import { useTranslation } from 'react-i18next'
import Layout from '../components/Layout'
import DashboardCard from '../components/DashboardCard'
import { useAuth } from '../hooks/useAuth'
import { useInvoices } from '../hooks/useInvoices'
import {
  DollarSign,
  FileText,
  AlertTriangle,
  TrendingUp,
  Plus,
} from 'lucide-react'

export default function Dashboard() {
  const { user, loading: authLoading } = useAuth()
  const { invoices, loading: invoicesLoading, fetchInvoices } = useInvoices()
  const { t } = useTranslation()
  const router = useRouter()

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/auth/login')
      return
    }
    if (user) {
      fetchInvoices()
    }
  }, [user, authLoading, router])

  if (authLoading || invoicesLoading) {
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

  // Calculate dashboard metrics
  const todaySales = invoices
    .filter(invoice => {
      const today = new Date().toDateString()
      return new Date(invoice.createdAt).toDateString() === today
    })
    .reduce((sum, invoice) => sum + invoice.total, 0)

  const dueInvoices = invoices.filter(invoice => invoice.status === 'pending').length
  const lowStockItems = 0 // TODO: Implement inventory tracking

  const recentInvoices = invoices.slice(0, 5)

  return (
    <Layout>
      <div className="p-6">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            {t('dashboard.title')}
          </h1>
          <p className="text-gray-600">
            {t('dashboard.welcomeMessage', { name: user.name })}
          </p>
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            {t('dashboard.quickActions')}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <button
              onClick={() => router.push('/invoices/new')}
              className="flex items-center justify-center p-4 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
            >
              <Plus className="h-5 w-5 mr-2" />
              {t('dashboard.newInvoice')}
            </button>
            <button
              onClick={() => router.push('/products')}
              className="flex items-center justify-center p-4 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <FileText className="h-5 w-5 mr-2" />
              {t('dashboard.addProduct')}
            </button>
            <button
              onClick={() => router.push('/customers')}
              className="flex items-center justify-center p-4 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <FileText className="h-5 w-5 mr-2" />
              {t('dashboard.addCustomer')}
            </button>
            <button
              onClick={() => router.push('/reports')}
              className="flex items-center justify-center p-4 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <TrendingUp className="h-5 w-5 mr-2" />
              {t('dashboard.viewReports')}
            </button>
          </div>
        </div>

        {/* Dashboard Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <DashboardCard
            title={t('dashboard.todaySales')}
            value={`₹${todaySales.toLocaleString()}`}
            icon={DollarSign}
            color="green"
            trend={{ value: '12%', label: t('dashboard.fromYesterday'), positive: true }}
          />
          <DashboardCard
            title={t('dashboard.dueInvoices')}
            value={dueInvoices}
            icon={FileText}
            color="yellow"
          />
          <DashboardCard
            title={t('dashboard.lowStock')}
            value={lowStockItems}
            icon={AlertTriangle}
            color="red"
          />
          <DashboardCard
            title={t('dashboard.totalInvoices')}
            value={invoices.length}
            icon={FileText}
            color="blue"
            trend={{ value: '8%', label: t('dashboard.thisMonth'), positive: true }}
          />
        </div>

        {/* Recent Invoices */}
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            {t('dashboard.recentInvoices')}
          </h3>
          {recentInvoices.length > 0 ? (
            <div className="space-y-4">
              {recentInvoices.map((invoice) => (
                <div key={invoice._id} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-b-0">
                  <div>
                    <p className="font-medium text-gray-900">
                      {t('invoice.invoiceNo')}: {invoice.invoiceNo}
                    </p>
                    <p className="text-sm text-gray-600">
                      {invoice.customer?.name || 'Walk-in Customer'}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gray-900">
                      ₹{Number(invoice.total).toLocaleString()}
                    </p>
                    <p className={`text-sm ${
                      invoice.status === 'paid' ? 'text-green-600' :
                      invoice.status === 'pending' ? 'text-yellow-600' : 'text-red-600'
                    }`}>
                      {t(`invoice.${invoice.status}`)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 text-center py-8">
              {t('dashboard.noInvoices')}
            </p>
          )}
        </div>
      </div>
    </Layout>
  )
}
