# 🔧 Настройка Stripe

## Шаг 1: Создание аккаунта Stripe

1. Зарегистрируйтесь на [https://stripe.com](https://stripe.com)
2. Активируйте тестовый режим (переключатель "Test mode" в правом верхнем углу)

## Шаг 2: Получение API ключей

1. Перейдите в [Dashboard → Developers → API Keys](https://dashboard.stripe.com/apikeys)
2. Скопируйте **Secret key** (начинается с `sk_test_`)
3. Добавьте в `.env.local`:
```
STRIPE_SECRET_KEY=sk_test_ваш_ключ_здесь
```

## Шаг 3: Создание продукта и цены

### Через Dashboard (визуально):

1. Перейдите в [Products](https://dashboard.stripe.com/products)
2. Нажмите **+ Add Product**
3. Заполните форму:
   - **Name**: Pro Plan
   - **Description**: Безлимитная генерация постов
   - **Price**: $5.00
   - **Billing period**: Monthly (Recurring)
4. Нажмите **Save product**
5. Скопируйте **Price ID** (начинается с `price_`)
6. Добавьте в `.env.local`:
```
STRIPE_PRICE_ID=price_ваш_price_id_здесь
```

### Через Stripe CLI (альтернатива):

```bash
stripe products create \
  --name="Pro Plan" \
  --description="Безлимитная генерация постов"

stripe prices create \
  --product=prod_ваш_product_id \
  --unit-amount=500 \
  --currency=usd \
  --recurring[interval]=month
```

## Шаг 4: Настройка вебхука

### Для локальной разработки (Stripe CLI):

1. Установите [Stripe CLI](https://stripe.com/docs/stripe-cli)

2. Авторизуйтесь:
```bash
stripe login
```

3. Запустите прослушивание вебхуков:
```bash
stripe listen --forward-to localhost:3000/api/webhooks/stripe
```

4. Скопируйте **webhook signing secret** (начинается с `whsec_`)
5. Добавьте в `.env.local`:
```
STRIPE_WEBHOOK_SECRET=whsec_ваш_секрет_здесь
```

6. Держите команду `stripe listen` запущенной во время разработки

### Для production:

1. Перейдите в [Webhooks](https://dashboard.stripe.com/webhooks)
2. Нажмите **+ Add endpoint**
3. Введите URL: `https://ваш-домен.com/api/webhooks/stripe`
4. Выберите события:
   - `checkout.session.completed`
   - `customer.subscription.deleted`
   - `customer.subscription.updated`
5. Нажмите **Add endpoint**
6. Скопируйте **Signing secret**
7. Добавьте в переменные окружения на сервере

## Шаг 5: Настройка Firebase

1. Перейдите в [Firebase Console](https://console.firebase.google.com)
2. Создайте проект или выберите существующий
3. Перейдите в **Project Settings → Service Accounts**
4. Нажмите **Generate new private key**
5. Скачайте JSON файл
6. Скопируйте содержимое файла и вставьте как одну строку в `.env.local`:

```
FIREBASE_SERVICE_ACCOUNT_KEY={"type":"service_account","project_id":"your-project",...}
```

7. Создайте Firestore Database:
   - В Firebase Console выберите **Firestore Database**
   - Нажмите **Create database**
   - Выберите режим (Production или Test mode)

## Шаг 6: Тестирование

### Тестовые карты Stripe:

**Успешная оплата:**
- Номер: `4242 4242 4242 4242`
- Дата: любая будущая дата
- CVC: любые 3 цифры
- ZIP: любой

**Отклоненная карта:**
- Номер: `4000 0000 0000 0002`

**Требуется 3D Secure:**
- Номер: `4000 0025 0000 3155`

### Проверка работы:

1. Запустите приложение:
```bash
npm run dev
```

2. В другом терминале запустите Stripe listener:
```bash
stripe listen --forward-to localhost:3000/api/webhooks/stripe
```

3. Откройте [http://localhost:3000/pricing](http://localhost:3000/pricing)

4. Нажмите "Перейти на Pro"

5. Используйте тестовую карту `4242 4242 4242 4242`

6. После успешной оплаты проверьте:
   - Консоль webhook listener должна показать событие `checkout.session.completed`
   - В Firestore должна появиться запись в коллекции `users` с `isPro: true`

## Переменные окружения (итоговый список)

```env
# OpenAI
OPENAI_API_KEY=sk-...

# Stripe
STRIPE_SECRET_KEY=sk_test_...
STRIPE_PRICE_ID=price_...
STRIPE_WEBHOOK_SECRET=whsec_...

# Firebase
FIREBASE_SERVICE_ACCOUNT_KEY={"type":"service_account",...}

# App
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

## Troubleshooting

### Webhook не работает
- Убедитесь, что `stripe listen` запущен
- Проверьте, что `STRIPE_WEBHOOK_SECRET` правильный
- Проверьте логи в консоли

### Firestore не обновляется
- Проверьте правильность `FIREBASE_SERVICE_ACCOUNT_KEY`
- Убедитесь, что Firestore Database создана
- Проверьте правила безопасности Firestore

### Checkout сессия не создается
- Проверьте `STRIPE_SECRET_KEY`
- Проверьте `STRIPE_PRICE_ID`
- Убедитесь, что Price активен в Stripe Dashboard

## Полезные ссылки

- [Stripe Dashboard](https://dashboard.stripe.com)
- [Stripe API Docs](https://stripe.com/docs/api)
- [Stripe CLI Docs](https://stripe.com/docs/stripe-cli)
- [Firebase Console](https://console.firebase.google.com)
- [Тестовые карты](https://stripe.com/docs/testing)


