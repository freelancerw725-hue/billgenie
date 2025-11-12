const { body, validationResult, query } = require('express-validator')
const mongoose = require('mongoose')

const Invoice = require('../models/Invoice')
const Business = require('../models/Business')
const Customer = require('../models/Customer')
const { generatePDF } = require('../services/pdfService')
const { sendInvoiceNotification } = require('../services/notificationService')

// Get all invoices
const getAll = async (req, res) => {
  try {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return res.status(400).json({
        error: 'Validation failed',
        message: errors.array()[0].msg,
        statusCode: 400
      })
    }

    const {
      status,
      customerId,
      fromDate,
      toDate,
      branchId,
      page = 1,
      limit = 20
    } = req.query

    const businessId = req.user.businessId

    // Build filter
    const filter = { businessId }

    if (status) filter.status = status
    if (customerId) filter.customerId = new mongoose.Types.ObjectId(customerId)
    if (branchId) filter.branchId = new mongoose.Types.ObjectId(branchId)

    if (fromDate || toDate) {
      filter.createdAt = {}
      if (fromDate) filter.createdAt.$gte = new Date(fromDate)
      if (toDate) filter.createdAt.$lte = new Date(toDate)
    }

    const isDefaultQuery = !status && !customerId && !fromDate && !toDate && !branchId && page == 1 && limit == 20
    const cacheKey = isDefaultQuery ? `invoices:${businessId}:default` : null

    if (cacheKey && global.redisClient) {
      try {
        const cached = await global.redisClient.get(cacheKey)
        if (cached) {
          return res.json(JSON.parse(cached))
        }
      } catch (error) {
        console.error('Redis get error:', error)
      }
    }

    // Calculate pagination
    const skip = (page - 1) * limit

    // Get invoices with populated data
    const invoices = await Invoice
      .find(filter)
      .populate('customerId', 'name phone gstin')
      .populate('metadata.createdBy', 'name')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean()

    // Get total count for pagination
    const total = await Invoice.countDocuments(filter)

    if (cacheKey && global.redisClient) {
      try {
        await global.redisClient.setEx(cacheKey, 3600, JSON.stringify({
          invoices,
          pagination: {
            page: parseInt(page),
            limit: parseInt(limit),
            total,
            pages: Math.ceil(total / limit)
          }
        }))
      } catch (error) {
        console.error('Redis set error:', error)
      }
    }

    res.json({
      invoices,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit)
      }
    })

  } catch (error) {
    console.error('Get invoices error:', error)
    res.status(500).json({
      error: 'Internal server error',
      message: 'Failed to fetch invoices',
      statusCode: 500
    })
  }
}

// Create a new invoice
const create = async (req, res) => {
  try {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return res.status(400).json({
        error: 'Validation failed',
        message: errors.array()[0].msg,
        statusCode: 400
      })
    }

    const businessId = req.user.businessId
    const userId = req.user.id

    const {
      customerId,
      items,
      dueDate,
      notes,
      terms,
      locale = 'en'
    } = req.body

    // Check business limits
    const business = await Business.findById(businessId)
    if (!business) {
      return res.status(404).json({
        error: 'Business not found',
        message: 'Business account not found',
        statusCode: 404
      })
    }

    // Check subscription limits
    const invoiceCount = await Invoice.countDocuments({ businessId })
    if (!business.checkLimit('monthlyInvoices', invoiceCount)) {
      return res.status(403).json({
        error: 'Limit exceeded',
        message: 'Monthly invoice limit reached. Please upgrade your plan.',
        statusCode: 403
      })
    }

    // Fetch customer data to populate customer field
    const customer = await Customer.findOne({ _id: customerId, businessId })
    if (!customer) {
      return res.status(404).json({
        error: 'Customer not found',
        message: 'Customer not found or access denied',
        statusCode: 404
      })
    }

    // Create invoice
    const invoice = new Invoice({
      businessId,
      customerId,
      customer: {
        name: customer.name,
        phone: customer.phone,
        gstin: customer.gstin,
        address: customer.address
      },
      items,
      dueDate: new Date(dueDate),
      notes,
      terms,
      locale,
      metadata: {
        createdBy: userId
      }
    })

    // Calculate totals (handled in pre-save middleware)
    await invoice.save()

    // Populate customer data
    await invoice.populate('customerId', 'name phone gstin address')

    // Generate PDF (async)
    setImmediate(async () => {
      try {
        const pdfUrl = await generatePDF(invoice)
        invoice.metadata.pdfUrl = pdfUrl
        await invoice.save()
      } catch (error) {
        console.error('PDF generation error:', error)
      }
    })

    res.status(201).json({
      message: 'Invoice created successfully',
      invoice
    })

  } catch (error) {
    console.error('Create invoice error:', error)
    res.status(500).json({
      error: 'Internal server error',
      message: 'Failed to create invoice',
      statusCode: 500
    })
  }
}

// Get invoice by ID
const getById = async (req, res) => {
  try {
    const { id } = req.params
    const businessId = req.user.businessId
    const cacheKey = `invoice:${businessId}:${id}`

    if (global.redisClient) {
      try {
        const cached = await global.redisClient.get(cacheKey)
        if (cached) {
          return res.json(JSON.parse(cached))
        }
      } catch (error) {
        console.error('Redis get error:', error)
      }
    }

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        error: 'Invalid ID',
        message: 'Invoice ID is not valid',
        statusCode: 400
      })
    }

    const invoice = await Invoice
      .findOne({ _id: id, businessId })
      .populate('customerId', 'name phone gstin address')
      .populate('metadata.createdBy', 'name')

    if (!invoice) {
      return res.status(404).json({
        error: 'Invoice not found',
        message: 'Invoice not found or access denied',
        statusCode: 404
      })
    }

    if (global.redisClient) {
      try {
        await global.redisClient.setEx(cacheKey, 3600, JSON.stringify(invoice))
      } catch (error) {
        console.error('Redis set error:', error)
      }
    }

    res.json(invoice)

  } catch (error) {
    console.error('Get invoice error:', error)
    res.status(500).json({
      error: 'Internal server error',
      message: 'Failed to fetch invoice',
      statusCode: 500
    })
  }
}

// Update invoice
const update = async (req, res) => {
  try {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return res.status(400).json({
        error: 'Validation failed',
        message: errors.array()[0].msg,
        statusCode: 400
      })
    }

    const { id } = req.params
    const businessId = req.user.businessId
    const userId = req.user.id

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        error: 'Invalid ID',
        message: 'Invoice ID is not valid',
        statusCode: 400
      })
    }

    const updateData = req.body

    // Find and update invoice
    const invoice = await Invoice.findOne({ _id: id, businessId })

    if (!invoice) {
      return res.status(404).json({
        error: 'Invoice not found',
        message: 'Invoice not found or access denied',
        statusCode: 404
      })
    }

    // Track changes for revision history
    const changes = {}
    Object.keys(updateData).forEach(key => {
      if (JSON.stringify(invoice[key]) !== JSON.stringify(updateData[key])) {
        changes[key] = {
          from: invoice[key],
          to: updateData[key]
        }
      }
    })

    // Update invoice
    Object.assign(invoice, updateData)

    // Add revision
    if (Object.keys(changes).length > 0) {
      invoice.revisions.push({
        userId,
        changes,
        timestamp: new Date()
      })
    }

    await invoice.save()

    if (global.redisClient) {
      try {
        await global.redisClient.del(`invoice:${businessId}:${id}`)
      } catch (error) {
        console.error('Redis del error:', error)
      }
    }

    res.json({
      message: 'Invoice updated successfully',
      invoice
    })

  } catch (error) {
    console.error('Update invoice error:', error)
    res.status(500).json({
      error: 'Internal server error',
      message: 'Failed to update invoice',
      statusCode: 500
    })
  }
}

// Delete invoice
const deleteInvoice = async (req, res) => {
  try {
    const { id } = req.params
    const businessId = req.user.businessId

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        error: 'Invalid ID',
        message: 'Invoice ID is not valid',
        statusCode: 400
      })
    }

    const invoice = await Invoice.findOneAndDelete({ _id: id, businessId })

    if (!invoice) {
      return res.status(404).json({
        error: 'Invoice not found',
        message: 'Invoice not found or access denied',
        statusCode: 404
      })
    }

    if (global.redisClient) {
      try {
        await global.redisClient.del(`invoice:${businessId}:${id}`)
      } catch (error) {
        console.error('Redis del error:', error)
      }
    }

    res.json({
      message: 'Invoice deleted successfully'
    })

  } catch (error) {
    console.error('Delete invoice error:', error)
    res.status(500).json({
      error: 'Internal server error',
      message: 'Failed to delete invoice',
      statusCode: 500
    })
  }
}

// Send invoice via WhatsApp/email
const send = async (req, res) => {
  try {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return res.status(400).json({
        error: 'Validation failed',
        message: errors.array()[0].msg,
        statusCode: 400
      })
    }

    const { id } = req.params
    const { channel, message } = req.body
    const businessId = req.user.businessId

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        error: 'Invalid ID',
        message: 'Invoice ID is not valid',
        statusCode: 400
      })
    }

    const invoice = await Invoice
      .findOne({ _id: id, businessId })
      .populate('customerId', 'name phone email')

    if (!invoice) {
      return res.status(404).json({
        error: 'Invoice not found',
        message: 'Invoice not found or access denied',
        statusCode: 404
      })
    }

    // Send notification
    const result = await sendInvoiceNotification(invoice, channel, message)

    if (result.success) {
      // Update invoice status
      invoice.markAsSent()
      invoice.metadata[`${channel}Sent`] = true
      await invoice.save()

      res.json({
        message: `Invoice sent successfully via ${channel}`,
        result: result.data
      })
    } else {
      res.status(500).json({
        error: 'Sending failed',
        message: result.error,
        statusCode: 500
      })
    }

  } catch (error) {
    console.error('Send invoice error:', error)
    res.status(500).json({
      error: 'Internal server error',
      message: 'Failed to send invoice',
      statusCode: 500
    })
  }
}

// Get invoice PDF
const getPDF = async (req, res) => {
  try {
    const { id } = req.params
    const businessId = req.user.businessId

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        error: 'Invalid ID',
        message: 'Invoice ID is not valid',
        statusCode: 400
      })
    }

    const invoice = await Invoice
      .findOne({ _id: id, businessId })
      .populate('customerId', 'name phone gstin address')
      .populate('metadata.createdBy', 'name')

    if (!invoice) {
      return res.status(404).json({
        error: 'Invoice not found',
        message: 'Invoice not found or access denied',
        statusCode: 404
      })
    }

    // If PDF URL exists, redirect to it
    if (invoice.metadata.pdfUrl) {
      return res.redirect(invoice.metadata.pdfUrl)
    }

    // Generate PDF on the fly
    const pdfUrl = await generatePDF(invoice)
    invoice.metadata.pdfUrl = pdfUrl
    await invoice.save()

    res.redirect(pdfUrl)

  } catch (error) {
    console.error('Get PDF error:', error)
    res.status(500).json({
      error: 'Internal server error',
      message: 'Failed to generate PDF',
      statusCode: 500
    })
  }
}

module.exports = {
  getAll,
  create,
  getById,
  update,
  delete: deleteInvoice,
  send,
  getPDF
}
