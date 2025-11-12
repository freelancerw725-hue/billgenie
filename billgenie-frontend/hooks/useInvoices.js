import { useState, useEffect } from 'react'
import api from '../lib/api'

export const useInvoices = () => {
  const [invoices, setInvoices] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const fetchInvoices = async (filters = {}) => {
    setLoading(true)
    setError(null)
    try {
      const response = await api.get('/invoices', { params: filters })
      setInvoices(response.data.invoices)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const createInvoice = async (invoiceData) => {
    setLoading(true)
    setError(null)
    try {
      const response = await api.post('/invoices', invoiceData)
      setInvoices(prev => [response.data.invoice, ...prev])
      return response.data.invoice
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }

  const updateInvoice = async (id, invoiceData) => {
    setLoading(true)
    setError(null)
    try {
      const response = await api.put(`/invoices/${id}`, invoiceData)
      setInvoices(prev =>
        prev.map(invoice =>
          invoice._id === id ? response.data.invoice : invoice
        )
      )
      return response.data.invoice
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }

  const sendInvoiceViaWhatsApp = async (id) => {
    try {
      await api.post(`/invoices/${id}/send-whatsapp`)
    } catch (err) {
      setError(err.message)
      throw err
    }
  }

  return {
    invoices,
    loading,
    error,
    fetchInvoices,
    createInvoice,
    updateInvoice,
    sendInvoiceViaWhatsApp,
  }
}
