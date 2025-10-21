# 🚀 Деплой на Vercel - Пошаговая инструкция

## Вариант 1: Деплой через Web UI (Рекомендуется)

### Шаг 1: Подготовка GitHub репозитория

1. Перейдите на [github.com](https://github.com) и создайте новый репозиторий
2. Загрузите файлы проекта:

**Если Git не установлен:**
- Скачайте [Git](https://git-scm.com/download/win)
- Установите и перезапустите терминал

**Инициализация репозитория:**
```bash
git init
git add .
git commit -m "Initial commit: AI Post Generator"
git branch -M main
git remote add origin https://github.com/ваш-username/ваш-репозиторий.git
git push -u origin main
```

### Шаг 2: Подключение к Vercel

1. Перейдите на [vercel.com](https://vercel.com)
2. Нажмите **"Add New Project"**
3. Импортируйте ваш GitHub репозиторий
4. Vercel автоматически определит Next.js проект

### Шаг 3: Настройка переменных окружения

В настройках проекта Vercel добавьте следующие переменные:

#### ✅ Обязательные переменные:

**1. OPENAI_API_KEY**
```
sk-proj-ваш_ключ_здесь
```
Получить: [https://platform.openai.com/api-keys](https://platform.openai.com/api-keys)

**2. STRIPE_SECRET_KEY**
```
sk_test_ваш_тестовый_ключ_здесь
```
Для production используйте `sk_live_...`  
Получить: [https://dashboard.stripe.com/apikeys](https://dashboard.stripe.com/apikeys)

**3. STRIPE_PRICE_ID**
```
price_ваш_price_id_здесь
```
Создайте продукт в Stripe Dashboard → Products

**4. FIREBASE_SERVICE_ACCOUNT_KEY**
```json
{"type":"service_account","project_id":"ваш-проект","private_key_id":"...","private_key":"-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n","client_email":"...","client_id":"...","auth_uri":"https://accounts.google.com/o/oauth2/auth","token_uri":"https://oauth2.googleapis.com/token","auth_provider_x509_cert_url":"https://www.googleapis.com/oauth2/v1/certs","client_x509_cert_url":"..."}
```
⚠️ **Важно**: Вставьте весь JSON как одну строку  
Получить: Firebase Console → Project Settings → Service Accounts → Generate new private key

**5. NEXT_PUBLIC_BASE_URL**
```
https://ваш-проект.vercel.app
```
Будет доступен после первого деплоя (можно обновить позже)

**6. STRIPE_WEBHOOK_SECRET**
```
whsec_временно_оставьте_пустым
```
Получите после настройки webhook (следующий шаг)

### Шаг 4: Деплой

1. Нажмите **"Deploy"**
2. Дождитесь завершения сборки (~2-3 минуты)
3. Получите URL проекта: `https://ваш-проект.vercel.app`

### Шаг 5: Настройка Stripe Webhook

1. Перейдите в [Stripe Dashboard → Webhooks](https://dashboard.stripe.com/webhooks)
2. Убедитесь, что вы в нужном режиме (Test/Live)
3. Нажмите **"+ Add endpoint"**
4. Введите URL:
   ```
   https://ваш-проект.vercel.app/api/webhooks/stripe
   ```
5. Выберите события:
   - ✅ `checkout.session.completed`
   - ✅ `customer.subscription.deleted`
   - ✅ `customer.subscription.updated`
6. Нажмите **"Add endpoint"**
7. Скопируйте **Signing secret** (начинается с `whsec_`)
8. Вернитесь в Vercel → Settings → Environment Variables
9. Обновите `STRIPE_WEBHOOK_SECRET` новым значением
10. Сделайте **Redeploy** проекта

### Шаг 6: Проверка работоспособности

#### ✅ Тест 1: Генерация постов
1. Откройте `https://ваш-проект.vercel.app`
2. Введите тему поста
3. Выберите платформу
4. Нажмите "Сгенерировать пост"
5. **Ожидаемый результат**: Пост сгенерирован, показано "Осталось генераций: 2"

#### ✅ Тест 2: Лимиты Free плана
1. Сгенерируйте 3 поста
2. Попробуйте сгенерировать 4-й
3. **Ожидаемый результат**: Ошибка "Достигнут дневной лимит"

#### ✅ Тест 3: Подписка Pro
1. Перейдите на `/pricing`
2. Нажмите "Перейти на Pro"
3. Используйте тестовую карту: `4242 4242 4242 4242`
4. Завершите оплату
5. **Ожидаемый результат**: 
   - Редирект на главную с `?success=true`
   - Статус "⭐ Pro Plan - Безлимит"
   - В Firestore: `isPro: true`

#### ✅ Тест 4: Webhook
1. Проверьте Stripe Dashboard → Webhooks → ваш endpoint
2. Должны быть события с статусом "Succeeded"
3. Проверьте Vercel Functions Logs
4. **Ожидаемый результат**: Нет ошибок 400/500

---

## Вариант 2: Деплой через Vercel CLI

### Установка Vercel CLI

```bash
npm install -g vercel
```

### Авторизация

```bash
vercel login
```

### Деплой

```bash
# Первый деплой (preview)
vercel

# Production деплой
vercel --prod
```

### Добавление переменных окружения через CLI

```bash
# Добавить переменную
vercel env add OPENAI_API_KEY production

# Посмотреть переменные
vercel env ls
```

---

## Troubleshooting

### ❌ Ошибка "OpenAI API ключ не настроен"

**Решение:**
1. Проверьте переменную `OPENAI_API_KEY` в Vercel
2. Убедитесь, что ключ начинается с `sk-`
3. Сделайте Redeploy проекта

### ❌ Webhook возвращает 500

**Решение:**
1. Проверьте `STRIPE_WEBHOOK_SECRET`
2. Проверьте `FIREBASE_SERVICE_ACCOUNT_KEY` (валидный JSON)
3. Посмотрите логи: Vercel → Functions → Logs

### ❌ Firestore ошибки

**Решение:**
1. Убедитесь, что Firestore Database создана
2. Проверьте формат `FIREBASE_SERVICE_ACCOUNT_KEY`
3. Убедитесь, что Service Account имеет права

### ❌ Build failed

**Решение:**
1. Проверьте логи сборки в Vercel
2. Попробуйте собрать локально: `npm run build`
3. Проверьте `package.json` dependencies

---

## Мониторинг

### Vercel Dashboard
- **Deployments**: История деплоев
- **Functions**: Логи API routes
- **Analytics**: Посещаемость

### Stripe Dashboard
- **Payments**: История платежей
- **Subscriptions**: Активные подписки
- **Webhooks**: Статус событий

### Firebase Console
- **Firestore**: Данные пользователей
- **Usage**: Квоты и лимиты

---

## Переход на Production

Когда готовы к запуску:

1. **Stripe**: Переключите на Live mode
   - Получите новые ключи (`sk_live_...`)
   - Создайте продукт в Live mode
   - Настройте webhook для production

2. **Vercel**: Обновите переменные
   - `STRIPE_SECRET_KEY` → live ключ
   - `STRIPE_PRICE_ID` → live price ID
   - `STRIPE_WEBHOOK_SECRET` → live webhook secret

3. **Domain**: Настройте кастомный домен
   - Vercel → Settings → Domains
   - Добавьте ваш домен
   - Обновите `NEXT_PUBLIC_BASE_URL`

4. **Тестирование**: Проведите реальный платеж
   - Используйте реальную карту
   - Проверьте все функции
   - Отмените тестовую подписку

---

## Чеклист деплоя

- [ ] GitHub репозиторий создан
- [ ] Проект импортирован в Vercel
- [ ] Все 6 переменных окружения добавлены
- [ ] Первый деплой успешен
- [ ] Stripe webhook настроен
- [ ] Webhook secret обновлен в Vercel
- [ ] Redeploy выполнен
- [ ] Генерация постов работает
- [ ] Лимиты работают
- [ ] Подписка работает
- [ ] Webhook события обрабатываются
- [ ] Firestore обновляется

✅ Готово к использованию!


