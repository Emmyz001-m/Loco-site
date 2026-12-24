# NAL Client

React + TypeScript + Vite migration of the NAL customer storefront and admin dashboard.

## Run locally

```bash
pnpm install
copy .env.example .env.local
pnpm dev
```

Set `VITE_API_BASE_URL` to the NAL API including its `/api/v1` prefix. The frontend uses the server's HTTP-only `session` cookie, so the API must allow the client origin with credentials enabled.

For production, configure:

```env
VITE_API_BASE_URL=https://your-api-domain.com/api/v1
```

The Vercel SPA rewrite keeps client-side routes such as `/shop`, `/account`, and `/admin/orders` working after a refresh.

## Routes

- Customer: `/`, `/shop`, `/product/:slug`, `/login`, `/register`, `/verify-email`, `/account`, `/checkout`
- Admin: `/admin`, `/admin/products`, `/admin/customers`, `/admin/orders`, `/admin/broadcasts`, `/admin/settings`

The old HTML/CSS visual language and supplied images remain in use. API-provided product images take priority; files under `public/images` are fallback artwork only.

The client uses Redux for session/cart state and RTK Query for cached server state. No business data is persisted in localStorage.

## Manual integration checklist

- Register a customer and complete the Resend email-verification link.
- Sign in and confirm `/auth/me` restores the session after refresh.
- Browse categories, search products, open a product, and add a variant to the cart.
- Add an address, create a bank-transfer order, and upload payment proof.
- Sign in as admin and verify products, customers, orders, payment proofs, broadcasts, analytics, and sender settings.
