# ⚡ Быстрый старт

## 5 минут до первого запуска

### 1️⃣ Установка зависимостей
```bash
npm install
```

### 2️⃣ Настройка переменных окружения

Создайте файл `.env.local`:
```bash
copy env-template.txt .env.local  # Windows
cp env-template.txt .env.local    # Linux/Mac
```

### 3️⃣ Минимальная конфигурация (для тестирования)

Откройте `.env.local` и добавьте **только** OpenAI ключ:
```env
OPENAI_API_KEY=sk-your-key-here
```

Получите ключ: [https://platform.openai.com/api-keys](https://platform.openai.com/api-keys)

### 4️⃣ Запуск
```bash
npm run dev
```

Откройте [http://localhost:3000](http://localhost:3000) 🎉

---

## Для полной функциональности (с подписками)

### Дополнительно настройте:

**Stripe** (для системы подписок):
```env
STRIPE_SECRET_KEY=sk_test_...
STRIPE_PRICE_ID=price_...
STRIPE_WEBHOOK_SECRET=whsec_...
```

**Firebase** (для хранения данных):
```env
FIREBASE_SERVICE_ACCOUNT_KEY={"type":"service_account",...}
```

**App URL**:
```env
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

### Запуск с webhook (для подписок):

Терминал 1:
```bash
npm run dev
```

Терминал 2:
```bash
stripe listen --forward-to localhost:3000/api/webhooks/stripe
```

---

## Полные инструкции

- **Stripe**: См. [STRIPE_SETUP.md](./STRIPE_SETUP.md)
- **Production**: См. [DEPLOYMENT.md](./DEPLOYMENT.md)
- **Общее**: См. [README.md](./README.md)

## Тестовые данные

**Stripe тестовая карта:**
- Номер: `4242 4242 4242 4242`
- Дата: любая будущая
- CVC: любые 3 цифры

## Возможные проблемы

❌ **"OpenAI API ключ не настроен"**
→ Проверьте `.env.local` и перезапустите сервер

❌ **Порт 3000 занят**
→ `npm run dev -- -p 3001`

❌ **Stripe webhook не работает**
→ Убедитесь, что `stripe listen` запущен

## Минимальная функциональность

С одним только OpenAI ключом работает:
- ✅ Генерация постов
- ✅ Все платформы
- ✅ Базовый UI

Не работает без дополнительной настройки:
- ❌ Система лимитов
- ❌ Подписки Pro
- ❌ Сохранение истории

Этого достаточно для знакомства с проектом!


