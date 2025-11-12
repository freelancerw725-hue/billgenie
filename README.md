# BillGenie - Invoice Management System

A comprehensive invoice management system with multi-language support (English, Hindi, Bhojpuri) built with Node.js, Express, and Next.js.

## Project Structure

```
billgenie/
├── billgenie-backend/          # Backend API (Node.js + Express)
├── billgenie-frontend/         # Frontend (Next.js + React)
├── billgenie-architecture-diagram.md
├── billgenie-database-schema.md
├── billgenie-openapi-spec.yaml
└── billgenie-llm-prompts.md
```

## Features

- 🧾 Invoice Management
- 👥 Customer Management
- 🔐 Authentication with OTP
- 📊 Dashboard & Reports
- 🌐 Multi-language Support (English, Hindi, Bhojpuri)
- 📄 PDF Generation
- 📧 Notification Service

## Tech Stack

### Backend
- Node.js
- Express.js
- MongoDB (Mongoose)
- JWT Authentication
- PDF Generation

### Frontend
- Next.js
- React
- Tailwind CSS
- i18next for internationalization

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB
- npm or yarn

### Backend Setup

```bash
cd billgenie-backend
npm install
# Create .env file with required environment variables
npm start
```

### Frontend Setup

```bash
cd billgenie-frontend
npm install
npm run dev
```

## Environment Variables

### Backend (.env)
```
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

### Frontend (.env.local)
```
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

## API Documentation

See `billgenie-openapi-spec.yaml` for complete API documentation.

## Database Schema

See `billgenie-database-schema.md` for database structure.

## Architecture

See `billgenie-architecture-diagram.md` for system architecture details.

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
