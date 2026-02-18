# Consultix Technologies React Website

Industry-grade multi-page React frontend for Consultix Technologies.

## Tech Stack

- React + Vite
- React Router (multi-page routes)
- AOS (scroll animations)
- Swiper (partner/testimonial sliders)
- Font Awesome icons

## Project Structure

```text
consultix-site/
├─ index.html
├─ package.json
├─ vite.config.js
├─ .env
├─ .env.example
├─ src/
│  ├─ App.jsx
│  ├─ main.jsx
│  ├─ styles.css
│  ├─ data/
│  │  └─ siteData.js
│  ├─ hooks/
│  │  ├─ useTheme.js
│  │  └─ themeContext.js
│  ├─ layout/
│  │  ├─ MainLayout.jsx
│  │  ├─ Navbar.jsx
│  │  └─ Footer.jsx
│  ├─ components/
│  │  ├─ FAQAccordion.jsx
│  │  ├─ FloatingActions.jsx
│  │  ├─ NewsletterCard.jsx
│  │  ├─ PageHero.jsx
│  │  ├─ PartnerSlider.jsx
│  │  ├─ SectionHeader.jsx
│  │  └─ TestimonialSlider.jsx
│  ├─ pages/
│  │  ├─ HomePage.jsx
│  │  ├─ ServicesPage.jsx
│  │  ├─ ProductsPage.jsx
│  │  ├─ CaseStudiesPage.jsx
│  │  ├─ BlogPage.jsx
│  │  ├─ CareersPage.jsx
│  │  └─ ContactPage.jsx
│  └─ utils/
│     └─ api.js
└─ public/
```

## Run Locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Routes

- `/`
- `/services`
- `/products`
- `/case-studies`
- `/blog`
- `/careers`
- `/contact`

## Environment Variables

Set these in `.env`:

- `VITE_CONTACT_API_URL`
- `VITE_CONTACT_API_KEY`
- `VITE_WHATSAPP_NUMBER`

Contact form sends to API only when `VITE_CONTACT_API_URL` is configured.
