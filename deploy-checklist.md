# ✅ Чеклист деплоя на Vercel

Используйте этот чеклист для пошаговой проверки деплоя.

## Подготовка (5 мин)

- [ ] Git установлен на компьютере
- [ ] GitHub аккаунт создан
- [ ] Vercel аккаунт создан (можно через GitHub)
- [ ] Все API ключи получены:
  - [ ] OpenAI API Key
  - [ ] Stripe Secret Key (Test mode)
  - [ ] Stripe Price ID (продукт создан)
  - [ ] Firebase Service Account JSON

## GitHub (5 мин)

- [ ] Создан новый репозиторий на GitHub
- [ ] Репозиторий публичный или приватный (любой)
- [ ] Код загружен в репозиторий:
  ```bash
  git init
  git add .
  git commit -m "Initial commit"
  git remote add origin https://github.com/username/repo.git
  git push -u origin main
  ```

## Vercel - Первый деплой (10 мин)

- [ ] Проект импортирован в Vercel из GitHub
- [ ] Framework определен как Next.js
- [ ] Переменные окружения добавлены:

### Обязательные переменные:

- [ ] `OPENAI_API_KEY` = `sk-proj-...`
- [ ] `STRIPE_SECRET_KEY` = `sk_test_...`
- [ ] `STRIPE_PRICE_ID` = `price_...`
- [ ] `FIREBASE_SERVICE_ACCOUNT_KEY` = `{"type":"service_account",...}`
- [ ] `NEXT_PUBLIC_BASE_URL` = `https://your-project.vercel.app`
- [ ] `STRIPE_WEBHOOK_SECRET` = (пока пустое)

### Настройки переменных:

- [ ] Все переменные добавлены для **Production**
- [ ] `NEXT_PUBLIC_BASE_URL` будет обновлен после деплоя

- [ ] Нажата кнопка Deploy
- [ ] Деплой завершен успешно (зеленая галочка)
- [ ] Получен URL проекта: `https://________.vercel.app`
- [ ] Проект открывается в браузере

## Обновление Base URL (2 мин)

- [ ] Скопирован реальный URL проекта
- [ ] В Vercel → Settings → Environment Variables
- [ ] Обновлена переменная `NEXT_PUBLIC_BASE_URL`
- [ ] Значение: `https://ваш-реальный-url.vercel.app`
- [ ] Сохранено

## Stripe Webhook (5 мин)

- [ ] Открыт [Stripe Dashboard → Webhooks](https://dashboard.stripe.com/webhooks)
- [ ] Проверен режим (Test mode для тестирования)
- [ ] Нажато "+ Add endpoint"
- [ ] URL введен: `https://ваш-проект.vercel.app/api/webhooks/stripe`
- [ ] События выбраны:
  - [ ] `checkout.session.completed`
  - [ ] `customer.subscription.deleted`
  - [ ] `customer.subscription.updated`
- [ ] Endpoint создан
- [ ] Скопирован Signing secret (`whsec_...`)
- [ ] В Vercel обновлена переменная `STRIPE_WEBHOOK_SECRET`
- [ ] Значение: реальный webhook secret

## Финальный Redeploy (2 мин)

- [ ] В Vercel → Deployments
- [ ] Нажата кнопка "Redeploy" на последнем деплое
- [ ] Или сделан новый коммит в GitHub (автоматический деплой)
- [ ] Новый деплой завершен успешно

## Тестирование (10 мин)

### Тест 1: Основная функциональность

- [ ] Открыт `https://ваш-проект.vercel.app`
- [ ] Страница загружается корректно
- [ ] Форма видна и работает
- [ ] Введена тема поста: "Тестовый пост"
- [ ] Выбрана платформа: Instagram
- [ ] Нажата кнопка "Сгенерировать пост"
- [ ] Пост сгенерирован успешно
- [ ] Показано: "Осталось генераций сегодня: 2"

### Тест 2: Лимиты Free плана

- [ ] Сгенерирован 2-й пост (осталось: 1)
- [ ] Сгенерирован 3-й пост (осталось: 0)
- [ ] При попытке 4-й генерации появилась ошибка
- [ ] Текст ошибки: "Достигнут дневной лимит"

### Тест 3: Страница Pricing

- [ ] Открыт `/pricing`
- [ ] Видны 2 плана: Free и Pro
- [ ] Free план показывает "3 генерации в день"
- [ ] Pro план показывает "$5/мес, безлимит"

### Тест 4: Подписка Stripe

- [ ] На `/pricing` нажата кнопка "Перейти на Pro"
- [ ] Редирект на Stripe Checkout
- [ ] Введена тестовая карта:
  - Номер: `4242 4242 4242 4242`
  - Дата: `12/25`
  - CVC: `123`
  - Имя: Любое
- [ ] Оплата завершена успешно
- [ ] Редирект обратно на сайт с `?success=true`

### Тест 5: Pro статус

- [ ] После оплаты на главной странице виден бадж "⭐ Pro Plan - Безлимит"
- [ ] Можно генерировать посты без лимитов
- [ ] Кнопка "Тарифы" все еще видна

### Тест 6: Webhook и Firestore

- [ ] Открыт [Stripe Dashboard → Webhooks](https://dashboard.stripe.com/webhooks)
- [ ] Найден ваш endpoint
- [ ] Последнее событие: `checkout.session.completed`
- [ ] Статус: Succeeded ✓
- [ ] Открыт [Firebase Console → Firestore](https://console.firebase.google.com)
- [ ] В коллекции `users` появилась запись
- [ ] Поле `isPro: true`
- [ ] Поля `customerId` и `subscriptionId` заполнены

### Тест 7: Логи (опционально)

- [ ] Открыт Vercel → Functions → Logs
- [ ] Проверены логи `/api/generate` - нет ошибок
- [ ] Проверены логи `/api/webhooks/stripe` - нет ошибок
- [ ] Проверены логи `/api/create-checkout-session` - нет ошибок

## Дополнительно (опционально)

- [ ] Настроен кастомный домен в Vercel
- [ ] Обновлен `NEXT_PUBLIC_BASE_URL` на кастомный домен
- [ ] Обновлен Stripe webhook URL на кастомный домен
- [ ] SSL сертификат активен (автоматически в Vercel)
- [ ] Добавлен Sentry для мониторинга ошибок
- [ ] Добавлен Google Analytics

## Production (когда готовы к запуску)

- [ ] Stripe переключен на Live mode
- [ ] Получены Live ключи (`sk_live_...`)
- [ ] Создан продукт в Live mode Stripe
- [ ] Обновлены переменные в Vercel:
  - [ ] `STRIPE_SECRET_KEY` → live ключ
  - [ ] `STRIPE_PRICE_ID` → live price ID
- [ ] Создан новый webhook для Live mode
- [ ] Обновлен `STRIPE_WEBHOOK_SECRET` → live webhook secret
- [ ] Сделан Redeploy
- [ ] Проведен реальный тестовый платеж
- [ ] Тестовая подписка отменена

## Готово! 🎉

- [ ] Все тесты пройдены
- [ ] Ошибок нет
- [ ] Проект работает в продакшене
- [ ] URL проекта: `https://________________.vercel.app`

## Полезные ссылки для мониторинга

- **Vercel Dashboard**: https://vercel.com/dashboard
- **Stripe Dashboard**: https://dashboard.stripe.com
- **Firebase Console**: https://console.firebase.google.com
- **OpenAI Usage**: https://platform.openai.com/usage

---

**Примерное время на весь процесс: 30-40 минут**

Если возникли проблемы, см. `VERCEL_DEPLOY.md` → Troubleshooting


