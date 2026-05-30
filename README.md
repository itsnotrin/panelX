# JR PEPS — Demo Store + Admin

A dark, edgy **sample** e-commerce storefront with a full admin dashboard, discount
codes, and stubbed crypto / bank-transfer payments. Built with Next.js (App Router),
TypeScript, Tailwind CSS, Prisma and SQLite.

> ⚠️ **This is sample software.** It ships with a single neutral placeholder product
> ("Test Product") and **stubbed** payments — no real funds are processed and no real
> products are sold. Replace the catalogue from the admin panel.

## Features

**Storefront**
- Dark/edgy landing page, product grid, product detail pages
- Cart (client-side, persisted) with slide-out drawer
- Checkout with delivery details, discount codes, and a live price quote
- Crypto / bank-transfer payment selection with an automatic crypto discount
- Order confirmation with payment instructions
- User accounts with order history

**Admin dashboard** (`/admin`, admin role only)
- Overview: revenue, orders, low-stock alerts, recent orders
- Products: full CRUD, stock, featured/active toggles
- Orders: view detail, update order & payment status
- Discount codes: percent or fixed, min order, usage limits, expiry
- Customers: list + per-user details and order history
- Settings: store name, shipping fee, crypto discount, and payment stub details

## Getting started

```bash
npm install
npm run db:migrate      # create the SQLite schema
npm run db:seed         # seed admin user + Test Product + sample discount
npm run dev             # http://localhost:3000
```

### Demo logins

| Role  | Email               | Password     |
| ----- | ------------------- | ------------ |
| Admin | admin@jrpeps.test   | admin1234    |
| User  | demo@jrpeps.test    | password123  |

Sample discount code: **`WELCOME10`** (10% off).

## Scripts

| Script             | Description                          |
| ------------------ | ------------------------------------ |
| `npm run dev`      | Start the dev server                 |
| `npm run build`    | Generate Prisma client + production build |
| `npm run start`    | Run the production build             |
| `npm run db:migrate` | Apply Prisma migrations            |
| `npm run db:seed`  | Seed the database                    |
| `npm run db:reset` | Reset DB and re-run migrations       |

## Stack

- **Next.js 15** (App Router, server actions)
- **TypeScript** + **Tailwind CSS**
- **Prisma** ORM + **SQLite**
- **jose** (signed session cookies) + **bcryptjs** (password hashing)
- **zod** (validation)

## Payments

Both crypto and bank transfer are **stubs**. The confirmation screen shows placeholder
wallet / bank details from Settings; an admin manually marks payment as `CONFIRMED`. The
order flow is structured so a real payment provider could be dropped in later.

## Configuration

Copy `.env.example` to `.env` and set:

- `DATABASE_URL` — SQLite location (default `file:./dev.db`)
- `SESSION_SECRET` — long random string used to sign session cookies
