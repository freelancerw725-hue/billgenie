const mongoose = require('mongoose')

const businessSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100
  },
  type: {
    type: String,
    enum: ['kirana', 'clinic', 'salon', 'coaching', 'wholesale', 'retail', 'restaurant', 'other'],
    default: 'kirana'
  },
  gstin: {
    type: String,
    trim: true,
    uppercase: true,
    match: [/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/, 'Please enter a valid GSTIN'],
    index: true,
    unique: true,
    sparse: true // Allow null values but enforce uniqueness when present
  },
  pan: {
    type: String,
    trim: true,
    uppercase: true,
    match: [/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/, 'Please enter a valid PAN'],
    index: true,
    unique: true,
    sparse: true
  },
  phone: {
    type: String,
    trim: true,
    match: [/^[6-9]\d{9}$/, 'Please enter a valid Indian mobile number']
  },
  email: {
    type: String,
    trim: true,
    lowercase: true,
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email']
  },
  address: {
    street: {
      type: String,
      trim: true,
      maxlength: 200
    },
    city: {
      type: String,
      required: true,
      trim: true,
      maxlength: 50
    },
    state: {
      type: String,
      required: true,
      trim: true,
      maxlength: 50
    },
    pincode: {
      type: String,
      required: true,
      trim: true,
      match: [/^[1-9][0-9]{5}$/, 'Please enter a valid Indian pincode']
    },
    country: {
      type: String,
      default: 'India',
      trim: true
    }
  },
  config: {
    currency: {
      type: String,
      default: 'INR',
      enum: ['INR']
    },
    timezone: {
      type: String,
      default: 'Asia/Kolkata'
    },
    fiscalYearStart: {
      type: String,
      default: '01-04', // April 1st
      match: [/^(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/, 'Format: MM-DD']
    },
    invoicePrefix: {
      type: String,
      default: 'INV',
      maxlength: 10,
      uppercase: true
    },
    taxSettings: {
      gstEnabled: {
        type: Boolean,
        default: true
      },
      defaultTaxRate: {
        type: Number,
        default: 18,
        min: 0,
        max: 28
      },
      hsnRequired: {
        type: Boolean,
        default: true
      }
    },
    invoiceTemplate: {
      type: String,
      default: 'default',
      enum: ['default', 'minimal', 'detailed']
    },
    paymentMethods: [{
      type: String,
      enum: ['cash', 'upi', 'card', 'bank_transfer', 'cheque']
    }]
  },
  subscription: {
    plan: {
      type: String,
      enum: ['free', 'starter', 'growth', 'business', 'enterprise'],
      default: 'free'
    },
    status: {
      type: String,
      enum: ['active', 'inactive', 'cancelled', 'suspended'],
      default: 'active'
    },
    startDate: {
      type: Date,
      default: Date.now
    },
    endDate: {
      type: Date
    },
    features: [{
      type: String,
      enum: [
        'unlimited_invoices',
        'inventory_management',
        'multi_branch',
        'gst_reports',
        'payment_gateway',
        'whatsapp_automation',
        'api_access',
        'reseller_tools',
        'white_label',
        'advanced_reports',
        'priority_support'
      ]
    }],
    limits: {
      monthlyInvoices: {
        type: Number,
        default: 50
      },
      users: {
        type: Number,
        default: 1
      },
      branches: {
        type: Number,
        default: 1
      },
      storageGB: {
        type: Number,
        default: 1
      }
    }
  },
  branches: [{
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 50
    },
    address: {
      street: String,
      city: String,
      state: String,
      pincode: String
    },
    manager: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    isActive: {
      type: Boolean,
      default: true
    },
    createdAt: {
      type: Date,
      default: Date.now
    }
  }],
  stats: {
    totalInvoices: {
      type: Number,
      default: 0
    },
    totalRevenue: {
      type: Number,
      default: 0
    },
    activeCustomers: {
      type: Number,
      default: 0
    },
    lastInvoiceDate: Date
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
})

// Indexes for performance
businessSchema.index({ 'subscription.status': 1 })
businessSchema.index({ 'subscription.plan': 1 })
businessSchema.index({ createdAt: -1 })

// Virtual for subscription status
businessSchema.virtual('isSubscriptionActive').get(function() {
  return this.subscription.status === 'active' &&
         (!this.subscription.endDate || this.subscription.endDate > new Date())
})

// Virtual for business address string
businessSchema.virtual('fullAddress').get(function() {
  const addr = this.address
  return `${addr.street || ''}, ${addr.city}, ${addr.state} - ${addr.pincode}, ${addr.country}`
})

// Instance method to check feature access
businessSchema.methods.hasFeature = function(feature) {
  return this.subscription.features.includes(feature)
}

// Instance method to check limits
businessSchema.methods.checkLimit = function(type, currentCount) {
  const limits = this.subscription.limits
  const limit = limits[type]
  return limit ? currentCount < limit : true
}

// Static method to get business stats
businessSchema.statics.getStats = async function(businessId) {
  const stats = await this.aggregate([
    { $match: { _id: new mongoose.Types.ObjectId(businessId) } },
    {
      $lookup: {
        from: 'invoices',
        localField: '_id',
        foreignField: 'businessId',
        as: 'invoices'
      }
    },
    {
      $lookup: {
        from: 'customers',
        localField: '_id',
        foreignField: 'businessId',
        as: 'customers'
      }
    },
    {
      $project: {
        totalInvoices: { $size: '$invoices' },
        totalRevenue: { $sum: '$invoices.total' },
        activeCustomers: { $size: '$customers' },
        lastInvoiceDate: { $max: '$invoices.createdAt' }
      }
    }
  ])

  return stats[0] || {
    totalInvoices: 0,
    totalRevenue: 0,
    activeCustomers: 0,
    lastInvoiceDate: null
  }
}

// Pre-save middleware to update stats
businessSchema.pre('save', async function(next) {
  if (this.isNew) {
    // Set default payment methods
    if (!this.config.paymentMethods || this.config.paymentMethods.length === 0) {
      this.config.paymentMethods = ['cash', 'upi']
    }

    // Set default features based on plan
    if (!this.subscription.features || this.subscription.features.length === 0) {
      const defaultFeatures = {
        free: [],
        starter: ['unlimited_invoices', 'inventory_management', 'whatsapp_automation'],
        growth: ['unlimited_invoices', 'inventory_management', 'multi_branch', 'gst_reports', 'payment_gateway', 'whatsapp_automation'],
        business: ['unlimited_invoices', 'inventory_management', 'multi_branch', 'gst_reports', 'payment_gateway', 'whatsapp_automation', 'api_access', 'reseller_tools', 'advanced_reports'],
        enterprise: ['unlimited_invoices', 'inventory_management', 'multi_branch', 'gst_reports', 'payment_gateway', 'whatsapp_automation', 'api_access', 'reseller_tools', 'white_label', 'advanced_reports', 'priority_support']
      }
      this.subscription.features = defaultFeatures[this.subscription.plan] || []
    }
  }

  next()
})

module.exports = mongoose.model('Business', businessSchema)
