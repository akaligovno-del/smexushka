СЕРВЕР СМЕШАКУШЕК

1. Установи Node.js LTS.
2. Открой терминал в этой папке.
3. Выполни:
   npm install
   npx wrangler login
4. Создай бесплатную D1-базу:
   npx wrangler d1 create smeshakushki-db
5. Скопируй выданный database_id в wrangler.toml вместо PASTE_DATABASE_ID_HERE.
6. Создай таблицы:
   npx wrangler d1 execute smeshakushki-db --remote --file=schema.sql
7. Опубликуй сервер:
   npx wrangler deploy

После публикации проверь адрес:
   https://ТВОЙ-АДРЕС.workers.dev/health

ВАЖНО
Этот Worker подготовлен как серверный слой. Для полной замены PeerJS клиентская часть должна использовать адрес Worker в формате:
   wss://ТВОЙ-АДРЕС.workers.dev/room/ШЕСТЬ_ЦИФР
