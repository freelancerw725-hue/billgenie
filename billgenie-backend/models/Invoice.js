const mongoose = require('mongoose')

const invoiceSchema = new mongoose.Schema({
  businessId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Business',
    required: true,
    index: true
  },
  branchId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Business.branches',
    index: true
  },
  invoiceNo: {
    type: String,
    unique: true,
    uppercase: true
  },
  invoiceType: {
    type: String,
    enum: ['sale', 'estimate', 'credit_note', 'debit_note'],
    default: 'sale'
  },
  customerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Customer',
    required: true,
    index: true
  },
  customer: {
    name: {
      type: String,
      required: true,
      trim: true
    },
    phone: {
      type: String,
      trim: true
    },
    gstin: {
      type: String,
      trim: true,
      uppercase: true
    },
    address: {
      street: String,
      city: String,
      state: String,
      pincode: String
    }
  },
  items: [{
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product'
    },
    name: {
      type: String,
      required: true,
      trim: true
    },
    sku: {
      type: String,
      trim: true
    },
    hsn: {
      type: String,
      trim: true
    },
    quantity: {
      type: Number,
      required: true,
      min: 0.01
    },
    unitPrice: {
      type: Number,
      required: true,
      min: 0
    },
    discount: {
      type: Number,
      default: 0,
      min: 0
    },
    taxRate: {
      type: Number,
      required: true,
      min: 0,
      max: 28
    },
    taxAmount: {
      type: Number,
      default: 0,
      min: 0
    },
    total: {
      type: Number,
      required: true,
      min: 0
    },
    description: {
      type: String,
      trim: true
    }
  }],
  financials: {
    subtotal: {
      type: Number,
      min: 0
    },
    discount: {
      type: Number,
      default: 0,
      min: 0
    },
    taxAmount: {
      type: Number,
      min: 0
    },
    total: {
      type: Number,
      min: 0
    }
  },
  payments: [{
    paymentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Payment'
    },
    amount: {
      type: Number,
      required: true,
      min: 0
    },
    method: {
      type: String,
      required: true,
      enum: ['cash', 'upi', 'card', 'bank_transfer', 'cheque']
    },
    reference: {
      type: String,
      trim: true
    },
    date: {
      type: Date,
      default: Date.now
    },
    status: {
      type: String,
      enum: ['pending', 'completed', 'failed'],
      default: 'completed'
    }
  }],
  status: {
    type: String,
    enum: ['draft', 'sent', 'paid', 'overdue', 'cancelled'],
    default: 'draft',
    index: true
  },
  dueDate: {
    type: Date,
    required: true
  },
  paymentLinks: {
    upi: {
      type: String,
      trim: true
    },
    razorpay: {
      type: String,
      trim: true
    },
    qrCode: {
      type: String,
      trim: true
    }
  },
  dates: {
    sentDate: Date,
    paidDate: Date,
    createdAt: {
      type: Date,
      default: Date.now
    },
    updatedAt: {
      type: Date,
      default: Date.now
    }
  },
  notes: {
    type: String,
    trim: true,
    maxlength: 500
  },
  terms: {
    type: String,
    trim: true,
    maxlength: 500
  },
  locale: {
    type: String,
    enum: ['en', 'hi', 'bho'],
    default: 'en'
  },
  metadata: {
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    pdfUrl: {
      type: String,
      trim: true
    },
    emailSent: {
      type: Boolean,
      default: false
    },
    whatsappSent: {
      type: Boolean,
      default: false
    },
    smsSent: {
      type: Boolean,
      default: false
    }
  },
  revisions: [{
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    changes: mongoose.Schema.Types.Mixed,
    timestamp: {
      type: Date,
      default: Date.now
    }
  }]
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
})

// Indexes for performance
invoiceSchema.index({ businessId: 1, invoiceNo: 1 }, { unique: true })
invoiceSchema.index({ businessId: 1, customerId: 1 })
invoiceSchema.index({ businessId: 1, status: 1 })
invoiceSchema.index({ businessId: 1, dueDate: 1 })
invoiceSchema.index({ businessId: 1, createdAt: -1 })
invoiceSchema.index({ 'customer.phone': 1 })

// Virtual for payment status
invoiceSchema.virtual('paymentStatus').get(function() {
  const totalPaid = this.payments
    .filter(p => p.status === 'completed')
    .reduce((sum, p) => sum + p.amount, 0)

  if (totalPaid === 0) return 'unpaid'
  if (totalPaid >= this.financials.total) return 'paid'
  return 'partial'
})

// Virtual for overdue status
invoiceSchema.virtual('isOverdue').get(function() {
  return this.status !== 'paid' && this.status !== 'cancelled' && new Date() > this.dueDate
})

// Virtual for days overdue
invoiceSchema.virtual('daysOverdue').get(function() {
  if (!this.isOverdue) return 0
  const diffTime = Math.abs(new Date() - this.dueDate)
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24))
})

// Instance method to calculate totals
invoiceSchema.methods.calculateTotals = function() {
  let subtotal = 0
  let taxAmount = 0

  this.items.forEach(item => {
    const itemTotal = (item.quantity * item.unitPrice) - item.discount
    const itemTax = (itemTotal * item.taxRate) / 100

    item.taxAmount = itemTax
    item.total = itemTotal + itemTax

    subtotal += itemTotal
    taxAmount += itemTax
  })

  this.financials.subtotal = subtotal
  this.financials.taxAmount = taxAmount
  this.financials.total = subtotal + taxAmount - this.financials.discount
}

// Instance method to generate invoice number
invoiceSchema.methods.generateInvoiceNo = async function() {
  const Business = mongoose.model('Business')
  const business = await Business.findById(this.businessId)

  if (!business) throw new Error('Business not found')

  const prefix = business.config.invoicePrefix || 'INV'
  const currentYear = new Date().getFullYear()
  const currentMonth = String(new Date().getMonth() + 1).padStart(2, '0')

  // Find the last invoice number for this business this month
  const lastInvoice = await this.constructor
    .findOne({
      businessId: this.businessId,
      invoiceNo: new RegExp(`^${prefix}-${currentYear}${currentMonth}`)
    })
    .sort({ invoiceNo: -1 })

  let sequence = 1
  if (lastInvoice) {
    const lastSequence = parseInt(lastInvoice.invoiceNo.split('-')[2])
    sequence = lastSequence + 1
  }

  this.invoiceNo = `${prefix}-${currentYear}${currentMonth}-${String(sequence).padStart(4, '0')}`
}

// Instance method to mark as sent
invoiceSchema.methods.markAsSent = function() {
  this.status = 'sent'
  this.dates.sentDate = new Date()
}

// Instance method to add payment
invoiceSchema.methods.addPayment = function(paymentData) {
  this.payments.push({
    paymentId: paymentData._id,
    amount: paymentData.amount,
    method: paymentData.method,
    reference: paymentData.reference,
    date: paymentData.date || new Date(),
    status: paymentData.status || 'completed'
  })

  // Update status if fully paid
  const totalPaid = this.payments
    .filter(p => p.status === 'completed')
    .reduce((sum, p) => sum + p.amount, 0)

  if (totalPaid >= this.financials.total) {
    this.status = 'paid'
    this.dates.paidDate = new Date()
  }
}

// Static method to get overdue invoices
invoiceSchema.statics.getOverdueInvoices = function(businessId, days = 0) {
  const cutoffDate = new Date()
  cutoffDate.setDate(cutoffDate.getDate() - days)

  return this.find({
    businessId,
    status: { $nin: ['paid', 'cancelled'] },
    dueDate: { $lt: cutoffDate }
  }).populate('customerId', 'name phone')
}

// Static method to get revenue stats
invoiceSchema.statics.getRevenueStats = async function(businessId, startDate, endDate) {
  const matchStage = {
    businessId: new mongoose.Types.ObjectId(businessId),
    status: 'paid',
    createdAt: {
      $gte: startDate,
      $lte: endDate
    }
  }

  return await this.aggregate([
    { $match: matchStage },
    {
      $group: {
        _id: {
          $dateToString: { format: '%Y-%m-%d', date: '$createdAt' }
        },
        revenue: { $sum: '$financials.total' },
        invoices: { $sum: 1 },
        tax: { $sum: '$financials.taxAmount' }
      }
    },
    { $sort: { '_id': 1 } }
  ])
}

// Pre-save middleware
invoiceSchema.pre('save', async function(next) {
  if (this.isNew) {
    // Generate invoice number if not provided
    if (!this.invoiceNo) {
      await this.generateInvoiceNo()
    }

    // Calculate totals
    this.calculateTotals()
  }

  this.dates.updatedAt = new Date()
  next()
})

// Post-save middleware to update business stats
invoiceSchema.post('save', async function(doc) {
  const Business = mongoose.model('Business')

  try {
    const stats = await Business.getStats(doc.businessId)
    await Business.findByIdAndUpdate(doc.businessId, { stats })
  } catch (error) {
    console.error('Error updating business stats:', error)
  }
})

module.exports = mongoose.model('Invoice', invoiceSchema)
