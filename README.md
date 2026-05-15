# Svitart Deko — корпоративний сайт

Сучасний каталоговий сайт для компанії **Svitart Deko** (Харків, Україна): металеві двері, ворота, решітки, ролети, козирки, огорожі, ковані вироби, МДФ фасади, міжкімнатні двері та металопластикові вікна.

## Технології

- **React 18** + **Vite 5**
- **React Router 6**
- CSS з дизайн-токенами (кольори, типографіка, відступи)

## Запуск

```bash
npm install
npm run dev
```

Відкрийте в браузері: [http://localhost:5173](http://localhost:5173)

Збірка для продакшену:

```bash
npm run build
npm run preview
```

## Структура проєкту

- `src/components/layout` — Header, Footer, Layout
- `src/components/sections` — секції головної (Hero, Advantages, Categories, тощо)
- `src/components/ui` — Button, Card, Container, Accordion, SectionTitle, TrustBadge, SocialIcons
- `src/pages` — Home, Products, Category, ProductDetails, About, Portfolio, Customers, Contacts
- `src/data` — categories, products, reviews, faq, portfolio (дані для каталогу та контенту)
- `src/styles` — globals.css, tokens.css

## Контакти на сайті

- Адреса: Харків, вул. Пушкінська 56
- Телефони: +38 (067) 752-79-69, +38 (095) 322-92-83
- Email: info@svitart-deko.com.ua

## Документація

- `docs/ARCHITECTURE.md` — карта сайту, структура сторінок, компоненти
- `docs/TOKENS.md` — дизайн-токени (кольори, типографіка, відступи)
