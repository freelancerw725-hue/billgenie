# BillGenie Backend

A robust Node.js/Express backend for the BillGenie SaaS platform, providing REST APIs for billing, inventory, and business management.

## 🚀 Features

- **Multi-tenant Architecture**: Secure business-level data isolation
- **Authentication & Authorization**: JWT-based auth with role management
- **Invoice Management**: Complete invoice lifecycle with GST compliance
- **Payment Integration**: Razorpay integration with webhooks
- **Notification System**: WhatsApp, SMS, and email notifications
- **PDF Generation**: Automated invoice PDF creation
- **Real-time Updates**: WebSocket support for live notifications
- **Rate Limiting**: Protection against abuse
- **Comprehensive Logging**: Winston-based logging system

## 🛠 Tech Stack

- **Runtime**: Node.js 18+
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Cache**: Redis
- **Authentication**: JWT
- **Validation**: Express Validator
- **PDF Generation**: PDFKit
- **Notifications**: Twilio, Fast2SMS, Meta WhatsApp API
- **Payments**: Razorpay
- **Logging**: Winston
- **Security**: Helmet, CORS, Rate Limiting

## 📁 Project Structure

```
billgenie-backend/
├── models/                 # Mongoose models
│   ├── User.js            # User model
│   ├── Business.js        # Business model
│   ├── Invoice.js         # Invoice model
│   └── ...
├── routes/                # API routes
│   ├── auth.js           # Authentication routes
│   ├── invoices.js       # Invoice management
│   └── ...
├── services/              # Business logic services
│   ├── otpService.js     # OTP handling
│   ├── pdfService.js     # PDF generation
│   ├── notificationService.js
│   └── ...
├── middleware/            # Express middleware
│   ├── auth.js           # Authentication middleware
│   ├── errorHandler.js   # Error handling
│   └── ...
├── utils/                # Utility functions
├── config/               # Configuration files
├── logs/                 # Application logs
├── temp/                 # Temporary files
├── index.js              # Application entry point
├── package.json
├── .env.example          # Environment variables template
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18 or higher
- MongoDB
- Redis (optional, for caching)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd billgenie-backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

4. **Start MongoDB and Redis**
   ```bash
   # MongoDB
   mongod

   # Redis (if using)
   redis-server
   ```

5. **Run the application**
   ```bash
   # Development
   npm run dev

   # Production
   npm start
   ```

The server will start on `http://localhost:3001`

## 📚 API Documentation

### Authentication Endpoints

#### POST /api/auth/signup
Register a new business and user account.

**Request Body:**
```json
{
  "businessName": "My Store",
  "ownerName": "John Doe",
  "phone": "9876543210",
  "email": "john@example.com",
  "password": "securepassword123",
  "gstin": "22AAAAA0000A1Z5",
  "businessType": "kirana"
}
```

#### POST /api/auth/login
Login with phone number and OTP.

**Request Body:**
```json
{
  "phone": "9876543210",
  "otp": "123456"
}
```

### Invoice Endpoints

#### GET /api/invoices
Get invoices with optional filters.

**Query Parameters:**
- `status`: draft, sent, paid, overdue, cancelled
- `customerId`: MongoDB ObjectId
- `fromDate`, `toDate`: ISO date strings
- `page`, `limit`: Pagination

#### POST /api/invoices
Create a new invoice.

**Request Body:**
```json
{
  "customerId": "60d5ecb74b24c72b8c8b4567",
  "items": [
    {
      "name": "Product A",
      "quantity": 2,
      "unitPrice": 100,
      "taxRate": 18
    }
  ],
  "dueDate": "2024-02-15T00:00:00.000Z",
  "notes": "Thank you for your business"
}
```

## 🔧 Configuration

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `NODE_ENV` | Environment mode | development |
| `PORT` | Server port | 3001 |
| `MONGODB_URI` | MongoDB connection string | mongodb://localhost:27017/billgenie |
| `REDIS_URL` | Redis connection URL | redis://localhost:6379 |
| `JWT_SECRET` | JWT signing secret | (required) |
| `WHATSAPP_ACCESS_TOKEN` | Meta WhatsApp API token | - |
| `RAZORPAY_KEY_ID` | Razorpay key ID | - |

See `.env.example` for complete configuration options.

## 🧪 Testing

```bash
# Run tests
npm test

# Run tests with coverage
npm run test:coverage
```

## 📊 Monitoring & Logging

- **Application Logs**: Stored in `logs/` directory
- **Error Tracking**: Winston logger with different log levels
- **Health Check**: GET `/health` endpoint
- **Metrics**: Prometheus-compatible metrics (future)

## 🔒 Security

- **Authentication**: JWT tokens with expiration
- **Authorization**: Role-based access control
- **Rate Limiting**: 100 requests per 15 minutes per IP
- **Input Validation**: Comprehensive validation using express-validator
- **CORS**: Configured for frontend origin
- **Helmet**: Security headers
- **Data Encryption**: Passwords hashed with bcrypt

## 🚀 Deployment

### Docker Deployment

```bash
# Build Docker image
docker build -t billgenie-backend .

# Run container
docker run -p 3001:3001 --env-file .env billgenie-backend
```

### PM2 Deployment

```bash
# Install PM2 globally
npm install -g pm2

# Start with PM2
pm2 start index.js --name billgenie-backend

# Save PM2 configuration
pm2 save
pm2 startup
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- Email: support@billgenie.com
- Documentation: [docs.billgenie.com](https://docs.billgenie.com)

## 🗺 Roadmap

- [ ] Real-time notifications with WebSockets
- [ ] Advanced analytics and reporting
- [ ] Multi-branch management
- [ ] Inventory management system
- [ ] API rate limiting per user/business
- [ ] Automated backup system
- [ ] Multi-language support for APIs
- [ ] Integration with accounting software
