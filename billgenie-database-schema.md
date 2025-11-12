# BillGenie Database Schema & ERD

## Database Overview

**Primary Database**: MongoDB (Document-based, flexible schema for multi-tenant SaaS)
**Cache**: Redis (Sessions, API cache, job queues)
**Search**: ElasticSearch (Full-text search, analytics)

## Core Collections Schema

### 1. Users Collection
```javascript
{
  _id: ObjectId,
  businessId: ObjectId, // Multi-tenant isolation
  name: String,
  phone: String, // Primary identifier (+91XXXXXXXXXX)
  email: String,
  password: String, // Hashed with bcrypt
  role: String, // 'admin', 'manager', 'cashier'
  locale: String, // 'en', 'hi', 'bho'
  isActive: Boolean,
  lastLogin: Date,
  createdAt: Date,
  updatedAt: Date,

  // Profile information
  avatar: String, // URL to profile picture
  preferences: {
    theme: String, // 'light', 'dark'
    notifications: {
      email: Boolean,
      sms: Boolean,
      whatsapp: Boolean
    },
    language: String
  }
}
```

### 2. Businesses Collection
```javascript
{
  _id: ObjectId,
  name: String,
  type: String, // 'kirana', 'clinic', 'salon', 'coaching', 'wholesale'
  gstin: String, // GST identification number
  pan: String, // PAN number

  // Contact information
  phone: String,
  email: String,
  address: {
    street: String,
    city: String,
    state: String,
    pincode: String,
    country: String // Default: 'India'
  },

  // Business configuration
  config: {
    currency: String, // Default: 'INR'
    timezone: String, // Default: 'Asia/Kolkata'
    fiscalYearStart: String, // '01-04' (April 1st)
    invoicePrefix: String, // 'INV', 'BILL', etc.
    taxSettings: {
      gstEnabled: Boolean,
      defaultTaxRate: Number, // 18% for services, 5/12/18/28% for goods
      hsnRequired: Boolean
    },
    invoiceTemplate: String, // Template ID
    paymentMethods: [String], // ['cash', 'upi', 'card', 'bank_transfer']
  },

  // Subscription & billing
  subscription: {
    plan: String, // 'free', 'starter', 'growth', 'business'
    status: String, // 'active', 'inactive', 'cancelled'
    startDate: Date,
    endDate: Date,
    features: [String] // Enabled features
  },

  // Multi-branch support
  branches: [{
    _id: ObjectId,
    name: String,
    address: {
      street: String,
      city: String,
      state: String,
      pincode: String
    },
    manager: ObjectId, // User ID
    isActive: Boolean
  }],

  createdAt: Date,
  updatedAt: Date
}
```

### 3. Products Collection
```javascript
{
  _id: ObjectId,
  businessId: ObjectId,

  // Basic information
  name: String,
  description: String,
  sku: String, // Stock Keeping Unit
  hsn: String, // HSN/SAC code for GST
  barcode: String, // For scanning

  // Pricing & tax
  price: Number, // Base price
  costPrice: Number, // Purchase cost
  taxRate: Number, // GST rate (0, 5, 12, 18, 28)
  taxType: String, // 'inclusive', 'exclusive'

  // Inventory
  stock: Number, // Current stock quantity
  minStock: Number, // Minimum stock alert threshold
  maxStock: Number, // Maximum stock capacity

  // Batch & expiry (for perishable goods)
  batchDetails: [{
    batchNo: String,
    manufacturingDate: Date,
    expiryDate: Date,
    quantity: Number,
    purchasePrice: Number,
    supplier: String
  }],

  // Categories & tags
  category: String,
  subCategory: String,
  tags: [String],

  // Additional attributes
  unit: String, // 'pcs', 'kg', 'litre', 'box', etc.
  weight: Number, // For shipping calculations
  dimensions: {
    length: Number,
    width: Number,
    height: Number,
    unit: String // 'cm', 'inch'
  },

  // Status & metadata
  isActive: Boolean,
  isService: Boolean, // For service-based businesses
  images: [String], // Array of image URLs

  createdAt: Date,
  updatedAt: Date,
  createdBy: ObjectId // User ID
}
```

### 4. Invoices Collection
```javascript
{
  _id: ObjectId,
  businessId: ObjectId,
  branchId: ObjectId, // For multi-branch businesses

  // Invoice identification
  invoiceNo: String, // Auto-generated: INV-2024-001
  invoiceType: String, // 'sale', 'estimate', 'credit_note', 'debit_note'

  // Parties involved
  customerId: ObjectId,
  customer: { // Embedded for performance
    name: String,
    phone: String,
    gstin: String,
    address: Object
  },

  // Invoice items
  items: [{
    productId: ObjectId,
    name: String, // Product name at time of invoice
    sku: String,
    hsn: String,
    quantity: Number,
    unitPrice: Number,
    discount: Number, // Per item discount
    taxRate: Number,
    taxAmount: Number,
    total: Number, // (quantity * unitPrice - discount) + tax
    description: String // Additional notes
  }],

  // Financial calculations
  subtotal: Number, // Sum of item totals before tax
  discount: Number, // Overall invoice discount
  taxAmount: Number, // Total GST
  total: Number, // Final amount

  // Payment information
  payments: [{
    paymentId: ObjectId,
    amount: Number,
    method: String, // 'cash', 'upi', 'card', 'bank_transfer'
    reference: String, // Transaction ID
    date: Date,
    status: String // 'pending', 'completed', 'failed'
  }],

  // Status & workflow
  status: String, // 'draft', 'sent', 'paid', 'overdue', 'cancelled'
  dueDate: Date,
  sentDate: Date,
  paidDate: Date,

  // Communication
  paymentLinks: {
    upi: String, // UPI payment URL
    razorpay: String, // Razorpay payment link
    qrCode: String // QR code for payment
  },

  // Additional features
  notes: String,
  terms: String, // Payment terms
  locale: String, // Language for PDF generation

  // Metadata
  createdBy: ObjectId, // User ID
  createdAt: Date,
  updatedAt: Date,

  // Audit trail
  revisions: [{
    userId: ObjectId,
    changes: Object,
    timestamp: Date
  }]
}
```

### 5. Customers Collection
```javascript
{
  _id: ObjectId,
  businessId: ObjectId,

  // Basic information
  name: String,
  phone: String, // Primary contact
  email: String,
  gstin: String,
  pan: String,

  // Address
  address: {
    street: String,
    city: String,
    state: String,
    pincode: String
  },

  // Business relationship
  customerType: String, // 'individual', 'business'
  creditLimit: Number,
  paymentTerms: String, // 'immediate', '7_days', '15_days', '30_days'

  // Transaction history (embedded for performance)
  ledger: [{
    invoiceId: ObjectId,
    type: String, // 'invoice', 'payment', 'credit_note'
    amount: Number,
    balance: Number, // Running balance
    date: Date,
    dueDate: Date,
    status: String // 'pending', 'paid', 'overdue'
  }],

  // Customer insights
  totalPurchases: Number,
  lastPurchaseDate: Date,
  averageOrderValue: Number,
  paymentHistory: {
    totalPaid: Number,
    totalOverdue: Number,
    averagePaymentDays: Number
  },

  // Communication preferences
  notifications: {
    whatsapp: Boolean,
    sms: Boolean,
    email: Boolean
  },

  // Tags & categorization
  tags: [String],
  category: String, // 'regular', 'vip', 'wholesale', 'retail'

  // Status
  isActive: Boolean,
  notes: String,

  createdAt: Date,
  updatedAt: Date,
  createdBy: ObjectId
}
```

### 6. Payments Collection
```javascript
{
  _id: ObjectId,
  businessId: ObjectId,
  invoiceId: ObjectId,

  // Payment details
  amount: Number,
  method: String, // 'cash', 'upi', 'card', 'bank_transfer', 'cheque'
  reference: String, // Transaction ID, cheque number, etc.
  notes: String,

  // Gateway information (for online payments)
  gateway: String, // 'razorpay', 'cashfree', 'payu'
  gatewayTransactionId: String,
  gatewayResponse: Object, // Raw gateway response

  // Reconciliation
  reconciled: Boolean,
  reconciledBy: ObjectId, // User ID
  reconciledAt: Date,

  // Status
  status: String, // 'pending', 'completed', 'failed', 'cancelled', 'refunded'

  // Metadata
  createdBy: ObjectId,
  createdAt: Date,
  updatedAt: Date
}
```

### 7. Notifications Collection
```javascript
{
  _id: ObjectId,
  businessId: ObjectId,

  // Notification details
  type: String, // 'invoice', 'reminder', 'offer', 'welcome', 'payment_receipt'
  channel: String, // 'whatsapp', 'sms', 'email'
  target: String, // Phone number or email address

  // Content
  content: String, // Message content
  template: String, // Template ID used
  locale: String, // Language used

  // Related entities
  invoiceId: ObjectId,
  customerId: ObjectId,

  // Delivery information
  provider: String, // 'meta_cloud', 'twilio', 'sendgrid', 'fast2sms'
  providerMessageId: String,
  status: String, // 'queued', 'sent', 'delivered', 'failed', 'read'
  sentAt: Date,
  deliveredAt: Date,
  readAt: Date,

  // Error handling
  error: String,
  retryCount: Number,

  // Metadata
  createdBy: ObjectId,
  createdAt: Date,
  updatedAt: Date
}
```

## Entity Relationship Diagram (ERD)

```
┌─────────────────┐       ┌─────────────────┐
│   Businesses    │       │     Users       │
│                 │       │                 │
│ _id             │◄──────┤ _id             │
│ name            │       │ businessId      │
│ gstin           │       │ name            │
│ address         │       │ phone           │
│ config          │       │ email           │
│ branches[]      │       │ role            │
│ subscription    │       │ locale          │
└─────────────────┘       └─────────────────┘
        │                           │
        │                           │
        ▼                           ▼
┌─────────────────┐       ┌─────────────────┐
│   Products      │       │   Invoices      │
│                 │       │                 │
│ _id             │       │ _id             │
│ businessId      │◄──────┤ businessId      │
│ name            │       │ invoiceNo       │
│ sku             │       │ customerId      │
│ price           │       │ items[]         │
│ stock           │       │ total           │
│ batchDetails[]  │       │ status          │
│ category        │       │ dueDate         │
└─────────────────┘       │ payments[]      │
        ▲                 │ paymentLinks    │
        │                 └─────────────────┘
        │                           │
        │                           │
        ▼                           ▼
┌─────────────────┐       ┌─────────────────┐
│   Customers     │       │   Payments      │
│                 │       │                 │
│ _id             │       │ _id             │
│ businessId      │◄──────┤ businessId      │
│ name            │       │ invoiceId       │
│ phone           │       │ amount          │
│ gstin           │       │ method          │
│ creditLimit     │       │ reference       │
│ ledger[]        │       │ status          │
│ totalPurchases  │       │ gateway         │
└─────────────────┘       └─────────────────┘
        │
        │
        ▼
┌─────────────────┐
│ Notifications   │
│                 │
│ _id             │
│ businessId      │
│ type            │
│ channel         │
│ target          │
│ content         │
│ status          │
│ invoiceId       │
│ customerId      │
└─────────────────┘
```

## Database Indexes

### Performance Indexes
```javascript
// Users collection
db.users.createIndex({ businessId: 1, phone: 1 }, { unique: true })
db.users.createIndex({ businessId: 1, role: 1 })

// Businesses collection
db.businesses.createIndex({ gstin: 1 }, { unique: true, sparse: true })
db.businesses.createIndex({ "subscription.status": 1 })

// Products collection
db.products.createIndex({ businessId: 1, sku: 1 }, { unique: true })
db.products.createIndex({ businessId: 1, category: 1 })
db.products.createIndex({ businessId: 1, stock: 1 })
db.products.createIndex({ businessId: 1, name: "text" }) // Full-text search

// Invoices collection
db.invoices.createIndex({ businessId: 1, invoiceNo: 1 }, { unique: true })
db.invoices.createIndex({ businessId: 1, customerId: 1 })
db.invoices.createIndex({ businessId: 1, status: 1 })
db.invoices.createIndex({ businessId: 1, dueDate: 1 })
db.invoices.createIndex({ businessId: 1, createdAt: 1 })
db.invoices.createIndex({ businessId: 1, "customer.phone": 1 })

// Customers collection
db.customers.createIndex({ businessId: 1, phone: 1 }, { unique: true })
db.customers.createIndex({ businessId: 1, gstin: 1 }, { sparse: true })
db.customers.createIndex({ businessId: 1, name: "text" })

// Payments collection
db.payments.createIndex({ businessId: 1, invoiceId: 1 })
db.payments.createIndex({ businessId: 1, status: 1 })
db.payments.createIndex({ businessId: 1, createdAt: 1 })

// Notifications collection
db.notifications.createIndex({ businessId: 1, status: 1 })
db.notifications.createIndex({ businessId: 1, createdAt: 1 })
db.notifications.createIndex({ businessId: 1, invoiceId: 1 })
```

## Data Partitioning Strategy

### Multi-tenant Architecture
- **Database Level**: Shared MongoDB instance with `businessId` partitioning
- **Collection Level**: All collections include `businessId` for data isolation
- **Index Strategy**: Compound indexes with `businessId` as first field
- **Backup Strategy**: Business-specific data exports for compliance

### Scalability Considerations
- **Read Replicas**: For analytics and reporting queries
- **Sharding**: By `businessId` for horizontal scaling
- **Archiving**: Old invoices moved to separate collections after 3 years
- **Caching**: Redis for frequently accessed data (user sessions, product catalogs)

## Data Validation Rules

### Business Rules
1. **GST Validation**: GSTIN format validation for Indian businesses
2. **Stock Management**: Prevent negative stock levels
3. **Credit Limits**: Enforce customer credit limits
4. **Tax Calculations**: Automatic GST calculation based on HSN codes
5. **Payment Reconciliation**: Ensure invoice totals match payment records

### Data Integrity
1. **Referential Integrity**: Foreign key relationships maintained via application logic
2. **Unique Constraints**: Business-scoped unique indexes
3. **Required Fields**: Critical fields marked as required
4. **Data Types**: Strict typing for financial calculations

## Backup & Recovery

### Backup Strategy
- **Daily Backups**: Full database backup every 24 hours
- **Incremental Backups**: Transaction logs every 6 hours
- **Point-in-time Recovery**: Up to 1-second precision
- **Business-level Exports**: On-demand data exports for compliance

### Retention Policy
- **Operational Data**: 7 years retention (GST compliance)
- **Audit Logs**: 10 years retention
- **Backups**: 30 days on-site, 1 year off-site
- **Deleted Data**: 90 days recovery window

This schema provides a robust foundation for the BillGenie SaaS platform, supporting multi-tenant operations, GST compliance, and scalable growth for Indian small businesses.
