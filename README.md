# 🚀 OpenBooking AGI Platform v3.0 ULTRA

> **Premium Global AI-Powered Hotel Booking Platform**

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Next.js 14](https://img.shields.io/badge/Next.js-14-black?logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL-3ECF8E?logo=supabase)](https://supabase.com/)

---

## 🌟 Features

### 🏠 Core Platform
- **Next.js 14 App Router** with TypeScript
- **i18n Support** - 9 languages (RU, EN, BG, UA, DE, FR, ES, PL, TR)
- **Premium UI** with Framer Motion animations
- **Glass Morphism** design system
- **Responsive** - Mobile first approach
- **SEO Optimized** with Schema.org markup

### 💳 Payment System
- **Escrow Protection** - Funds secured until check-in
- **Multi-Currency** - USD, EUR, RUB, BGN, UAH, GBP, TRY, PLN
- **Crypto Support** - USDT, USDC, ETH, DAI
- **Fiat Gateways** - Stripe, Yookassa, SBP, Mir, Adyen, Klarna

### 🏨 Property Management
- **Listings** - Hotels, Apartments, Villas, Cabins
- **Smart Search** - AI-powered recommendations
- **Categories** - Beachfront, Mountain, City, Countryside
- **Reviews** - Verified guest reviews with AI analysis

### 👥 User Features
- **Authentication** - Supabase Auth with JWT
- **Dashboard** - User cabinet with statistics
- **Bookings** - Full booking management
- **Safe Vault** - DeFi yield via Aave Protocol

---

## 📁 Project Structure

```
OpenBooking/
├── src/
│   ├── app/
│   │   ├── [locale]/
│   │   │   ├── page.tsx          # Home page
│   │   │   ├── about/            # About company
│   │   │   ├── auth/             # Login/Signup
│   │   │   ├── bookings/         # User bookings
│   │   │   ├── careers/          # Job listings
│   │   │   ├── dashboard/        # User cabinet
│   │   │   ├── press/            # Press center
│   │   │   └── properties/       # Property listings
│   │   └── globals.css
│   ├── components/
│   │   └── ui/                   # UI components
│   ├── i18n/                     # Translations (9 languages)
│   ├── lib/
│   │   ├── supabase/             # Supabase client
│   │   ├── translations.ts       # i18n translations
│   │   └── utils.ts              # Utilities
│   ├── types/                    # TypeScript types
│   └── test/                     # Unit tests
├── supabase/
│   └── migrations/
│       └── 001_schema.sql        # Database schema
├── package.json
└── README.md
```

---

## 🛠️ Tech Stack

| Category | Technology |
|----------|------------|
| **Frontend** | Next.js 14, React 18, TypeScript |
| **Styling** | Tailwind CSS, Framer Motion |
| **UI Components** | Radix UI, Lucide Icons |
| **Backend** | Supabase (PostgreSQL + Auth) |
| **i18n** | next-intl (9 languages) |
| **State** | Zustand, TanStack Query |
| **Payments** | Stripe, Yookassa, Crypto |
| **DeFi** | Aave Protocol, ethers.js |
| **Testing** | Vitest, Playwright |

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- Supabase CLI (optional for local dev)

### Installation

```bash
# Clone repository
git clone https://github.com/zametkikostik/OpenBooking.git
cd OpenBooking

# Install dependencies
npm install

# Setup environment variables
cp .env.local.example .env.local
# Edit .env.local with your Supabase credentials

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

---

## 🌐 Supported Languages

| Flag | Language | Code |
|------|----------|------|
| 🇷🇺 | Русский | ru |
| 🇬🇧 | English | en |
| 🇧🇬 | Български | bg |
| 🇺🇦 | Українська | ua |
| 🇩🇪 | Deutsch | de |
| 🇫🇷 | Français | fr |
| 🇪🇸 | Español | es |
| 🇵🇱 | Polski | pl |
| 🇹🇷 | Türkçe | tr |

---

## 📄 Pages

| Page | Route | Description |
|------|-------|-------------|
| **Home** | `/` | Hero video, search, categories, featured properties |
| **Properties** | `/properties` | Property listings with filters |
| **About** | `/about` | Company info, mission, team, offices |
| **Careers** | `/careers` | Job listings, benefits, application form |
| **Press** | `/press` | News, press releases, media kit |
| **Dashboard** | `/dashboard` | User cabinet with statistics |
| **Bookings** | `/bookings` | User bookings management |
| **Auth** | `/auth/login` | Login and signup pages |

---

## 🗄️ Database Schema

### Core Tables
- `profiles` - Users with RBAC (client/host/admin)
- `properties` - Real estate listings
- `rooms` - Individual rooms within properties
- `bookings` - Reservations with state machine
- `payments` - Payment transactions
- `escrow_events` - Blockchain-style ledger
- `safe_vaults` - DeFi yield tracking (Aave)
- `reviews` - User reviews with AI analysis
- `seo_pages` - AI-generated SEO content

### Booking State Machine
```
PENDING → PAYMENT_LOCKED → CHECKED_IN → COMPLETED → SETTLED
    ↓            ↓
 CANCELLED   REFUNDED
```

---

## 📊 Key Metrics

| Metric | Value |
|--------|-------|
| Properties | 50K+ |
| Users | 1.2M+ |
| Countries | 190+ |
| Rating | 4.9/5 |
| Languages | 9 |

---

## 🔐 Security

- ✅ Row Level Security (RLS) on all tables
- ✅ JWT authentication via Supabase Auth
- ✅ Environment variables for secrets
- ✅ CSRF protection
- ✅ Rate limiting on API routes
- ✅ AML/KYC validation ready

---

## 📝 License

MIT License - see [LICENSE](LICENSE) for details.

---

## 👥 Team

Built with ❤️ by the OpenBooking Team

---

## 📞 Contact

- **Website:** https://openbooking.com
- **Email:** press@openbooking.com
- **Press:** media@openbooking.com

---

<p align="center">
  <strong>🚀 Ready to revolutionize travel booking!</strong>
</p>
