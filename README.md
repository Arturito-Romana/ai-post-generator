# Генератор постов для социальных сетей

Next.js приложение с Tailwind CSS для генерации постов для различных социальных платформ.

## 🚀 Возможности

- **Интуитивная форма** для ввода темы поста
- **Поддержка платформ**: Instagram, Twitter, LinkedIn, Telegram
- **AI генерация** с использованием OpenAI GPT-4o-mini
- **Система подписок** через Stripe
- **Free Plan**: 3 генерации в день
- **Pro Plan**: $5/мес, безлимитные генерации
- **Firestore** для хранения данных пользователей
- **Современный UI** с Tailwind CSS
- **Dark mode** поддержка
- **Копирование** сгенерированного поста в буфер обмена

## 📋 Требования

Перед началом убедитесь, что у вас установлены:
- Node.js 18.0 или выше
- npm или yarn
- OpenAI API ключ
- Stripe аккаунт (для тестирования можно использовать Test mode)
- Firebase проект с Firestore

## 🛠️ Установка

1. Установите зависимости:
```bash
npm install
# или
yarn install
```

2. Создайте файл `.env.local` в корне проекта:
```bash
# Windows
copy .env.example .env.local

# Linux/Mac
cp .env.example .env.local
```

3. Добавьте все необходимые ключи в `.env.local`:

```env
# OpenAI
OPENAI_API_KEY=sk-ваш-ключ-здесь

# Stripe
STRIPE_SECRET_KEY=sk_test_ваш-ключ-здесь
STRIPE_PRICE_ID=price_ваш-price-id-здесь
STRIPE_WEBHOOK_SECRET=whsec_ваш-webhook-секрет-здесь

# Firebase
FIREBASE_SERVICE_ACCOUNT_KEY={"type":"service_account",...}

# App
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

### Где получить ключи:
- **OpenAI**: [https://platform.openai.com/api-keys](https://platform.openai.com/api-keys)
- **Stripe**: [https://dashboard.stripe.com/apikeys](https://dashboard.stripe.com/apikeys)
- **Firebase**: [https://console.firebase.google.com](https://console.firebase.google.com)

📖 **Подробная инструкция**: См. [STRIPE_SETUP.md](./STRIPE_SETUP.md)

## 🏃 Запуск

### Режим разработки

1. Запустите приложение:
```bash
npm run dev
# или
yarn dev
```

2. В другом терминале запустите Stripe webhook listener (для локальной разработки):
```bash
stripe listen --forward-to localhost:3000/api/webhooks/stripe
```

3. Откройте [http://localhost:3000](http://localhost:3000) в браузере.

### Production сборка

```bash
npm run build
npm run start
# или
yarn build
yarn start
```

## 📁 Структура проекта

```
.
├── app/
│   ├── api/
│   │   ├── generate/
│   │   │   └── route.ts              # API для генерации постов + проверка лимитов
│   │   ├── create-checkout-session/
│   │   │   └── route.ts              # Создание Stripe checkout session
│   │   └── webhooks/
│   │       └── stripe/
│   │           └── route.ts          # Webhook для обработки событий Stripe
│   ├── pricing/
│   │   └── page.tsx                  # Страница с планами подписки
│   ├── globals.css                   # Глобальные стили с Tailwind
│   ├── layout.tsx                    # Корневой layout
│   └── page.tsx                      # Главная страница с формой
├── lib/
│   ├── firebase-admin.ts             # Инициализация Firebase Admin SDK
│   └── stripe.ts                     # Конфигурация Stripe
├── package.json
├── tailwind.config.ts
├── tsconfig.json
├── next.config.js
├── STRIPE_SETUP.md                   # Подробная инструкция по настройке Stripe
└── env-template.txt                  # Шаблон переменных окружения
```

## 💡 Использование

### Генерация постов

1. Введите тему вашего поста в текстовое поле
2. Выберите платформу из выпадающего списка (Instagram, Twitter, LinkedIn, Telegram)
3. Нажмите кнопку "Сгенерировать пост"
4. Скопируйте сгенерированный пост кнопкой "Скопировать пост"

### Система лимитов

**Free Plan:**
- 3 генерации в день
- Доступ ко всем платформам
- AI генерация с хэштегами

**Pro Plan ($5/мес):**
- Безлимитные генерации
- Улучшенная AI генерация
- История генераций
- Приоритетная поддержка

### Оформление подписки

1. Перейдите на страницу `/pricing`
2. Нажмите "Перейти на Pro"
3. Используйте тестовую карту: `4242 4242 4242 4242` (в test mode)
4. После успешной оплаты статус автоматически обновится в Firestore

## 🔧 API

### POST /api/generate

Генерирует пост на основе темы и платформы, используя OpenAI GPT-4o-mini.

**Request body:**
```json
{
  "topic": "string",
  "platform": "Instagram" | "Twitter" | "LinkedIn" | "Telegram"
}
```

**Response:**
```json
{
  "content": "string"
}
```

**Особенности генерации:**
- Автоматически адаптируется под выбранную платформу
- Включает 3 релевантных хэштега
- Оптимальная длина для каждой соцсети

### POST /api/create-checkout-session

Создает Stripe Checkout Session для подписки на Pro план.

**Request body:**
```json
{
  "userId": "string" // опционально
}
```

**Response:**
```json
{
  "url": "https://checkout.stripe.com/..."
}
```

### POST /api/webhooks/stripe

Webhook для обработки событий Stripe.

**Обрабатываемые события:**
- `checkout.session.completed` - устанавливает `isPro: true`
- `customer.subscription.deleted` - устанавливает `isPro: false`
- `customer.subscription.updated` - обновляет статус подписки

## 🎨 Технологии

### Frontend
- **Next.js 14** - React фреймворк с App Router
- **TypeScript** - Типизация
- **Tailwind CSS** - Стилизация
- **React Hooks** - State management

### Backend & Services
- **OpenAI API** - GPT-4o-mini для генерации контента
- **Stripe** - Обработка платежей и подписок
- **Firebase Admin SDK** - Firestore для хранения данных
- **Next.js API Routes** - Серверные endpoints

## 📊 Структура данных Firestore

### Коллекция `users`
```typescript
{
  userId: string,
  isPro: boolean,
  subscriptionId: string | null,
  customerId: string | null,
  updatedAt: string (ISO timestamp)
}
```

### Коллекция `generations`
```typescript
{
  userId: string,
  topic: string,
  platform: "Instagram" | "Twitter" | "LinkedIn" | "Telegram",
  content: string,
  date: string (YYYY-MM-DD),
  createdAt: string (ISO timestamp)
}
```

## 🧪 Тестирование

### Тестовые карты Stripe

**Успешная оплата:**
```
Номер: 4242 4242 4242 4242
Дата: любая будущая дата
CVC: любые 3 цифры
```

**Отклоненная карта:**
```
Номер: 4000 0000 0000 0002
```

**Требуется 3D Secure:**
```
Номер: 4000 0025 0000 3155
```

Подробнее: [Stripe Test Cards](https://stripe.com/docs/testing)

## 🚀 Деплой

### Vercel (рекомендуется)

1. Загрузите проект на GitHub
2. Подключите репозиторий к [Vercel](https://vercel.com)
3. Добавьте все переменные окружения в настройках проекта
4. Разверните приложение

### Настройка webhook в production

1. После деплоя получите URL вашего приложения
2. В [Stripe Dashboard → Webhooks](https://dashboard.stripe.com/webhooks)
3. Добавьте endpoint: `https://ваш-домен.com/api/webhooks/stripe`
4. Скопируйте signing secret и добавьте в переменные окружения

## 🔒 Безопасность

- ✅ Все API ключи хранятся в переменных окружения
- ✅ Webhook подписи верифицируются
- ✅ Firebase Admin SDK использует service account
- ✅ Stripe работает в режиме подписок (recurring payments)
- ✅ `.env.local` исключен из git

## 📝 Лицензия

MIT

#   a i - p o s t - g e n e r a t o r  
 