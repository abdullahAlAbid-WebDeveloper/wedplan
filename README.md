# WedPlan — Wedding Planning Platform (Client)

WedPlan is a role-based wedding planning platform where couples can discover trusted wedding
vendors and request bookings, vendors can publish and manage their services, and admins can
moderate users, services and payments.

This repository contains the **Next.js client**. The REST API lives in a separate Express
server repository.

- **Live site (client):** https://wedplan-teal.vercel.app
- **Live API (server):** https://wedplan-server-rho-ten.vercel.app
- **Client repository:** _add your GitHub link here_
- **Server repository:** _add your GitHub link here_

---

## Features

### Public
- **Home page** — hero banner, 6 featured approved services, 6 wedding categories,
  "Why Choose WedPlan?", "How WedPlan Works", smooth Motion animations
- **Browse Services** — search by name, filter by category and location, sort by price.
  Filters are stored in the URL (`/services?search=photo&category=Photography&sort=low`)
- **Service Details** — image gallery, category, description, price, location, vendor info,
  booking form, and clear rules for who may book
- **Sign In / Sign Up** — Better Auth email + password, profile image upload, customer/vendor
  role selection, validation messages

### Customer dashboard
- Overview statistics (total, pending, accepted, rejected bookings)
- My Bookings list with details dialog
- Cancel a pending booking (server changes the status to `cancelled`)
- Customer premium page

### Vendor dashboard
- Overview statistics and current subscription plan
- Add Service with ImgBB image upload (new services wait for admin approval)
- My Services: view, edit, delete, and toggle availability
- Booking Requests: accept or reject pending requests
- Premium upgrade through Stripe Checkout

### Admin dashboard
- Overview statistics (users, vendors, customers, services, pending services, transactions)
- Manage Users: search, filter by role, view details, block / unblock
- Manage Services: search, filter, approve, reject, delete
- Manage Bookings: view all bookings with search and status filter
- Transactions: vendor, plan, amount, status, date (read-only — only Stripe confirms payments)

### Shared
- Profile settings (name, image, vendor business name; role and plan are read-only)
- Sticky navbar with profile dropdown, mobile sheet menu, footer with contact/social links
- Loading states, toast notifications and friendly error messages everywhere
- Fully responsive on desktop, tablet and mobile

---

## Tech stack

| Part | Technology |
| ---- | ---------- |
| Framework | Next.js 16 (App Router, Turbopack) |
| Language | TypeScript |
| UI | Tailwind CSS v4, shadcn/ui, lucide-react |
| Animation | Motion (Framer Motion) |
| Auth | Better Auth (email/password + JWT plugin) |
| Database | MongoDB |
| Payments | Stripe Checkout + webhooks |
| Images | ImgBB |
| API | Express.js (separate repository) |

---

## Project structure

```
src/
├── app/                     # Routes
│   ├── (root)/              # Public pages: home, services, payment
│   ├── (auth)/              # Sign in / sign up
│   ├── (dashboard)/         # Protected dashboard routes
│   └── api/                 # auth, backend proxy, ImgBB upload
├── components/
│   ├── public/              # Home and public services components
│   ├── auth/                # Sign in / sign up forms
│   ├── dashboard/           # admin, customer, vendor, shared
│   ├── payment/             # Payment success / cancel
│   ├── profile/             # Profile settings
│   └── ui/                  # shadcn/ui primitives
├── lib/                     # API helpers, auth, upload, formatting
└── types/                   # Shared TypeScript types
```

---

## Getting started

### 1. Requirements

- Node.js 20+
- A MongoDB database (Atlas works)
- The WedPlan Express server running locally or deployed
- An ImgBB API key
- A Stripe account in **test mode**

### 2. Install

```bash
npm install
```

### 3. Environment variables

Create a `.env` file in the project root:

```env
# Better Auth
BETTER_AUTH_SECRET=your_random_secret
BETTER_AUTH_URL=http://localhost:3000

# MongoDB (shared with the Express server)
MONGODB_URI=your_mongodb_connection_string

# Express API URL (server-side only)
NEXT_SERVER_PORT=http://localhost:5000

# ImgBB (server-side only, used by /api/upload)
IMGBB_API_KEY=your_imgbb_api_key

# JWT secret shared with the server
JWT_SECRET=your_jwt_secret
```

> Never commit your `.env` file. It is already listed in `.gitignore`.

### 4. Run

```bash
npm run dev      # development server (http://localhost:3000)
npm run build    # production build
npm run start    # start the production build
npm run lint     # eslint
npx tsc --noEmit # type check
```

The Express server should be running on the URL in `NEXT_SERVER_PORT`
(for example `http://localhost:5000` in development). This variable is required.

---

## Server environment variables

Set these in the server repository (`wedplan-server`):

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
CLIENT_URL=http://localhost:3000
STRIPE_SECRET_KEY=sk_test_...
STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
JWT_SECRET=your_jwt_secret
```

Stripe webhook endpoint: `POST /payments/webhook` (use the Stripe CLI in local development):

```bash
stripe listen --forward-to localhost:5000/payments/webhook
```

---

## Creating an admin account

Public registration only allows **customer** or **vendor**, so admins cannot be created from
the sign-up form. Create an account normally, then set the role in MongoDB:

```js
db.user.updateOne({ email: "you@example.com" }, { $set: { role: "admin" } })
```

---

## Routes

**Public:** `/` · `/services` · `/services/[id]` · `/sign-in` · `/sign-up`

**Private:** `/dashboard` · `/profile` · `/payment/success` · `/payment/cancel`

**Customer:** `/dashboard/customer` · `/dashboard/customer/bookings` · `/dashboard/customer/premium`

**Vendor:** `/dashboard/vendor` · `/dashboard/vendor/services` · `/dashboard/vendor/services/new` ·
`/dashboard/vendor/bookings` · `/dashboard/vendor/premium`

**Admin:** `/dashboard/admin` · `/dashboard/admin/users` · `/dashboard/admin/services` ·
`/dashboard/admin/bookings` · `/dashboard/admin/transactions`

---

## Security notes

- Passwords are handled by Better Auth; only a session cookie is stored in the browser.
- Protected API calls go through `src/app/api/backend/[...path]/route.ts`, which attaches a
  signed JWT. The Express server verifies it and checks roles and ownership before every
  update or delete.
- Blocked users receive `403` from the API.
- Premium is activated only after a verified Stripe payment — the frontend success redirect is
  never trusted.
- Service images and profile images are uploaded to ImgBB; the API key stays on the server.
