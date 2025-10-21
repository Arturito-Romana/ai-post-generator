# 🚀 Руководство по развертыванию

## Подготовка к деплою

### 1. Переключение Stripe на Production mode

1. В [Stripe Dashboard](https://dashboard.stripe.com) переключитесь с Test mode на Live mode
2. Создайте продукт и цену для production (или используйте существующий)
3. Получите новые ключи для production:
   - Secret key (начинается с `sk_live_`)
   - Price ID для продакшена

### 2. Настройка переменных окружения для production

Создайте файл с переменными для production:

```env
# OpenAI
OPENAI_API_KEY=sk-proj-...

# Stripe (PRODUCTION KEYS!)
STRIPE_SECRET_KEY=sk_live_...
STRIPE_PRICE_ID=price_...
STRIPE_WEBHOOK_SECRET=whsec_... # Получите после настройки webhook

# Firebase
FIREBASE_SERVICE_ACCOUNT_KEY={"type":"service_account",...}

# App
NEXT_PUBLIC_BASE_URL=https://ваш-домен.com
```

## Деплой на Vercel

### Шаг 1: Подготовка репозитория

```bash
# Инициализируйте git (если еще не сделали)
git init
git add .
git commit -m "Initial commit"

# Создайте репозиторий на GitHub и загрузите код
git remote add origin https://github.com/ваш-username/ваш-repo.git
git branch -M main
git push -u origin main
```

### Шаг 2: Создание проекта на Vercel

1. Перейдите на [vercel.com](https://vercel.com)
2. Нажмите "Add New Project"
3. Импортируйте ваш GitHub репозиторий
4. Настройте проект:
   - **Framework Preset**: Next.js
   - **Build Command**: `npm run build`
   - **Output Directory**: `.next`

### Шаг 3: Настройка переменных окружения

1. В настройках проекта Vercel перейдите в **Environment Variables**
2. Добавьте все переменные из вашего файла:

```
OPENAI_API_KEY
STRIPE_SECRET_KEY
STRIPE_PRICE_ID
STRIPE_WEBHOOK_SECRET (временно оставьте пустым)
FIREBASE_SERVICE_ACCOUNT_KEY
NEXT_PUBLIC_BASE_URL
```

⚠️ **Важно**: Для `FIREBASE_SERVICE_ACCOUNT_KEY` вставьте весь JSON как одну строку.

### Шаг 4: Деплой

1. Нажмите "Deploy"
2. Дождитесь завершения сборки
3. Получите URL вашего приложения (например, `https://ваш-проект.vercel.app`)

### Шаг 5: Настройка Stripe Webhook для production

1. Перейдите в [Stripe Dashboard → Webhooks](https://dashboard.stripe.com/webhooks)
2. Убедитесь, что вы в **Live mode** (не Test)
3. Нажмите **+ Add endpoint**
4. Введите URL: `https://ваш-домен.vercel.app/api/webhooks/stripe`
5. Выберите события для отслеживания:
   - ✅ `checkout.session.completed`
   - ✅ `customer.subscription.deleted`
   - ✅ `customer.subscription.updated`
6. Нажмите **Add endpoint**
7. Скопируйте **Signing secret** (начинается с `whsec_`)
8. Вернитесь в Vercel → Environment Variables
9. Обновите `STRIPE_WEBHOOK_SECRET` с новым значением
10. Сделайте redeploy проекта в Vercel

## Деплой на другие платформы

### Railway

1. Перейдите на [railway.app](https://railway.app)
2. Создайте новый проект из GitHub репозитория
3. Добавьте переменные окружения
4. Railway автоматически определит Next.js и развернет приложение

### Netlify

```bash
npm install -g netlify-cli
netlify login
netlify init
netlify deploy --prod
```

Добавьте переменные окружения через Netlify Dashboard.

## Настройка кастомного домена

### На Vercel:

1. Перейдите в настройки проекта → Domains
2. Добавьте ваш домен
3. Настройте DNS записи согласно инструкциям Vercel
4. Обновите `NEXT_PUBLIC_BASE_URL` на ваш новый домен
5. Обновите Stripe webhook URL на новый домен

## Firestore Security Rules

Настройте правила безопасности Firestore:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Пользователи могут читать только свои данные
    match /users/{userId} {
      allow read: if request.auth != null && request.auth.uid == userId;
      allow write: if false; // Только через Admin SDK
    }
    
    // Генерации могут читать только владельцы
    match /generations/{generationId} {
      allow read: if request.auth != null && 
                     resource.data.userId == request.auth.uid;
      allow write: if false; // Только через Admin SDK
    }
  }
}
```

## Мониторинг и логи

### Vercel Logs

```bash
# Установите Vercel CLI
npm i -g vercel

# Просмотр логов
vercel logs
```

### Stripe Dashboard

Мониторьте события webhook в [Stripe Dashboard → Developers → Webhooks](https://dashboard.stripe.com/webhooks)

### Firebase Console

Просматривайте данные в [Firebase Console → Firestore](https://console.firebase.google.com)

## Troubleshooting

### Webhook не работает на production

1. Проверьте URL webhook в Stripe Dashboard
2. Убедитесь, что используете Live mode webhook secret
3. Проверьте логи в Vercel
4. Проверьте, что endpoint доступен: `https://ваш-домен.com/api/webhooks/stripe`

### Переменные окружения не работают

1. Проверьте, что все переменные добавлены в Vercel
2. После обновления переменных сделайте redeploy
3. Убедитесь, что `NEXT_PUBLIC_` префикс используется только для публичных переменных

### Firestore ошибки подключения

1. Проверьте формат `FIREBASE_SERVICE_ACCOUNT_KEY` (должен быть валидный JSON)
2. Убедитесь, что Firestore Database создана
3. Проверьте правила безопасности Firestore

## Чеклист перед запуском

- [ ] Все ключи переключены на production (Stripe Live mode)
- [ ] Все переменные окружения добавлены на платформе деплоя
- [ ] Stripe webhook настроен и проверен
- [ ] Firebase Security Rules настроены
- [ ] Кастомный домен подключен (опционально)
- [ ] Тестовая оплата проведена успешно
- [ ] Логи проверены на отсутствие ошибок
- [ ] SSL сертификат активен (обычно автоматически)

## Рекомендации для production

1. **Мониторинг**: Настройте Sentry или аналог для отслеживания ошибок
2. **Аналитика**: Добавьте Google Analytics или Plausible
3. **Rate Limiting**: Добавьте ограничения на API endpoints
4. **Резервное копирование**: Настройте бэкапы Firestore
5. **Email уведомления**: Настройте отправку писем при подписке/отмене

## Масштабирование

При росте нагрузки рассмотрите:
- Кэширование ответов OpenAI
- Использование Edge Functions
- CDN для статических ресурсов
- Database indexing в Firestore
- Очередь задач для webhook обработки


