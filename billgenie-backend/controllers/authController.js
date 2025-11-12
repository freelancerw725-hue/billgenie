const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const { body, validationResult } = require('express-validator')
const User = require('../models/User')
const Business = require('../models/Business')
const { sendOTP, verifyOTP } = require('../services/otpService')

// Signup controller
const signup = async (req, res) => {
  try {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return res.status(400).json({
        error: 'Validation failed',
        message: errors.array()[0].msg,
        statusCode: 400
      })
    }

    const { name, email, password, phone, businessName, gstin, businessType } = req.body

    // Check if user already exists
    const existingUser = await User.findOne({ email })
    if (existingUser) {
      return res.status(409).json({
        error: 'User already exists',
        message: 'A user with this email already exists',
        statusCode: 409
      })
    }

    // Create business first
    const business = new Business({
      name: businessName,
      type: businessType || 'kirana',
      gstin,
      address: {
        city: 'Default City',
        state: 'Default State',
        pincode: '110001'
      },
      owner: {
        name,
        email,
        phone
      }
    })

    await business.save()

    // Hash password
    const salt = await bcrypt.genSalt(12)
    const hashedPassword = await bcrypt.hash(password, salt)

    // Create user
    const user = new User({
      name,
      email,
      password: hashedPassword,
      phone,
      businessId: business._id,
      role: 'admin'
    })

    await user.save()

    // Generate JWT token
    const token = jwt.sign(
      { id: user._id, businessId: business._id },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    )

    res.status(201).json({
      message: 'User registered successfully',
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      },
      business: {
        id: business._id,
        name: business.name,
        gstin: business.gstin
      },
      token
    })

  } catch (error) {
    console.error('Signup error:', error)
    res.status(500).json({
      error: 'Internal server error',
      message: 'Failed to register user',
      statusCode: 500
    })
  }
}

// Login controller
const login = async (req, res) => {
  try {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return res.status(400).json({
        error: 'Validation failed',
        message: errors.array()[0].msg,
        statusCode: 400
      })
    }

    const { email, password } = req.body

    // Find user
    const user = await User.findOne({ email }).populate('businessId', 'name gstin')
    if (!user) {
      return res.status(401).json({
        error: 'Invalid credentials',
        message: 'Invalid email or password',
        statusCode: 401
      })
    }

    // Check password
    const isPasswordValid = await bcrypt.compare(password, user.password)
    if (!isPasswordValid) {
      return res.status(401).json({
        error: 'Invalid credentials',
        message: 'Invalid email or password',
        statusCode: 401
      })
    }

    // Generate JWT token
    const token = jwt.sign(
      { id: user._id, businessId: user.businessId._id },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    )

    res.json({
      message: 'Login successful',
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      },
      business: {
        id: user.businessId._id,
        name: user.businessId.name,
        gstin: user.businessId.gstin
      },
      token
    })

  } catch (error) {
    console.error('Login error:', error)
    res.status(500).json({
      error: 'Internal server error',
      message: 'Failed to login',
      statusCode: 500
    })
  }
}

// Send OTP for password reset
const sendPasswordResetOTP = async (req, res) => {
  try {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return res.status(400).json({
        error: 'Validation failed',
        message: errors.array()[0].msg,
        statusCode: 400
      })
    }

    const { email } = req.body

    // Check if user exists
    const user = await User.findOne({ email })
    if (!user) {
      return res.status(404).json({
        error: 'User not found',
        message: 'No user found with this email',
        statusCode: 404
      })
    }

    // Send OTP
    const result = await sendOTP(email, 'password_reset')

    if (result.success) {
      res.json({
        message: 'OTP sent successfully',
        email: email
      })
    } else {
      res.status(500).json({
        error: 'OTP sending failed',
        message: result.error,
        statusCode: 500
      })
    }

  } catch (error) {
    console.error('Send password reset OTP error:', error)
    res.status(500).json({
      error: 'Internal server error',
      message: 'Failed to send OTP',
      statusCode: 500
    })
  }
}

// Reset password
const resetPassword = async (req, res) => {
  try {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return res.status(400).json({
        error: 'Validation failed',
        message: errors.array()[0].msg,
        statusCode: 400
      })
    }

    const { email, otp, newPassword } = req.body

    // Verify OTP
    const otpResult = await verifyOTP(email, otp, 'password_reset')
    if (!otpResult.success) {
      return res.status(400).json({
        error: 'Invalid OTP',
        message: otpResult.error,
        statusCode: 400
      })
    }

    // Find user
    const user = await User.findOne({ email })
    if (!user) {
      return res.status(404).json({
        error: 'User not found',
        message: 'No user found with this email',
        statusCode: 404
      })
    }

    // Hash new password
    const salt = await bcrypt.genSalt(12)
    const hashedPassword = await bcrypt.hash(newPassword, salt)

    // Update password
    user.password = hashedPassword
    await user.save()

    res.json({
      message: 'Password reset successfully'
    })

  } catch (error) {
    console.error('Reset password error:', error)
    res.status(500).json({
      error: 'Internal server error',
      message: 'Failed to reset password',
      statusCode: 500
    })
  }
}

// Send login OTP
const sendLoginOTP = async (req, res) => {
  try {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return res.status(400).json({
        error: 'Validation failed',
        message: errors.array()[0].msg,
        statusCode: 400
      })
    }

    const { phone } = req.body

    // Check if user exists
    const user = await User.findOne({ phone })
    if (!user) {
      return res.status(404).json({
        error: 'User not found',
        message: 'No user found with this phone number',
        statusCode: 404
      })
    }

    // Send OTP
    const result = await sendOTP(phone)

    // For development, always return success
    res.json({
      message: 'OTP sent successfully',
      phone: phone
    })

  } catch (error) {
    console.error('Send login OTP error:', error)
    res.status(500).json({
      error: 'Internal server error',
      message: 'Failed to send OTP',
      statusCode: 500
    })
  }
}

// Verify login OTP
const verifyLoginOTP = async (req, res) => {
  try {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return res.status(400).json({
        error: 'Validation failed',
        message: errors.array()[0].msg,
        statusCode: 400
      })
    }

    const { phone, otp } = req.body

    // Verify OTP
    const otpResult = await verifyOTP(phone, otp)
    if (!otpResult) {
      return res.status(400).json({
        error: 'Invalid OTP',
        statusCode: 400
      })
    }

    // Find user
    const user = await User.findOne({ phone }).populate('businessId', 'name gstin')
    if (!user) {
      return res.status(404).json({
        error: 'User not found',
        message: 'No user found with this phone number',
        statusCode: 404
      })
    }

    // Generate JWT token
    const token = jwt.sign(
      { id: user._id, businessId: user.businessId._id },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    )

    res.json({
      message: 'Login successful',
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      },
      business: {
        id: user.businessId._id,
        name: user.businessId.name,
        gstin: user.businessId.gstin
      },
      token
    })

  } catch (error) {
    console.error('Verify login OTP error:', error)
    res.status(500).json({
      error: 'Internal server error',
      message: 'Failed to verify OTP',
      statusCode: 500
    })
  }
}

// Get current user info
const getMe = async (req, res) => {
  try {
    // User info is already attached by auth middleware
    const user = await User.findById(req.user.id).populate('businessId', 'name gstin type')

    if (!user) {
      return res.status(404).json({
        error: 'User not found',
        message: 'User not found',
        statusCode: 404
      })
    }

    res.json({
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        businessId: user.businessId._id,
        business: {
          id: user.businessId._id,
          name: user.businessId.name,
          gstin: user.businessId.gstin,
          type: user.businessId.type
        }
      }
    })

  } catch (error) {
    console.error('Get me error:', error)
    res.status(500).json({
      error: 'Internal server error',
      message: 'Failed to get user info',
      statusCode: 500
    })
  }
}

module.exports = {
  signup,
  login,
  sendPasswordResetOTP,
  resetPassword,
  sendLoginOTP,
  verifyLoginOTP,
  getMe
}
