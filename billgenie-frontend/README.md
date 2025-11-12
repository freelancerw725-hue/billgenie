# BillGenie Frontend

A modern, responsive billing SaaS application built with Next.js, targeting Indian small businesses with multilingual support (English, Hindi, Bhojpuri).

## Features

- **Multi-language Support**: English, Hindi, and Bhojpuri
- **Responsive Design**: Mobile-first approach optimized for small business owners
- **Invoice Management**: Create, edit, and send invoices via WhatsApp
- **Dashboard**: Business overview with key metrics
- **Authentication**: Secure login/signup with OTP
- **Real-time Updates**: Live data synchronization
- **WhatsApp Integration**: Send invoices directly through WhatsApp
- **GST Compliance**: Built-in GST calculations and reporting

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Styling**: TailwindCSS with custom design system
- **State Management**: React Query for server state
- **Internationalization**: react-i18next
- **Icons**: Lucide React
- **Forms**: React Hook Form
- **HTTP Client**: Axios
- **Date Picker**: React DatePicker

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd billgenie-frontend
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
Create a `.env.local` file in the root directory:
```env
NEXT_PUBLIC_API_URL=http://localhost:3001/api
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
billgenie-frontend/
├── components/          # Reusable UI components
│   ├── Layout.js       # Main layout with navigation
│   └── DashboardCard.js # Dashboard metric cards
├── hooks/              # Custom React hooks
│   ├── useAuth.js      # Authentication hook
│   ├── useInvoices.js  # Invoice management hook
│   └── useI18n.js      # Internationalization hook
├── lib/                # Utility libraries
│   ├── api.js          # API client configuration
│   └── i18n.js         # i18n configuration
├── pages/              # Next.js pages
│   ├── _app.js         # App wrapper
│   ├── index.js        # Landing page
│   ├── dashboard.js    # Main dashboard
│   └── invoices.js     # Invoice management
├── public/             # Static assets
│   └── locales/        # Translation files
├── styles/             # Global styles
│   └── globals.css     # Tailwind imports and custom styles
├── next.config.js      # Next.js configuration
├── tailwind.config.js  # TailwindCSS configuration
└── package.json        # Dependencies and scripts
```

## Internationalization

Translation files are stored in `public/locales/`:
- `en.json` - English translations
- `hi.json` - Hindi translations
- `bho.json` - Bhojpuri translations

To add new translations:
1. Add the key-value pair to all translation files
2. Use the `t()` function from `react-i18next` in components

## API Integration

The app uses Axios for API calls with interceptors for authentication and error handling. API endpoints are configured in `lib/api.js`.

## Styling

- **TailwindCSS**: Utility-first CSS framework
- **Custom Components**: Predefined button, input, and card classes
- **Responsive Design**: Mobile-first breakpoints (xs, sm, md, lg, xl)
- **Dark Mode Ready**: CSS variables for easy theme switching

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support, email support@billgenie.com or join our Discord community.
