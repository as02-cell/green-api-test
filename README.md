# GREEN-API: тестовая HTML-страница

Тестовое задание на должность «Специалист технической поддержки 2 линии».

Страница вызывает четыре метода [GREEN-API](https://green-api.com/docs/):

| Кнопка | Метод | HTTP |
|---|---|---|
| getSettings | [GetSettings](https://green-api.com/docs/api/account/GetSettings/) | GET |
| getStateInstance | [GetStateInstance](https://green-api.com/docs/api/account/GetStateInstance/) | GET |
| sendMessage | [SendMessage](https://green-api.com/docs/api/sending/SendMessage/) | POST |
| sendFileByUrl | [SendFileByUrl](https://green-api.com/docs/api/sending/SendFileByUrl/) | POST |

Ответ каждого метода выводится в поле «Ответ» справа, оно только для чтения.

## Как пользоваться

1. В [личном кабинете GREEN-API](https://console.green-api.com/) создайте инстанс на бесплатном тарифе «Разработчик».
2. Отсканируйте QR-код в WhatsApp и подключите номер к инстансу.
3. Откройте страницу и введите `idInstance` и `ApiTokenInstance`. Если в кабинете указан свой `apiUrl`, впишите его в поле «apiUrl» (по умолчанию `https://api.greenapi.com`).
4. Нажмите **getSettings** и **getStateInstance**, затем укажите номер получателя (с кодом страны, например `77771234567`) и отправьте сообщение кнопкой **sendMessage** или файл по ссылке кнопкой **sendFileByUrl**.

## Как устроено

- Чистые HTML, CSS и JavaScript, без сборки и зависимостей.
- Запросы идут напрямую из браузера по формату `{apiUrl}/waInstance{idInstance}/{method}/{apiTokenInstance}`.
- Номер телефона превращается в `chatId` вида `77771234567@c.us`. Готовый `chatId` (например, группы `…@g.us`) можно вставить как есть.
- Для `sendFileByUrl` имя файла берётся из ссылки.
- Ошибки (пустые поля, неверный номер, ответ сервера с кодом ошибки) тоже выводятся в поле «Ответ».
- Токен никуда не сохраняется и живёт только в открытой вкладке.

## Файлы

- `index.html` — разметка по макету из задания
- `style.css` — стили, есть адаптив для телефона
- `app.js` — вызовы методов GREEN-API

## Запуск локально

Откройте `index.html` в браузере. Сервер не нужен.
