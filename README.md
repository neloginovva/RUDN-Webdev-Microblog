# RUDN Webdev Microblog

REST API на Express и PostgreSQL. Node.js 22.18+.

```sh
npm ci
```

Скопируйте `.env.example` в `.env` и укажите подключение к PostgreSQL. Затем выполните:

```sh
npm run db:reset
npm run dev
```

Проверка типов: `npx tsc`. API доступно на http://localhost:3001.

