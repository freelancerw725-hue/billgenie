const mongoose = require('mongoose')

const customerSchema = new mongoose.Schema({
  businessId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Business',
    required: true,
    index: true
  },
  name: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100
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
  gstin: {
    type: String,
    trim: true,
    uppercase: true,
    match: [/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/, 'Please enter a valid GSTIN'],
    sparse: true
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
  creditLimit: {
    type: Number,
    default: 0,
    min: 0
  },
  outstandingAmount: {
    type: Number,
    default: 0,
    min: 0
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
})

// Indexes for performance
customerSchema.index({ businessId: 1, phone: 1 }, { unique: true, sparse: true })
customerSchema.index({ businessId: 1, gstin: 1 }, { unique: true, sparse: true })
customerSchema.index({ businessId: 1, name: 1 })
customerSchema.index({ businessId: 1, createdAt: -1 })

// Virtual for full address
customerSchema.virtual('fullAddress').get(function() {
  const addr = this.address
  return `${addr.street || ''}, ${addr.city}, ${addr.state} - ${addr.pincode}, ${addr.country}`
})

// Instance method to update outstanding amount
customerSchema.methods.updateOutstanding = async function(amount) {
  this.outstandingAmount = amount
  await this.save()
}

module.exports = mongoose.model('Customer', customerSchema)
