# Unopago Donations App

A simple, streamlined donations landing page that integrates with Unopago payment processing API.

## Features

- 🎯 Simple one-page donation flow
- 💳 Multiple payment methods (Bank Transfer, Zelle, C2P, etc.)
- 🌍 Multi-currency support (USD, VES)
- 🔒 Secure payment processing via Unopago
- 📱 Mobile responsive design
- ⚡ Built with Next.js for optimal performance

## Quick Start

### Prerequisites

- Node.js 18+ installed
- Unopago account with API key
- npm or yarn package manager

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/unopago/donations-app.git
   cd donations-app
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure environment variables**:
   
   Create a `.env.local` file in the root directory:
   ```bash
   UNOPAGO_API_KEY=your_unopago_api_key_here
   UNOPAGO_API_URL=https://api.unopago.com
   NEXT_PUBLIC_SITE_URL=http://localhost:3000
   NEXT_PUBLIC_SITE_NAME=Your Organization Name
   ```

4. **Start the development server**:
   ```bash
   npm run dev
   ```

5. **Open your browser**:
   
   Visit http://localhost:3000

## Testing

We provide a test page to verify the Unopago API integration:

1. Visit: http://localhost:3000/test
2. Click "Test Connection" to verify API setup
3. Click "Test Donation" to test the full flow

See [TESTING.md](./TESTING.md) for detailed testing instructions.

## How It Works

```
User fills form → Create Customer → Create Invoice → Redirect to Payment → Complete Payment → Thank You
     (App)          (Unopago API)     (Unopago API)      (Unopago)           (Unopago)         (App)
```

### Flow Details

1. **User submits donation form** with name, email, and amount
2. **Backend creates customer** in Unopago via API
3. **Backend creates invoice** (donation) in Unopago
4. **Unopago returns payment link**
5. **User is redirected** to Unopago's secure payment page
6. **User selects payment method** and completes payment
7. **User is redirected** back to thank you page

All donation management, tracking, and receipts are handled in the Unopago dashboard.

## Project Structure

```
donations-app/
├── app/
│   ├── api/donate/route.ts     # Donation API endpoint
│   ├── test/page.tsx            # API test page
│   ├── page.tsx                 # Main landing page (coming in Stage 2)
│   ├── thank-you/page.tsx       # Thank you page (coming in Stage 3)
│   └── layout.tsx               # Root layout
├── lib/
│   └── unopago.ts               # Unopago API client library
├── components/
│   └── DonationForm.tsx         # Donation form component (coming in Stage 2)
├── .env.local                   # Environment variables (not in git)
├── TESTING.md                   # Testing guide
└── README.md                    # This file
```

## Tech Stack

- **Framework**: [Next.js 14](https://nextjs.org/) with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Payment**: [Unopago API](https://api.unopago.com)
- **Deployment**: Vercel (recommended)

## Development Stages

### ✅ Stage 1: API Integration (COMPLETE)
- [x] Unopago API client
- [x] Customer creation endpoint
- [x] Invoice creation endpoint
- [x] Payment link generation
- [x] Test page for verification

### 🔄 Stage 2: Donation Form (IN PROGRESS)
- [ ] User-facing donation form
- [ ] Amount selection UI
- [ ] Form validation
- [ ] Loading states

### 📋 Stage 3: Landing Page
- [ ] Hero section
- [ ] Campaign information
- [ ] Thank you page
- [ ] Email confirmation

### 🚀 Stage 4: Deployment
- [ ] Production configuration
- [ ] Vercel deployment
- [ ] Domain setup
- [ ] Performance optimization

## Configuration

### Required Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `UNOPAGO_API_KEY` | Your Unopago API key (required) | `eyJhbGci...` |
| `UNOPAGO_API_URL` | Unopago API base URL | `https://api.unopago.com` |
| `NEXT_PUBLIC_SITE_URL` | Your site URL | `https://yourdomain.com` |
| `NEXT_PUBLIC_SITE_NAME` | Organization name | `Your Organization` |

### Unopago Payment Methods

The app supports all Unopago payment methods:
- Bank Transfer (VES/USD)
- Zelle (USD)
- C2P - Card to Phone (VES)
- P2P - Person to Person (VES)
- Cash
- POS - Point of Sale
- Stripe ACH
- Debit Card

## Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Add environment variables in Vercel dashboard
4. Deploy!

```bash
npm run build  # Test production build locally
```

## Support & Documentation

- **Unopago API Docs**: https://api.unopago.com
- **Testing Guide**: [TESTING.md](./TESTING.md)
- **Issues**: Create an issue in this repository
- **Unopago Support**: Contact Unopago team

## License

MIT License - feel free to use and modify for your organization.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

Made with ❤️ using [Unopago](https://unopago.com)
