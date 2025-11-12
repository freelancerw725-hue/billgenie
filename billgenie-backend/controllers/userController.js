const { body, validationResult } = require('express-validator')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const User = require('../models/User')

// Get all users
const getAll = async (req, res) => {
  try {
    const businessId = req.user.businessId

    const users = await User.find({ businessId }).select('-password')

    res.json({
      users
    })
  } catch (error) {
    console.error('Get users error:', error)
    res.status(500).json({
      error: 'Internal server error',
      message: 'Failed to fetch users',
      statusCode: 500
    })
  }
}

// Create a new user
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
    const { name, email, password, phone, role = 'employee' } = req.body

    // Check if user already exists
    const existingUser = await User.findOne({ email })
    if (existingUser) {
      return res.status(409).json({
        error: 'User already exists',
        message: 'A user with this email already exists',
        statusCode: 409
      })
    }

    // Hash password
    const salt = await bcrypt.genSalt(12)
    const hashedPassword = await bcrypt.hash(password, salt)

    // Create user
    const user = new User({
      name,
      email,
      password: hashedPassword,
      phone,
      businessId,
      role
    })

    await user.save()

    // Return user without password
    const userResponse = user.toObject()
    delete userResponse.password

    res.status(201).json({
      message: 'User created successfully',
      user: userResponse
    })

  } catch (error) {
    console.error('Create user error:', error)
    res.status(500).json({
      error: 'Internal server error',
      message: 'Failed to create user',
      statusCode: 500
    })
  }
}

module.exports = {
  getAll,
  create
}
