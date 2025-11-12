import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import { useTranslation } from 'react-i18next'
import Layout from '../../components/Layout'
import { useAuth } from '../../hooks/useAuth'
import api from '../../lib/api'
import {
  ArrowLeft,
  Download,
  Printer,
  MessageCircle,
  Edit,
  Eye,
  FileText,
  Calendar,
  User,
  MapPin,
  Phone,
  Mail,
  Hash,
  DollarSign,
  Percent,
  Package,
} from 'lucide-react'

export default function InvoiceDetail() {
  const { user, loading: authLoading } = useAuth()
  const { t } = useTranslation()
  const router = useRouter()
  const { id } = router.query

  const [invoice, setInvoice] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/auth/login')
      return
    }
    if (id && user) {
      fetchInvoice()
    }
  }, [id, user, authLoading, router])

  const fetchInvoice = async () => {
    try {
      setLoading(true)
      const response = await api.get(`/invoices/${id}`)
      setInvoice(response.data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const [showPrintDialog, setShowPrintDialog] = useState(false)
  const [selectedPrinter, setSelectedPrinter] = useState('')
  const [availablePrinters, setAvailablePrinters] = useState([])

  const handlePrint = () => {
    // Check if browser supports print API
    if ('print' in navigator) {
      // Modern print API with printer selection
      setShowPrintDialog(true)
      // In a real implementation, you would enumerate printers here
      // For now, we'll simulate some printers
      setAvailablePrinters([
        'Default Printer',
        'HP LaserJet Pro',
        'Epson Inkjet',
        'PDF Printer',
        'Microsoft Print to PDF'
      ])
    } else {
      // Fallback to standard print dialog
      window.print()
    }
  }

  const handlePrintWithPrinter = () => {
    if (selectedPrinter) {
      // In a real implementation, you would send the printer selection to the server
      // For now, we'll just use the standard print dialog
      setShowPrintDialog(false)
      window.print()
    }
  }

  const handleDownload = async () => {
    try {
      const response = await api.get(`/invoices/${id}/pdf`, {
        responseType: 'blob'
      })
      const url = window.URL.createObjectURL(new Blob([response.data]))
      const link = document.createElement('a')
      link.href = url
      link.setAttribute('download', `invoice-${invoice.invoiceNo}.pdf`)
      document.body.appendChild(link)
      link.click()
      link.remove()
    } catch (error) {
      alert('Failed to download invoice')
    }
  }

  const handleSendWhatsApp = async () => {
    try {
      await api.post(`/invoices/${id}/send`, {
        channel: 'whatsapp'
      })
      alert('Invoice sent via WhatsApp successfully!')
    } catch (error) {
      alert('Failed to send invoice via WhatsApp')
    }
  }

  if (authLoading || loading) {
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

  if (!user || error) {
    return (
      <Layout>
        <div className="text-center py-12">
          <p className="text-red-600">{error || 'Failed to load invoice'}</p>
        </div>
      </Layout>
    )
  }

  if (!invoice) {
    return (
      <Layout>
        <div className="text-center py-12">
          <p className="text-gray-600">Invoice not found</p>
        </div>
      </Layout>
    )
  }

  return (
    <Layout>
      <div className="p-6 max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center">
            <button
              onClick={() => router.push('/invoices')}
              className="mr-4 p-2 rounded-lg hover:bg-gray-100"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Invoice {invoice.invoiceNo}
              </h1>
              <p className="text-gray-600">
                Created on {new Date(invoice.createdAt).toLocaleDateString()}
              </p>
            </div>
          </div>
          <div className="flex space-x-2">
            <button
              onClick={handlePrint}
              className="btn-secondary flex items-center"
            >
              <Printer className="h-4 w-4 mr-2" />
              Print
            </button>
            <button
              onClick={handleDownload}
              className="btn-secondary flex items-center"
            >
              <Download className="h-4 w-4 mr-2" />
              Download
            </button>
            <button
              onClick={handleSendWhatsApp}
              className="btn-primary flex items-center"
            >
              <MessageCircle className="h-4 w-4 mr-2" />
              Send WhatsApp
            </button>
          </div>
        </div>

        {/* Invoice Content */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 print:shadow-none print:border-none">
          {/* Invoice Header */}
          <div className="flex justify-between items-start mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">INVOICE</h2>
              <p className="text-gray-600">Invoice #{invoice.invoiceNo}</p>
            </div>
            <div className="text-right">
              <div className="text-sm text-gray-600">
                <p>Status: <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                  invoice.status === 'paid'
                    ? 'bg-green-100 text-green-800'
                    : invoice.status === 'pending'
                    ? 'bg-yellow-100 text-yellow-800'
                    : 'bg-red-100 text-red-800'
                }`}>
                  {invoice.status.toUpperCase()}
                </span></p>
                <p>Due Date: {new Date(invoice.dueDate).toLocaleDateString()}</p>
              </div>
            </div>
          </div>

          {/* Business and Customer Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">From</h3>
              <div className="text-sm text-gray-600">
                <p className="font-medium text-gray-900">Business Name</p>
                <p>Business Address</p>
                <p>Phone: Business Phone</p>
                <p>GSTIN: Business GSTIN</p>
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Bill To</h3>
              <div className="text-sm text-gray-600">
                <p className="font-medium text-gray-900">{invoice.customer?.name || 'Walk-in Customer'}</p>
                {invoice.customer?.address && (
                  <p>{invoice.customer.address.street}, {invoice.customer.address.city}, {invoice.customer.address.state} - {invoice.customer.address.pincode}</p>
                )}
                {invoice.customer?.phone && <p>Phone: {invoice.customer.phone}</p>}
                {invoice.customer?.gstin && <p>GSTIN: {invoice.customer.gstin}</p>}
              </div>
            </div>
          </div>

          {/* Items Table */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Items</h3>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Item</th>
                    <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">Qty</th>
                    <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">Rate</th>
                    <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">Tax</th>
                    <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">Amount</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {invoice.items.map((item, index) => (
                    <tr key={index}>
                      <td className="px-4 py-3 text-sm">
                        <div>
                          <p className="font-medium text-gray-900">{item.name}</p>
                          {item.description && <p className="text-gray-500 text-xs">{item.description}</p>}
                        </div>
                      </td>
                      <td className="px-4 py-3 text-sm text-right">{item.quantity}</td>
                      <td className="px-4 py-3 text-sm text-right">₹{item.unitPrice.toLocaleString()}</td>
                      <td className="px-4 py-3 text-sm text-right">{item.taxRate}%</td>
                      <td className="px-4 py-3 text-sm text-right">₹{item.total.toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Totals */}
          <div className="flex justify-end mb-8">
            <div className="w-64">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Subtotal:</span>
                  <span>₹{invoice.financials.subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Tax:</span>
                  <span>₹{invoice.financials.taxAmount.toLocaleString()}</span>
                </div>
                {invoice.financials.discount > 0 && (
                  <div className="flex justify-between text-sm">
                    <span>Discount:</span>
                    <span>-₹{invoice.financials.discount.toLocaleString()}</span>
                  </div>
                )}
                <div className="flex justify-between font-semibold text-lg border-t pt-2">
                  <span>Total:</span>
                  <span>₹{invoice.financials.total.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Notes */}
          {invoice.notes && (
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Notes</h3>
              <p className="text-sm text-gray-600">{invoice.notes}</p>
            </div>
          )}

          {/* Terms */}
          {invoice.terms && (
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Terms & Conditions</h3>
              <p className="text-sm text-gray-600">{invoice.terms}</p>
            </div>
          )}

          {/* Footer */}
          <div className="text-center text-sm text-gray-500 border-t pt-4">
            <p>Thank you for your business!</p>
          </div>
        </div>
      </div>

      {/* Print Dialog */}
      {showPrintDialog && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Select Printer</h3>
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Available Printers
                </label>
                <select
                  value={selectedPrinter}
                  onChange={(e) => setSelectedPrinter(e.target.value)}
                  className="input w-full"
                >
                  <option value="">Choose a printer...</option>
                  {availablePrinters.map((printer, index) => (
                    <option key={index} value={printer}>
                      {printer}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex justify-end space-x-3">
                <button
                  onClick={() => setShowPrintDialog(false)}
                  className="btn-secondary"
                >
                  Cancel
                </button>
                <button
                  onClick={handlePrintWithPrinter}
                  disabled={!selectedPrinter}
                  className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Print
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Print Styles */}
      <style jsx>{`
        @media print {
          .no-print {
            display: none !important;
          }
          body {
            font-size: 12px;
          }
          .print\\:shadow-none {
            box-shadow: none !important;
          }
          .print\\:border-none {
            border: none !important;
          }
        }
      `}</style>
    </Layout>
  )
}
