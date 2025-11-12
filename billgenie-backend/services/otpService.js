const crypto = require('crypto')
const twilio = require('twilio')

// In-memory OTP store (use Redis in production)
const otpStore = new Map()

// OTP configuration
const OTP_CONFIG = {
  length: 6,
  expiry: 5 * 60 * 1000, // 5 minutes
  maxAttempts: 3
}

// Twilio configuration (if using Twilio)
const twilioClient = process.env.TWILIO_ACCOUNT_SID ?
  twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN) : null

/**
 * Generate a random OTP
 */
const generateOTP = () => {
  return crypto.randomInt(100000, 999999).toString()
}

/**
 * Store OTP with expiry
 */
const storeOTP = (phone, otp) => {
  const expiry = Date.now() + OTP_CONFIG.expiry
  otpStore.set(phone, {
    otp,
    expiry,
    attempts: 0
  })

  // Clean up expired OTPs
  setTimeout(() => {
    otpStore.delete(phone)
  }, OTP_CONFIG.expiry)
}

/**
 * Send OTP via SMS (using Twilio or mock)
 */
const sendOTPViaSMS = async (phone, otp) => {
  try {
    if (twilioClient) {
      // Production: Send via Twilio
      await twilioClient.messages.create({
        body: `Your BillGenie verification code is: ${otp}. Valid for 5 minutes.`,
        from: process.env.TWILIO_PHONE_NUMBER,
        to: `+91${phone}`
      })
    } else {
      // Development: Log OTP to console
      console.log(`📱 OTP for ${phone}: ${otp}`)
    }

    return true
  } catch (error) {
    console.error('SMS sending error:', error)
    return false
  }
}

/**
 * Send OTP to phone number
 */
const sendOTP = async (phone) => {
  try {
    // Clean phone number (remove +91 if present)
    const cleanPhone = phone.replace(/^\+91/, '')

    // Generate OTP
    const otp = generateOTP()

    // Store OTP
    storeOTP(cleanPhone, otp)

    // Send via SMS
    const sent = await sendOTPViaSMS(cleanPhone, otp)

    return true // Always return true for development
  } catch (error) {
    console.error('Send OTP error:', error)
    return false
  }
}

/**
 * Verify OTP
 */
const verifyOTP = async (phone, inputOTP) => {
  try {
    // Clean phone number
    const cleanPhone = phone.replace(/^\+91/, '')

    // Get stored OTP data
    const otpData = otpStore.get(cleanPhone)

    if (!otpData) {
      return false // OTP not found or expired
    }

    // Check expiry
    if (Date.now() > otpData.expiry) {
      otpStore.delete(cleanPhone)
      return false
    }

    // Check attempts
    if (otpData.attempts >= OTP_CONFIG.maxAttempts) {
      otpStore.delete(cleanPhone)
      return false
    }

    // Increment attempts
    otpData.attempts++

    // Verify OTP
    if (otpData.otp === inputOTP) {
      // Success - remove OTP
      otpStore.delete(cleanPhone)
      return true
    }

    return false
  } catch (error) {
    console.error('Verify OTP error:', error)
    return false
  }
}

/**
 * Resend OTP (with rate limiting)
 */
const resendOTP = async (phone) => {
  try {
    const cleanPhone = phone.replace(/^\+91/, '')

    // Check if recent OTP exists
    const existingOTP = otpStore.get(cleanPhone)
    if (existingOTP && Date.now() - (existingOTP.expiry - OTP_CONFIG.expiry) < 60000) {
      // Less than 1 minute since last OTP
      return { success: false, message: 'Please wait before requesting another OTP' }
    }

    // Send new OTP
    const sent = await sendOTP(cleanPhone)

    if (sent) {
      return { success: true, message: 'OTP sent successfully' }
    } else {
      return { success: false, message: 'Failed to send OTP' }
    }
  } catch (error) {
    console.error('Resend OTP error:', error)
    return { success: false, message: 'Internal error' }
  }
}

/**
 * Get OTP status (for debugging)
 */
const getOTPStatus = (phone) => {
  const cleanPhone = phone.replace(/^\+91/, '')
  const otpData = otpStore.get(cleanPhone)

  if (!otpData) {
    return { exists: false }
  }

  return {
    exists: true,
    expiry: new Date(otpData.expiry),
    attempts: otpData.attempts,
    expired: Date.now() > otpData.expiry
  }
}

/**
 * Clear OTP (for testing)
 */
const clearOTP = (phone) => {
  const cleanPhone = phone.replace(/^\+91/, '')
  otpStore.delete(cleanPhone)
}

module.exports = {
  sendOTP,
  verifyOTP,
  resendOTP,
  getOTPStatus,
  clearOTP
}
