# Number Tracker — Telegram Mini App

Трекер вибраних чисел 0–36. Клікаєш число → воно записується в історію, а статистика показує, яке число ти обираєш найчастіше. Дані зберігаються в Telegram Cloud Storage (прив'язано до акаунта, синхронізується між пристроями), з фолбеком на `localStorage` поза Telegram.

## Стек

- React, Vite, TypeScript
- SCSS Modules
- Telegram WebApp JS SDK

## Команди

```bash
npm install
npm run dev       # локальна розробка, http://localhost:5173
npm run build     # продакшн-збірка у dist/
npm run preview   # перегляд збірки
```

## Як підключити до Telegram

Telegram Mini App — це просто веб-сторінка, яку Telegram відкриває у вбудованому браузері. Для цього потрібні: (1) бот, (2) HTTPS-хостинг для цього застосунку, (3) посилання на нього, прикріплене до бота.

### 1. Створити бота

1. Відкрий [@BotFather](https://t.me/BotFather) в Telegram.
2. Напиши `/newbot`, дай боту ім'я та юзернейм (має закінчуватись на `bot`).
3. BotFather видасть токен — збережи його (знадобиться, якщо захочеш додати серверну логіку).

### 2. Задеплоїти застосунок (потрібен публічний HTTPS-URL)

Найпростіше — Vercel (безкоштовно):

```bash
npm install -g vercel
vercel
```

Або через сайт [vercel.com](https://vercel.com): підключи цю папку/репозиторій, Vercel сам визначить, що це Vite-проєкт, і задеплоїть. Отримаєш URL типу `https://number-tracker.vercel.app`.

Альтернативи: Netlify, GitHub Pages, Cloudflare Pages — головна вимога Telegram: сторінка має бути на **HTTPS**.

### 3. Прив'язати URL до бота

У @BotFather:

1. `/mybots` → обери свого бота → **Bot Settings** → **Menu Button** → **Configure Menu Button**.
2. Введи свій HTTPS-URL (напр. `https://number-tracker.vercel.app`) і текст кнопки (напр. "Відкрити трекер").

Тепер біля поля вводу в чаті з ботом з'явиться кнопка, яка відкриває застосунок як Telegram Mini App — з доступом до `window.Telegram.WebApp` та Cloud Storage.

(Альтернатива: `/newapp` в @BotFather створює повноцінний Web App з власною inline-кнопкою в повідомленнях — корисно, якщо хочеш ділитись застосунком не тільки через меню бота.)

## Примітка про Cloud Storage

Telegram Cloud Storage доступний, починаючи з Bot API 6.9. Якщо клієнт користувача старіший або застосунок відкрито поза Telegram (звичайний браузер), дані автоматично зберігаються в `localStorage` — застосунок працює однаково в обох випадках.
