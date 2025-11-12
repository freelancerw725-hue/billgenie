const jwt = require('jsonwebtoken')
const User = require('../models/User')

/**
 * 🔐 Authenticate JWT Token
 */
const authenticate = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.replace('Bearer ', '')
    if (!token) {
      return res.status(401).json({
        error: 'Authentication required',
        message: 'No token provided',
        statusCode: 401
      })
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key')
    const user = await User.findById(decoded.id).select('-password')

    if (!user) {
      return res.status(401).json({
        error: 'Authentication failed',
        message: 'User not found',
        statusCode: 401
      })
    }

    if (!user.isActive) {
      return res.status(403).json({
        error: 'Account suspended',
        message: 'Your account has been suspended',
        statusCode: 403
      })
    }

    // Attach safe user data to request
    req.user = {
      id: user._id,
      businessId: user.businessId,
      name: user.name,
      phone: user.phone,
      role: user.role,
      locale: user.locale
    }

    next()
  } catch (error) {
    console.error('Authentication error:', error.message)

    const errorResponse = {
      JsonWebTokenError: {
        error: 'Invalid token',
        message: 'Authentication token is invalid',
        statusCode: 401
      },
      TokenExpiredError: {
        error: 'Token expired',
        message: 'Authentication token has expired',
        statusCode: 401
      }
    }

    res.status(errorResponse[error.name]?.statusCode || 500).json(
      errorResponse[error.name] || {
        error: 'Authentication error',
        message: 'Internal server error during authentication',
        statusCode: 500
      }
    )
  }
}

/**
 * 👑 Require specific role(s)
 * Auto-authenticates before checking role
 */
const requireRole = (...roles) => [
  authenticate,
  (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        error: 'Authentication required',
        message: 'Please authenticate first',
        statusCode: 401
      })
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        error: 'Insufficient permissions',
        message: 'You do not have permission to perform this action',
        statusCode: 403
      })
    }

    next()
  }
]

/**
 * 🔒 Check if user owns the resource or is admin
 */
const requireOwnership = (resourceField = 'userId') => [
  authenticate,
  (req, res, next) => {
    if (req.user.role === 'admin') return next()

    const resourceId = req.params.id || req.body[resourceField]
    if (!resourceId || resourceId.toString() !== req.user.id.toString()) {
      return res.status(403).json({
        error: 'Access denied',
        message: 'You can only access your own resources',
        statusCode: 403
      })
    }

    next()
  }
]

/**
 * 🏢 Verify business access
 */
const requireBusinessAccess = () => [
  authenticate,
  async (req, res, next) => {
    try {
      const businessId = req.params.businessId || req.body.businessId || req.user.businessId
      if (!businessId) {
        return res.status(400).json({
          error: 'Business ID required',
          message: 'Business ID is required for this operation',
          statusCode: 400
        })
      }

      if (req.user.businessId.toString() !== businessId.toString()) {
        return res.status(403).json({
          error: 'Access denied',
          message: 'You do not have access to this business',
          statusCode: 403
        })
      }

      next()
    } catch (error) {
      console.error('Business access check error:', error)
      res.status(500).json({
        error: 'Access check failed',
        message: 'Failed to verify business access',
        statusCode: 500
      })
    }
  }
]

/**
 * 💎 Check subscription feature
 */
const requireFeature = (feature) => [
  authenticate,
  async (req, res, next) => {
    try {
      const Business = require('../models/Business')
      const business = await Business.findById(req.user.businessId)

      if (!business) {
        return res.status(404).json({
          error: 'Business not found',
          message: 'Business account not found',
          statusCode: 404
        })
      }

      if (!business.hasFeature(feature)) {
        return res.status(403).json({
          error: 'Feature not available',
          message: `Your current plan does not include "${feature}" feature.`,
          statusCode: 403
        })
      }

      next()
    } catch (error) {
      console.error('Feature check error:', error)
      res.status(500).json({
        error: 'Feature check failed',
        message: 'Failed to verify feature access',
        statusCode: 500
      })
    }
  }
]

/**
 * 🧩 Optional authentication (for public routes)
 */
const optionalAuth = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.replace('Bearer ', '')
    if (token) {
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key')
      const user = await User.findById(decoded.id).select('-password')
      if (user && user.isActive) {
        req.user = {
          id: user._id,
          businessId: user.businessId,
          name: user.name,
          phone: user.phone,
          role: user.role,
          locale: user.locale
        }
      }
    }
    next()
  } catch {
    next() // Ignore errors (optional auth)
  }
}

module.exports = {
  authenticate,
  requireRole,
  requireOwnership,
  requireBusinessAccess,
  requireFeature,
  optionalAuth
}
