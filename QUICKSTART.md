# OpenBooking — Quick Start Guide

## 1. Установка зависимостей

```bash
npm install
```

## 2. Запуск локального Supabase

```bash
# Если не установлен Supabase CLI
npm install -g supabase

# Инициализация (если не было сделано)
supabase init

# Запуск локального сервера
supabase start
```

После запуска вы получите:
- **PostgreSQL**: `localhost:54322`
- **Supabase API**: `localhost:54321`
- **Supabase Studio**: `http://localhost:54323`

## 3. Настройка окружения

Скопируйте `.env.local.example` в `.env.local`:

```bash
cp .env.local.example .env.local
```

Убедитесь, что переменные соответствуют локальному Supabase.

## 4. Применение миграций БД

```bash
# Применить все миграции
supabase db push

# Или через npm script
npm run supabase:push
```

## 5. Запуск development сервера

```bash
npm run dev
```

Откройте `http://localhost:3000`

## 6. Первый вход

1. Откройте Supabase Studio: `http://localhost:54323`
2. Перейдите в **Authentication** → **Users**
3. Создайте пользователя через форму
4. Обновите роль в таблице `profiles`:
   ```sql
   UPDATE profiles SET role = 'admin' WHERE email = 'your@email.com';
   ```

## 7. Тестирование API

### Создать свойство (как host)

```bash
curl -X POST http://localhost:3000/api/properties \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "title": "Apartment in Sofia",
    "description": "Cozy apartment",
    "price_per_night": 50,
    "country": "Bulgaria",
    "city": "Sofia"
  }'
```

### Создать бронь (как client)

```bash
curl -X POST http://localhost:3000/api/bookings \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "property_id": "PROPERTY_UUID",
    "check_in": "2026-03-01",
    "check_out": "2026-03-05"
  }'
```

## 8. Production Deployment

### Подключение к production Supabase

```bash
# Login
supabase login

# Link к вашему проекту
supabase link --project-ref sibgxcagyylbqmjaykys

# Push миграций в production
supabase db push
```

### Build и запуск

```bash
# Production build
npm run build

# Start production server
npm start
```

## Troubleshooting

### Ошибка: "supabase: command not found"

```bash
# Установить Supabase CLI
npm install -g supabase
```

### Ошибка: "Port 54321 already in use"

```bash
# Остановить все инстанции
supabase stop

# Запустить снова
supabase start
```

### Ошибка: "Database not found"

```bash
# Сбросить и пересоздать БД
supabase db reset

# Применить миграции
supabase db push
```

## Полезные команды

```bash
# Статус локального Supabase
supabase status

# Остановить Supabase
supabase stop

# Просмотр логов
supabase logs

# Генерация типов TypeScript
npx supabase gen types typescript --local > src/lib/database.types.ts
```
