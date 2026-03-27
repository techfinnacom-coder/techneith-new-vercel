# Techneith Website — Next.js (Pages Router)

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Header.jsx       # Navbar with mega menu + mobile drawer
│   ├── Footer.jsx       # Site footer with links + social
│   ├── Layout.jsx       # Wraps Header + Footer around pages
│   ├── SEO.jsx          # <Head> meta/OG/Twitter/structured data
│   ├── SectionHeading.jsx
│   ├── ProductCard.jsx
│   ├── BlogCard.jsx
│   ├── ServiceCard.jsx
│   ├── StarRating.jsx
│   ├── ContactForm.jsx
│   ├── TestimonialCarousel.jsx
│   └── MilestoneStats.jsx
├── data/
│   └── siteData.js      # All site content: products, services, blogs, etc.
├── pages/
│   ├── _app.js
│   ├── _document.js
│   ├── index.js         # Home page
│   ├── about-us.js
│   ├── contact-us.js
│   ├── odoo-services.js
│   ├── 404.js
│   ├── sitemap.xml.js   # Auto-generated sitemap
│   ├── api/
│   │   └── contact.js   # Contact form API (wire up your email service)
│   ├── products/
│   │   ├── index.js     # Products listing
│   │   └── [slug].js    # Product detail (dynamic)
│   └── blogs/
│       ├── index.js     # Blog listing
│       └── [slug].js    # Blog detail (dynamic)
├── styles/
│   └── globals.css      # Tailwind + custom styles
└── utils/
    └── sitemap.js       # Sitemap generation helper
```

## Required Assets

Place these images in `public/images/`. Names must match exactly.

### Core branding
- `techneith-logo.png` — Main logo (from /static/images/techneith-logo.png)
- `odoo-ready-partner.png` — Odoo badge (screenshot from header)
- `favicon.ico`
- `og-default.jpg` — Default Open Graph image (1200x630)

### Hero section
- `hero/one-click-setup.png`
- `hero/tableau-setup.png`
- `hero/react-odoo.png`
- `dotted.png` — Dotted pattern background

### Category card icons (small ~32px icons)
- `icons/connector.png`
- `icons/dashboard.png`
- `icons/react.png`

### Product images
- `biconnectorillustration.jpeg` (from /static/images/power_bi_connector/)
- `tableauillustrator.jpeg` (from /static/images/tableau_direct_connector/)
- `advancedconnector.jpeg`

### Dashboard feature icons (~70px)
- `icons/plug-play.png`
- `icons/realtime.png`
- `icons/cost.png`
- `icons/chat.png`
- `icons/users.png`
- `icons/location.png`

### Service images (~100px)
- `service/innovation.png`
- `service/contact1.png`
- `service/contact2.png`
- `service/contact3.png`
- `service/paint.png`
- `service/migration.png`
- `service/react.png`

### Odoo services page floating logos
- `nav/odoo-logo.png`
- `nav/powerBiBg.png`
- `nav/tableauLogo.png`
- `react.png`

### Power BI section
- `power_bi_connector/top3images2.png`

### About Us
- `team/artboard9.png`
- `wave-bg.png` — Wave/gradient background
- `icons/innovation.png`
- `icons/quality.png`
- `icons/support.png`
- `milestone-1.png` through `milestone-4.png` (small icons)

### Odoo services "Why choose us" icons
- `icons/team.png`
- `icons/pricing.png`
- `icons/global.png`

### Contact page
- `contact-hero.png`

### Client logos (Trusted By section)
- `client-logos/buck_gardner.jpeg`
- `client-logos/hexabt.png`
- `client-logos/brainpack.png`
- `client-logos/jesal.png`
- `client-logos/odoobots.png`
- `client-logos/enterprise.png`
- `client-logos/global_trade.png`

### Blog placeholder images
- `blogs/react-odoo.jpg`
- `blogs/powerbi-odoo.jpg`
- `blogs/bi-odoo.jpg`
- `blogs/dashboards.jpg`
- `blogs/case-study.jpg`
- `blogs/small-business.jpg`

### Social icons (Footer, ~20px)
- `social/email.png`
- `social/instagram.png`
- `social/twitter.png`
- `social/linkedin.png`
- `social/facebook.png`

## SEO Features

- Per-page `<title>`, `<meta description>`, canonical URLs
- Open Graph + Twitter Card meta tags
- JSON-LD structured data (Organization, Product, ContactPage)
- Auto-generated `sitemap.xml` at `/sitemap.xml`
- `robots.txt` in `/public`
- Google Analytics (GA4) via gtag
- Semantic HTML with proper heading hierarchy
- Image `alt` tags throughout
- `rel="canonical"` on every page

## Customization

All site content lives in `src/data/siteData.js`:
- Products, services, testimonials, blogs, milestones
- Navigation structure
- Social links, company info

To add a new product: add an entry to the `PRODUCTS` array.
To add a new blog: add an entry to the `BLOGS` array.
Pages are generated automatically via `getStaticPaths`.

## Contact Form

The contact form POSTs to `/api/contact`. Currently logs to console.
Wire up your email provider (SendGrid, Resend, Nodemailer, etc.) in
`src/pages/api/contact.js`.
