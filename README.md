# TIM&LILY — 5-страничный сайт

Структура проекта:

```
timlily/
├── html/          — страницы
├── css/           — стили
├── js/            — скрипты
└── assets/        — изображения (QR и др.)
```

## Страницы

| Файл | Назначение |
|------|------------|
| `html/index.html` | Курсы на 40 языках, приветствие, соглашение |
| `html/library.html` | Библиотека книг, форма (2 поля) |
| `html/polyglot.html` | Игра «Полиглот», клеверы и черепашка |
| `html/payment.html` | Оплата по QR |
| `html/contacts.html` | О нас, Formspree, чат Telegram |
| `html/terms.html` | Пользовательское соглашение |
| `html/privacy.html` | Политика конфиденциальности |

Откройте в браузере: `html/index.html`

## Formspree

В `library.html` и `contacts.html` замените `YOUR_FORM_ID` в URL:

`https://formspree.io/f/YOUR_FORM_ID`

На странице библиотеки в форме только поля `email` и `message`.

## QR

Положите файл QR в `assets/` и укажите путь в `payment.html` вместо `qr-placeholder.svg`.

## Книги

```
books/preview/{код языка}/oznakomlenie.txt   — скачивание с сайта
books/full/{код языка}/                      — полные версии после оплаты
```

Замените `oznakomlenie.txt` на свой PDF в той же папке и при необходимости измените `PREVIEW_FILENAME` в `js/library.js`.

**Подробно:** [books/README2.md](books/README2.md)
