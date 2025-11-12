const { body, validationResult } = require('express-validator')
const Customer = require('../models/Customer')

// Get all customers
const getAll = async (req, res) => {
  try {
    const businessId = req.user.businessId

    const customers = await Customer.find({ businessId }).sort({ name: 1 })

    res.json({
      customers
    })
  } catch (error) {
    console.error('Get customers error:', error)
    res.status(500).json({
      error: 'Internal server error',
      message: 'Failed to fetch customers',
      statusCode: 500
    })
  }
}

// Create a new customer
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
    const { name, phone, email, gstin, address, creditLimit } = req.body

    // Check if customer already exists
    const existingCustomer = await Customer.findOne({ businessId, phone })
    if (existingCustomer) {
      return res.status(409).json({
        error: 'Customer already exists',
        message: 'A customer with this phone number already exists',
        statusCode: 409
      })
    }

    // Create customer
    const customer = new Customer({
      businessId,
      name,
      phone,
      email,
      gstin,
      address,
      creditLimit: creditLimit || 0
    })

    await customer.save()

    res.status(201).json({
      message: 'Customer created successfully',
      customer
    })

  } catch (error) {
    console.error('Create customer error:', error)
    res.status(500).json({
      error: 'Internal server error',
      message: 'Failed to create customer',
      statusCode: 500
    })
  }
}

module.exports = {
  getAll,
  create
}
