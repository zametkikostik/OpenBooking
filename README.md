# 🚀 OpenBooking

Децентрализованная платформа бронирования жилья с Escrow-защитой.

## 📋 Содержание

- [Архитектура](#архитектура)
- [Быстрый старт](#быстрый-старт)
- [База данных](#база-данных)
- [API](#api)
- [Escrow система](#escrow-система)
- [Развёртывание](#развёртывание)

## 🏗 Архитектура

```
Frontend (Next.js 14)
        ↓
API Layer (Next.js API Routes)
        ↓
Supabase (Postgres + Auth + Storage + Realtime)
        ↓
Escrow Ledger (DB-based)
        ↓
Payment Layer (Crypto + Fiat adapters)
```

### Технологический стек

- **Frontend**: Next.js 14, React 18, TypeScript, TailwindCSS
- **Backend**: Next.js API Routes, Supabase
- **Database**: PostgreSQL (Supabase)
- **Auth**: Supabase Auth (JWT)
- **Payments**: Crypto (ETH, DAI, A7A5) + Fiat adapters

## 🧱 Быстрый старт

### Требования

- Node.js 18+
- Supabase CLI

### Установка

```bash
# Установка зависимостей
npm install

# Запуск Supabase локально
npm run supabase:start

# Применение миграций БД
npm run supabase:push

# Запуск dev-сервера
npm run dev
```

### Переменные окружения

```bash
# .env.local
NEXT_PUBLIC_SUPABASE_URL=http://localhost:54321
NEXT_PUBLIC_SUPABASE_ANON_KEY=local-dev-key
SUPABASE_SERVICE_ROLE_KEY=service-role-key
DATABASE_URL=postgresql://postgres:postgres@localhost:54322/postgres
```

## 🗄 База данных

### Основные таблицы

#### profiles
```sql
- id UUID (PK)
- email TEXT
- role: client | host | admin
- created_at TIMESTAMP
```

#### properties
```sql
- id UUID (PK)
- host_id UUID (FK → profiles)
- title TEXT
- description TEXT
- price_per_night NUMERIC
- country TEXT
- city TEXT
- is_active BOOLEAN
```

#### bookings (State Machine)
```sql
- id UUID (PK)
- property_id UUID (FK → properties)
- client_id UUID (FK → profiles)
- host_id UUID (FK → profiles)
- check_in DATE
- check_out DATE
- total_price NUMERIC
- status: PENDING | PAYMENT_LOCKED | CHECKED_IN | COMPLETED | SETTLED | CANCELLED | REFUNDED
```

#### escrow_wallets
```sql
- user_id UUID (PK → profiles)
- balance NUMERIC
```

#### escrow_transactions
```sql
- id UUID (PK)
- booking_id UUID (FK → bookings)
- from_user UUID
- to_user UUID
- amount NUMERIC
- type: DEPOSIT | PAYMENT_LOCK | RELEASE_TO_HOST | REFUND_TO_CLIENT | COMMISSION
- status: PENDING | PROCESSING | COMPLETED | FAILED
```

### State Machine

```
PENDING → PAYMENT_LOCKED → CHECKED_IN → COMPLETED → SETTLED
    ↓            ↓
 CANCELLED   REFUNDED
```

## 🌐 API

### Auth

| Метод | Endpoint | Описание |
|-------|----------|----------|
| GET | `/api/auth/me` | Получить текущий профиль |

### Properties

| Метод | Endpoint | Описание |
|-------|----------|----------|
| GET | `/api/properties` | Список объектов |
| POST | `/api/properties` | Создать объект (host) |
| GET | `/api/properties/[id]` | Детали объекта |

### Bookings

| Метод | Endpoint | Описание |
|-------|----------|----------|
| GET | `/api/bookings` | Список броней |
| POST | `/api/bookings` | Создать бронь |
| PATCH | `/api/bookings/[id]` | Обновить статус |

### Admin

| Метод | Endpoint | Описание |
|-------|----------|----------|
| GET | `/api/admin/users` | Все пользователи |
| PATCH | `/api/admin/users/[id]` | Изменить роль |
| GET | `/api/admin/transactions` | Все транзакции |

## 💰 Escrow система

### Логика работы

1. **Бронирование** (`PENDING`)
   - Клиент создаёт бронь
   - Статус: `PENDING`

2. **Оплата** (`PAYMENT_LOCKED`)
   - Клиент оплачивает
   - Деньги блокируются в Escrow
   - Статус: `PAYMENT_LOCKED`

3. **Заселение** (`CHECKED_IN`)
   - Хост подтверждает заселение
   - Отмена невозможна
   - Статус: `CHECKED_IN`

4. **Выезд** (`COMPLETED`)
   - Клиент выезжает
   - Статус: `COMPLETED`

5. **Выплата** (`SETTLED`)
   - 90% → Хосту
   - 10% → Комиссия платформы
   - Статус: `SETTLED`

### Комиссии

- **Платформа**: 10%
- **Хост**: 90%

## 🔐 Безопасность

- **Row Level Security (RLS)** на всех таблицах
- **JWT** аутентификация через Supabase
- **Валидация переходов** статусов бронирования
- **Аудит** всех изменений (booking_status_history)

## 📦 Структура проекта

```
src/
├── app/
│   ├── api/
│   │   ├── auth/
│   │   ├── properties/
│   │   ├── bookings/
│   │   └── admin/
│   ├── admin/
│   ├── auth/
│   ├── bookings/
│   ├── dashboard/
│   └── properties/
├── lib/
│   ├── supabase.ts
│   ├── payments.ts
│   └── database.types.ts
└── types/
    └── database.ts
```

## 🚀 Развёртывание

### Production

```bash
# Login в Supabase
supabase login

# Link к проекту
supabase link --project-ref sibgxcagyylbqmjaykys

# Push миграций
supabase db push

# Build Next.js
npm run build

# Start
npm start
```

## 📈 Roadmap

### Phase 1 (Core) ✅
- [x] Auth & RBAC
- [x] Properties CRUD
- [x] Booking State Machine
- [x] Escrow Ledger

### Phase 2 (Payments)
- [ ] Crypto Payment Integration
- [ ] Fiat Payment Integration
- [ ] Admin Panel

### Phase 3 (Growth)
- [ ] SEO Pages Generator
- [ ] Realtime Metrics (Redis)
- [ ] AI Growth Engine

## 📄 License

MIT
