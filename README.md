# Shonkhonil — Heritage Fashion & Lifestyle Storefront

## Project Overview

Shonkhonil is a responsive heritage fashion and lifestyle storefront built for curated clothing and celebration wear in Bangladesh. The experience combines category discovery, promotional campaigns, featured and bestselling products, customer testimonials, social discovery, and newsletter engagement in a polished single-page storefront.

## Tech Stack

| Technology | Version |
| --- | --- |
| Next.js | 16.4.6 |
| React | 19.3.1 |
| React DOM | 19.3.1 |
| Tailwind CSS | ^4.3.5 |
| Tailwind CSS PostCSS | ^4.3.5 |
| ESLint | 9.39.5 |
| ESLint Config Next | 16.4.6 |
| Node.js | >=20.9.0 |

## Project Structure

```text
.
|-- README.md
|-- eslint.config.mjs
|-- jsconfig.json
|-- next.config.mjs
|-- package.json
|-- postcss.config.mjs
|-- public/
|   |-- assets/
|   |   |-- asset-1.png
|   |   |-- asset-2.jpg
|   |   |-- asset-3.jpg
|   |   |-- asset-4.jpg
|   |   |-- asset-5.jpg
|   |   |-- asset-6.jpg
|   |   |-- asset-7.jpg
|   |   |-- asset-8.jpg
|   |   |-- asset-9.jpg
|   |   |-- asset-10.png
|   |   |-- asset-11.jpg
|   |   |-- asset-12.jpg
|   |   |-- asset-13.jpg
|   |   |-- asset-14.jpg
|   |   |-- asset-15.jpg
|   |   |-- asset-16.jpg
|   |   |-- asset-17.jpg
|   |   |-- asset-18.jpg
|   |   |-- asset-19.jpg
|   |   `-- asset-20.png
|   `-- images/
|       |-- categories/
|       |-- sections/
|       |-- arrow-left.svg
|       |-- arrow-right.svg
|       |-- cart.svg
|       |-- category-arrow.svg
|       |-- customer-1.png
|       |-- customer-2.png
|       |-- hero-background.png
|       |-- logo.png
|       |-- profile.svg
|       |-- search.svg
|       |-- shop-arrow.svg
|       |-- sparkle.svg
|       |-- star.svg
|       |-- wishlist.svg
|       `-- ...
|-- src/
|   |-- app/
|   |   |-- globals.css
|   |   |-- layout.js
|   |   `-- page.js
|   `-- components/
|       |-- sections/
|       |   |-- BestSellers.js
|       |   |-- CategorySection.js
|       |   |-- CollectionShowcase.js
|       |   |-- FeaturedProducts.js
|       |   |-- Footer.js
|       |   |-- HeroSection.js
|       |   |-- InstaGallery.js
|       |   |-- Navbar.js
|       |   |-- NewsletterSection.js
|       |   |-- ProductCard.js
|       |   |-- PromoBanner.js
|       |   |-- Testimonials.js
|       |   `-- WhyChooseSection.js
|       `-- ui/
|           |-- Button.js
|           |-- Container.js
|           `-- inter.js
`-- ...
```

## Key Features

- Responsive hero experience with navigation, search, wishlist, cart, profile, and slide controls.
- Category browsing for three-piece suits, Pakistani dresses, sarees, kurtis, western wear, jewellery, bags, and accessories.
- Filterable and sortable featured-product presentation with pricing, discounts, ratings, and product actions.
- Promotional campaign, artisan collection, best-seller, testimonial, Instagram gallery, and newsletter sections.
- Reusable UI primitives for consistent layout and action styling.
- Next.js `Image` optimization and Tailwind CSS responsive utility styling.

## Local Setup & Installation

### Prerequisites

- Node.js 20.9 or newer
- npm

### Steps

```bash
git clone https://github.com/Sijan666/shonkhonilCollection.git
cd shonkhonilCollection
npm install
npm run dev
```

Open `http://localhost:3000` in a browser.

## Available Scripts

| Script | Command | Purpose |
| --- | --- | --- |
| Development | `npm run dev` | Start the Next.js development server |
| Production build | `npm run build` | Create an optimized production build |
| Production server | `npm run start` | Serve the production build |
| Lint | `npm run lint` | Run ESLint across the project |

## Author

**Majharul Islam**

GitHub: [https://github.com/Sijan666](https://github.com/Sijan666)
