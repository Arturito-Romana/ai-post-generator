# 📋 Обзор проекта

## Что это такое?

**AI-генератор постов для социальных сетей** с системой подписок и монетизацией через Stripe.

## Ключевые фичи

### ✨ Основные возможности
- 🤖 **AI генерация** постов через OpenAI GPT-4o-mini
- 📱 **4 платформы**: Instagram, Twitter, LinkedIn, Telegram
- 💎 **Freemium модель**: бесплатный план + Pro подписка
- 💳 **Stripe интеграция**: обработка платежей
- 🔥 **Firebase**: хранение данных пользователей
- 🎨 **Современный UI**: Tailwind CSS + Dark mode

### 💰 Монетизация

**Free Plan:**
- 3 генерации в день
- Базовая функциональность
- Все платформы

**Pro Plan - $5/мес:**
- Безлимитные генерации
- Приоритетная поддержка
- История генераций

## Технический стек

### Frontend
```
Next.js 14 (App Router)
├── TypeScript
├── Tailwind CSS
└── React Hooks
```

### Backend
```
Next.js API Routes
├── OpenAI API (gpt-4o-mini)
├── Stripe (платежи + подписки)
├── Firebase Admin SDK (Firestore)
└── Webhooks
```

### Инфраструктура
```
Vercel (деплой)
├── Edge Functions
├── Environment Variables
└── Serverless Functions
```

## Архитектура

### Потоки данных

#### 1. Генерация поста
```
User Input → /api/generate → OpenAI API → Response
     ↓
Firestore (сохранение + лимиты)
```

#### 2. Подписка Pro
```
User → /pricing → Stripe Checkout → Payment
     ↓
Webhook → /api/webhooks/stripe → Firestore (isPro: true)
```

#### 3. Проверка лимитов
```
Request → Check Firestore
     ↓
isPro? → ∞ генерации
     ↓
!isPro? → count today < 3 → allow/deny
```

## Структура файлов

```
app/
├── api/
│   ├── generate/route.ts           # Генерация + лимиты
│   ├── create-checkout-session/    # Stripe checkout
│   └── webhooks/stripe/            # Обработка платежей
├── pricing/page.tsx                # Страница тарифов
└── page.tsx                        # Главная страница

lib/
├── firebase-admin.ts               # Firebase Admin SDK
└── stripe.ts                       # Stripe клиент

Документация/
├── README.md                       # Основная документация
├── QUICKSTART.md                   # Быстрый старт
├── STRIPE_SETUP.md                 # Настройка Stripe
└── DEPLOYMENT.md                   # Деплой в продакшен
```

## База данных (Firestore)

### Collections

**users**
```json
{
  "userId": "string",
  "isPro": true|false,
  "subscriptionId": "sub_xxx",
  "customerId": "cus_xxx",
  "updatedAt": "2025-01-01T00:00:00.000Z"
}
```

**generations**
```json
{
  "userId": "string",
  "topic": "AI в бизнесе",
  "platform": "Instagram",
  "content": "📱 Текст поста...",
  "date": "2025-01-01",
  "createdAt": "2025-01-01T10:30:00.000Z"
}
```

## API Endpoints

### POST /api/generate
Генерация постов с проверкой лимитов

**Input:**
```json
{
  "topic": "string",
  "platform": "Instagram|Twitter|LinkedIn|Telegram",
  "userId": "string?" // опционально
}
```

**Output:**
```json
{
  "content": "сгенерированный пост",
  "remaining": 2,
  "isPro": false
}
```

### POST /api/create-checkout-session
Создание Stripe checkout для подписки

**Output:**
```json
{
  "url": "https://checkout.stripe.com/..."
}
```

### POST /api/webhooks/stripe
Webhook для обработки Stripe событий

**События:**
- `checkout.session.completed` → isPro = true
- `customer.subscription.deleted` → isPro = false
- `customer.subscription.updated` → обновление статуса

## Переменные окружения

```env
# Required
OPENAI_API_KEY=sk-...

# Optional (для подписок)
STRIPE_SECRET_KEY=sk_test_...
STRIPE_PRICE_ID=price_...
STRIPE_WEBHOOK_SECRET=whsec_...
FIREBASE_SERVICE_ACCOUNT_KEY={...}
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

## Workflow разработки

### Локальная разработка

1. **Терминал 1**: `npm run dev` (Next.js сервер)
2. **Терминал 2**: `stripe listen --forward-to localhost:3000/api/webhooks/stripe`
3. Тестирование с картой `4242 4242 4242 4242`

### Git workflow

```bash
# Разработка фичи
git checkout -b feature/название
git add .
git commit -m "feat: описание"
git push origin feature/название

# Деплой в production
git checkout main
git merge feature/название
git push origin main
# Vercel автоматически задеплоит
```

## Метрики и мониторинг

### Что отслеживать

1. **Stripe Dashboard**
   - Количество подписок
   - MRR (Monthly Recurring Revenue)
   - Churn rate

2. **Firestore**
   - Количество генераций
   - Активные пользователи
   - Conversion Free → Pro

3. **Vercel Analytics**
   - Посещаемость
   - Page views
   - Bounce rate

4. **OpenAI Usage**
   - Количество токенов
   - Стоимость API calls
   - Response times

## Масштабирование

### При росте до 100+ пользователей

- ✅ Текущая архитектура справится
- ✅ Serverless functions масштабируются автоматически
- ✅ Firestore оптимизирована для чтения

### При росте до 1000+ пользователей

- 🔧 Добавить кэширование (Redis)
- 🔧 Rate limiting на API
- 🔧 CDN для статики
- 🔧 Database indexes
- 🔧 Мониторинг (Sentry)

### При росте до 10k+ пользователей

- 🔧 Очереди задач (BullMQ)
- 🔧 Отдельный сервер для webhooks
- 🔧 Микросервисная архитектура
- 🔧 Load balancing

## Стоимость запуска

### Минимальный бюджет (тестирование)

- **Vercel**: $0 (Hobby plan)
- **Firebase**: $0 (Spark plan, до 50k reads/day)
- **OpenAI**: ~$10-20/мес (зависит от использования)
- **Stripe**: 0% комиссии в test mode

**Итого: ~$10-20/мес**

### При 100 платящих пользователях

- **Выручка**: $500/мес
- **Vercel**: $20/мес (Pro plan)
- **Firebase**: $25-50/мес
- **OpenAI**: $100-200/мес (при активном использовании)
- **Stripe fees**: 2.9% + $0.30 = ~$18/мес

**Прибыль: ~$300-400/мес**

## Roadmap

### v1.0 (текущая версия)
- ✅ Базовая генерация постов
- ✅ Stripe интеграция
- ✅ Free/Pro планы
- ✅ Система лимитов

### v1.1 (следующая версия)
- [ ] Аутентификация (NextAuth.js)
- [ ] История генераций в UI
- [ ] Email уведомления
- [ ] Редактирование постов

### v2.0 (будущее)
- [ ] Планирование постов
- [ ] Multi-posting (публикация сразу)
- [ ] A/B тестирование постов
- [ ] Analytics и insights
- [ ] Team collaboration

## Документация

- **Быстрый старт**: [QUICKSTART.md](./QUICKSTART.md)
- **Полная документация**: [README.md](./README.md)
- **Настройка Stripe**: [STRIPE_SETUP.md](./STRIPE_SETUP.md)
- **Деплой**: [DEPLOYMENT.md](./DEPLOYMENT.md)

## Support

- **Issues**: GitHub Issues
- **Email**: support@your-domain.com
- **Docs**: README.md

## Лицензия

MIT


