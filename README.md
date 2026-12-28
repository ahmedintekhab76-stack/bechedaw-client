# Bechedaw.com (Client)

A community buy and sell marketplace for pre-owned goods with three roles: Admin, Seller and Buyer.

**Live URL:** https://bechedaw-intekhab.netlify.app/
**Server repository:** https://github.com/ahmedintekhab76-stack/bechedaw-server

## Key features
- Buy or Sell registration, seller approval, role based dashboards
- Listing approval, search, filter, sort and pagination
- Stripe payment with server side verification
- Orders, reviews, wishlist with price drop alerts, PDF receipt
- Bechedaw Assistant (Google Gemini) that recommends real listings
- Charts from MongoDB aggregation, notifications
- Dark mode, magnetic buttons, 3D tilt cards, scroll animations
- Google social login
- Shop all menu with 12 categories and 47 products
- Quick view, full screen photo viewer and detail guide pages
- Privacy policy page

## Test accounts
| Role | Email | Password |
|---|---|---|
| Admin | ahmedintekhab76@gmail.com | Demo123 |
| Seller | seller@bechedaw.com | Demo123 |
| Buyer | buyer@bechedaw.com | Demo123 |

Stripe test card: `4242 4242 4242 4242`

## npm packages
next, react, react-dom, better-auth, mongodb, tailwindcss, @tailwindcss/postcss, daisyui, motion, lucide-react, react-hot-toast, recharts, jspdf

## Run locally
1. `npm install`
2. Copy `.env.example` to `.env.local` and fill it
3. `npm run seed` (once)
4. `npm run dev` and open http://localhost:3000
