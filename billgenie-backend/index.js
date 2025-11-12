require('dotenv').config()
const express = require('express')
const cors = require('cors')
const helmet = require('helmet')
const compression = require('compression')
const rateLimit = require('express-rate-limit')
const mongoose = require('mongoose')
const winston = require('winston')
const path = require('path')

// -----------------------------
// Import Middleware
// -----------------------------
const { errorHandler } = require('./middleware/errorHandler')
const { authenticate } = require('./middleware/auth')

// -----------------------------
// Import Routes (✅ must be before app.use())
// -----------------------------
const authRoutes = require('./routes/auth')
const userRoutes = require('./routes/user')
const invoiceRoutes = require('./routes/invoice')
const customerRoutes = require('./routes/customer')

// -----------------------------
// Initialize Express App
// -----------------------------
const app = express()
const PORT = process.env.PORT || 3001

// -----------------------------
// Winston Logger Configuration
// -----------------------------
const logger = winston.createLogger({
  level: 'info',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.errors({ stack: true }),
    winston.format.json()
  ),
  defaultMeta: { service: 'billgenie-backend' },
  transports: [
    new winston.transports.File({ filename: 'logs/error.log', level: 'error' }),
    new winston.transports.File({ filename: 'logs/combined.log' }),
  ],
})

if (process.env.NODE_ENV !== 'production') {
  logger.add(new winston.transports.Console({
    format: winston.format.simple(),
  }))
}

// -----------------------------
// Security Middleware
// -----------------------------
app.use(helmet({
  crossOriginResourcePolicy: { policy: 'cross-origin' },
}))

// -----------------------------
// CORS Configuration
// -----------------------------
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
}))

// -----------------------------
// Rate Limiting
// -----------------------------
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: {
    error: 'Too many requests from this IP, please try again later.',
    statusCode: 429,
  },
  standardHeaders: true,
  legacyHeaders: false,
})
app.use('/api/', limiter)

// -----------------------------
// Body Parser + Compression
// -----------------------------
app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ extended: true, limit: '10mb' }))
app.use(compression())

// -----------------------------
// Request Logging
// -----------------------------
app.use((req, res, next) => {
  logger.info(`${req.method} ${req.path}`, {
    ip: req.ip,
    userAgent: req.get('User-Agent'),
    body: req.method !== 'GET' ? req.body : undefined,
  })
  next()
})

// -----------------------------
// Health Check Route
// -----------------------------
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: process.env.NODE_ENV || 'development',
  })
})

// -----------------------------
// Welcome Route
// -----------------------------
app.get('/api/welcome', (req, res) => {
  logger.info(`Welcome endpoint accessed: ${req.method} ${req.path}`)
  res.status(200).json({
    message: 'Welcome to the BillGenie API!',
  })
})

// -----------------------------
// Static file serving for PDFs
// -----------------------------
app.use('/temp', express.static(path.join(__dirname, 'temp')))

// -----------------------------
// Main API Routes
// -----------------------------
app.use('/api/auth', authRoutes)
app.use('/api/users', authenticate, userRoutes)
app.use('/api/invoices', authenticate, invoiceRoutes)
app.use('/api/customers', authenticate, customerRoutes)

// -----------------------------
// 404 Fallback Route
// -----------------------------
app.use('*', (req, res) => {
  res.status(404).json({
    error: 'Route not found',
    message: `Cannot ${req.method} ${req.originalUrl}`,
    statusCode: 404,
  })
})

// -----------------------------
// Error Handler
// -----------------------------
app.use(errorHandler)

// -----------------------------
// MongoDB Connection
// -----------------------------
const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/billgenie'

    await mongoose.connect(mongoURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
    })

    logger.info('✅ MongoDB connected successfully')

    mongoose.connection.on('error', (err) => logger.error('MongoDB connection error:', err))
    mongoose.connection.on('disconnected', () => logger.warn('MongoDB disconnected'))
    mongoose.connection.on('reconnected', () => logger.info('MongoDB reconnected'))
  } catch (error) {
    logger.error('❌ MongoDB connection failed:', error)
    process.exit(1)
  }
}

// -----------------------------
// Redis Connection
// -----------------------------
const connectRedis = async () => {
  try {
    const redis = require('redis')
    const redisClient = redis.createClient({
      url: process.env.REDIS_URL || 'redis://localhost:6379',
    })

    redisClient.on('error', (err) => logger.error('Redis connection error:', err))
    redisClient.on('connect', () => logger.info('✅ Redis connected successfully'))

    await redisClient.connect()
    global.redisClient = redisClient
  } catch (error) {
    logger.error('⚠️ Redis connection failed:', error)
  }
}

// -----------------------------
// Graceful Shutdown
// -----------------------------
const gracefulShutdown = async (signal) => {
  logger.info(`Received ${signal}. Shutting down gracefully...`)
  try {
    await mongoose.connection.close()
    logger.info('MongoDB connection closed')

    if (global.redisClient) {
      await global.redisClient.quit()
      logger.info('Redis connection closed')
    }

    logger.info('Graceful shutdown complete')
    process.exit(0)
  } catch (error) {
    logger.error('Error during shutdown:', error)
    process.exit(1)
  }
}

process.on('SIGTERM', () => gracefulShutdown('SIGTERM'))
process.on('SIGINT', () => gracefulShutdown('SIGINT'))

// -----------------------------
// Start Server
// -----------------------------
const startServer = async () => {
  try {
    await connectDB()
    await connectRedis()

    app.listen(PORT, '127.0.0.1', () => {
      logger.info(`🚀 BillGenie Backend running at http://localhost:${PORT}`)
      logger.info(`Environment: ${process.env.NODE_ENV || 'development'}`)
    })
  } catch (error) {
    logger.error('❌ Failed to start server:', error)
    process.exit(1)
  }
}

// -----------------------------
// Global Error Listeners
// -----------------------------
process.on('uncaughtException', (error) => {
  logger.error('Uncaught Exception:', error)
  process.exit(1)
})

process.on('unhandledRejection', (reason, promise) => {
  logger.error('Unhandled Rejection:', reason)
  process.exit(1)
})

// -----------------------------
// Run Server
// -----------------------------
startServer()

module.exports = app
