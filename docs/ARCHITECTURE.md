# Svitart Deko — Architecture & Planning

## 1. Sitemap

```
/ (Home)
├── /products          — Каталог продукції
├── /products/:slug    — Категорія (наприклад /products/metalevi-dveri)
├── /products/:slug/:id — Деталі продукту
├── /about             — Про компанію
├── /portfolio         — Виконані проєкти
├── /customers         — Клієнти та відгуки
└── /contacts          — Контакти
```

---

## 2. Homepage Section Structure

| # | Section | Purpose |
|---|---------|--------|
| 1 | Hero | Headline, subheadline, 2 CTAs, trust indicators (27+ років, 10k+ клієнтів, індивідуальні рішення, монтаж) |
| 2 | Advantages | 4 cards: Надійний захист, Індивідуальне виготовлення, Якісні матеріали, Професійний монтаж |
| 3 | Product categories | Grid 10 categories with image, title, short description, "Детальніше", "Отримати розрахунок" |
| 4 | How we work | 5 steps: Заявка → Консультація → Замір → Виготовлення → Монтаж |
| 5 | Popular solutions | Highlighted product/solution cards |
| 6 | Completed projects | Gallery of portfolio items |
| 7 | Why choose Svitart Deko | Differentiators / USPs |
| 8 | Customer reviews | Testimonials carousel or grid |
| 9 | FAQ | Accordion |
| 10 | Final CTA | Consultation / callback block |
| 11 | Footer | Company, address, phones, email, hours, socials |

---

## 3. Page Structure (All Pages)

- **Home** — Sections as above.
- **Products** — Breadcrumb, page title, category filters/tabs, product grid, sidebar optional.
- **Category** — Breadcrumb, category hero, subcategories or product list, CTA.
- **ProductDetails** — Breadcrumb, gallery, specs, description, CTA (замовити / розрахунок).
- **About** — Hero, mission, team/values, numbers, CTA.
- **Portfolio** — Hero, filter by category, gallery grid, lightbox.
- **Customers** — Hero, reviews list, trust badges, CTA.
- **Contacts** — Hero, contact cards, callback form, map placeholder, messengers.

---

## 4. Component Architecture

### layout/
- `Header.jsx` — Sticky header, logo, nav, phone, CTA
- `Footer.jsx` — Columns: company, contacts, hours, socials
- `Layout.jsx` — Wraps pages with Header + Footer

### sections/ (homepage & reusable)
- `HeroSection.jsx`
- `AdvantagesSection.jsx`
- `CategoriesSection.jsx`
- `HowWeWorkSection.jsx`
- `PopularSolutionsSection.jsx`
- `PortfolioGallerySection.jsx`
- `WhySvitart DekoSection.jsx`
- `ReviewsSection.jsx`
- `FaqSection.jsx`
- `CtaSection.jsx`

### ui/
- `Button.jsx` — primary, secondary, outline
- `Card.jsx` — product/category card
- `Accordion.jsx` — FAQ
- `SectionTitle.jsx` — consistent section headings
- `Container.jsx` — max-width wrapper
- `SocialIcons.jsx`
- `TrustBadge.jsx`

### pages/
- `Home.jsx`, `Products.jsx`, `Category.jsx`, `ProductDetails.jsx`
- `About.jsx`, `Portfolio.jsx`, `Customers.jsx`, `Contacts.jsx`

---

## 5. Design Tokens (Summary)

- **Colors**: graphite (dark), warm white, muted red accent; neutrals for text/backgrounds.
- **Spacing**: 4/8/16/24/32/48/64/96/128 (scale).
- **Typography**: Strong sans-serif for headings, clean body font; clear hierarchy.
- **Radius**: cards 8–12px; buttons 6–8px.
- **Shadows**: subtle, industrial; no heavy gradients.

---

## 6. Ukrainian Placeholder Content

- All section titles, CTAs, and trust lines in Ukrainian as specified.
- Categories: 10 items with short descriptions.
- Steps: Заявка, Консультація, Замір, Виготовлення, Монтаж.
- Footer: Svitart Deko, адреса Пушкінська 56, телефони, email info@svitart-deko.com.ua, години роботи.
- Contacts page: contact cards, callback form, map placeholder, Telegram/WhatsApp/Viber.
