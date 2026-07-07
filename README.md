# Dr Pratik's Nirvana Skin & Hair Clinic — Website

A premium, fully responsive React website for the clinic: hero slider, hiring
portal, service pages, and WhatsApp/Gmail-powered booking & application forms.
No backend required.

## Tech Stack

- **React 18** + **Vite**
- **Tailwind CSS** (custom beige/brown "clay & espresso" theme)
- **Framer Motion** — page transitions, hover/scroll animations
- **AOS** — scroll-reveal animations
- **React Router DOM v6** — routing, including per-service detail pages
- **lucide-react** — icons

## Getting Started

```bash
npm install
npm run dev
```

Open the printed local URL (usually `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

## ⚙️ Before You Launch — Replace These Placeholders

All clinic contact details live in **one file**:
`src/data/clinicConfig.js`

Update:
- `phoneDisplay` / `phoneRaw` — real clinic phone number (WhatsApp uses `phoneRaw`)
- `email` — real clinic email
- `address` — confirmed clinic address
- `mapEmbedUrl` — swap in the real Google Maps embed link for the clinic
- `instagram` / `facebook` — real social links

All images are placeholders from `picsum.photos` (`src/data/services.js`,
`HeroSlider.jsx`, `Home.jsx`). Replace the `src`/`heroImage`/`beforeAfter`
URLs with real photography whenever it's ready — everything else (layout,
zoom-on-hover, aspect ratios) is already built to handle real photos.

## Project Structure

```
src/
  components/    Navbar, Footer, HeroSlider, ServiceCard, forms' shared UI, etc.
  pages/         Home, Hiring, ApplyForm, ServiceDetail, BookingForm
  data/          clinicConfig.js (contact info), services.js (service content)
  App.jsx        Routes + page transitions + loader
  main.jsx       React Router + app mount
```

## Routing

| Route              | Page                                   |
|--------------------|-----------------------------------------|
| `/`                | Home (hero, hiring teaser, services, why-join, about, contact) |
| `/hiring`          | Full nursing staff job description      |
| `/apply`           | Job application form (WhatsApp/Gmail)   |
| `/services/:slug`  | Service detail (skin-treatment, hair-treatment, laser-treatment, cosmetic-procedures) |
| `/booking`         | Appointment booking form (WhatsApp/Gmail), pre-selects the service if arrived from a service page |

## Notes

- **Back button + scroll position:** Home saves its scroll position as you
  browse and restores it automatically when you return via the browser back
  button, so visitors land back where they left off.
- **Forms don't need a server:** both forms build a pre-filled message and
  open either `wa.me` (WhatsApp Web/App) or a Gmail compose window — no
  backend, database, or email service required.
- **Reduced motion:** all animations respect `prefers-reduced-motion`.
