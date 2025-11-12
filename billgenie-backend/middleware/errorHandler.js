const winston = require('winston')

/**
 * 🧠 Winston logger setup (with timestamps)
 */
const logger = winston.createLogger({
  level: 'error',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.json()
  ),
  transports: [new winston.transports.Console()]
})

/**
 * 🚨 Global error handler middleware
 */
const errorHandler = (error, req, res, next) => {
  let statusCode = error.statusCode || 500
  let message = error.message || 'Internal server error'
  let errorCode = error.errorCode || 'INTERNAL_ERROR'

  // Log the error
  logger.error('Error occurred', {
    message: error.message,
    stack: error.stack,
    route: req.originalUrl,
    method: req.method,
    ip: req.ip,
    userAgent: req.get('User-Agent'),
    user: req.user?.id || 'anonymous'
  })

  /**
   * 🧩 Mongoose Validation Error
   */
  if (error.name === 'ValidationError') {
    statusCode = 400
    errorCode = 'VALIDATION_ERROR'
    const errors = Object.values(error.errors).map(err => ({
      field: err.path,
      message: err.message,
      value: err.value
    }))
    return res.status(statusCode).json({ error: errorCode, message: 'Validation failed', statusCode, errors })
  }

  /**
   * 🧩 Mongoose Duplicate Key
   */
  if (error.code === 11000) {
    statusCode = 409
    errorCode = 'DUPLICATE_ERROR'
    const field = Object.keys(error.keyValue)[0]
    const value = error.keyValue[field]
    message = `${field} '${value}' already exists`
    return res.status(statusCode).json({ error: errorCode, message, statusCode, field, value })
  }

  /**
   * 🧩 Invalid ObjectId (CastError)
   */
  if (error.name === 'CastError') {
    statusCode = 400
    errorCode = 'CAST_ERROR'
    message = `Invalid ${error.path}: ${error.value}`
    return res.status(statusCode).json({ error: errorCode, message, statusCode })
  }

  /**
   * 🔐 JWT Errors
   */
  if (error.name === 'JsonWebTokenError') {
    statusCode = 401
    errorCode = 'INVALID_TOKEN'
    message = 'Invalid authentication token'
  }

  if (error.name === 'TokenExpiredError') {
    statusCode = 401
    errorCode = 'TOKEN_EXPIRED'
    message = 'Authentication token has expired'
  }

  /**
   * 🧰 Send Final Response
   */
  res.status(statusCode).json({
    success: false,
    error: errorCode,
    message,
    statusCode,
    ...(process.env.NODE_ENV === 'development' && { stack: error.stack })
  })
}

/**
 * ⚙️ Async handler wrapper (for try-catch-free routes)
 */
const asyncHandler = fn => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next)
}

/**
 * 💥 Custom App Error
 */
class AppError extends Error {
  constructor(message, statusCode = 500, errorCode = 'APP_ERROR') {
    super(message)
    this.statusCode = statusCode
    this.errorCode = errorCode
    this.isOperational = true
    Error.captureStackTrace(this, this.constructor)
  }
}

/**
 * 🕳️ 404 Not Found handler
 */
const notFound = (req, res, next) => {
  next(new AppError(`Route ${req.originalUrl} not found`, 404, 'NOT_FOUND'))
}

/**
 * 🧩 Development vs Production error formatters
 */
const developmentErrors = (err, req, res, next) => {
  res.status(err.statusCode || 500).json({
    success: false,
    error: err.errorCode || 'INTERNAL_ERROR',
    message: err.message,
    stack: err.stack
  })
}

const productionErrors = (err, req, res, next) => {
  if (err.isOperational) {
    res.status(err.statusCode || 500).json({
      success: false,
      error: err.errorCode || 'INTERNAL_ERROR',
      message: err.message
    })
  } else {
    logger.error('💣 Unhandled error:', err)
    res.status(500).json({
      success: false,
      error: 'INTERNAL_ERROR',
      message: 'Something went wrong'
    })
  }
}

module.exports = {
  errorHandler,
  asyncHandler,
  AppError,
  notFound,
  developmentErrors,
  productionErrors
}
