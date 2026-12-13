<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# WedPlan — agent memory

## User's standing commands (must follow every time)

Original Bangla text (verbatim):

1. jetuku command ami tomke dibo thik tototuku implement korba...kino prokarer extra kisu korba na amar command chara...

2. beginer friendly code implement korba kono complex code or intermediate code use korba na..code korba akdom simple and fresh..extra kono kisu implement korba na...

3. shadcn use korba as a component..ar ami je je part er upor kaj korte bolbo shudhu oigulate kaaj korba...

4. all component only components folder e rakhba..dorkar hole components folder e alada alada folder banaya tarpor shajaya rakhba jate bujhte easy hoy..

Meaning:

1. Implement exactly the command given — nothing extra without permission.
2. Beginner-friendly, simple, fresh code. No complex or intermediate patterns.
3. Use shadcn components. Work only on the parts the user points to.
4. Put all components under `src/components`; create subfolders there when it improves readability.

## Current project state

- Next.js 16 App Router client in `wedplan/`.
- Backend is a separate repo/folder: `../wedplan-server/` (Express + MongoDB). Do not add server code here unless told.
- Public routes exist: `/`, `/services`, `/services/[id]`, `/sign-in`, `/sign-up`.
- Dashboard route group exists with customer, vendor, and admin pages. Many dashboard pages are still placeholders.
- Vendor service pages exist: `/dashboard/vendor/services` and `/dashboard/vendor/services/new`.
- Current service model used by the frontend: `_id`, `title`, `category`, `price`, `location`, `description`, `image`, `status`, `createdAt`, `vendorId`, `vendorName`, `vendorEmail`.
- Backend currently has `GET /services` and `POST /services` only.
- shadcn/ui primitives live in `src/components/ui`.
- `.env*` is gitignored; never commit secrets.

## Commands

```bash
npm run dev      # next dev (Turbopack)
npm run build    # next build
npm run start    # next start
npm run lint     # eslint (no args)
npx tsc --noEmit # typecheck — no dedicated script
```

No test script/suite. Windows/PowerShell shell.

## Architecture facts

- Path alias `@/*` → `./src/*`.
- Tailwind **v4 CSS-first**: config lives in `src/app/globals.css`; no `tailwind.config.*`.
- `components.json`: shadcn style `base-nova`, RSC on, neutral base, lucide icons, `ui` alias `@/components/ui`. Add components with `npx shadcn@latest add <name>`.
- `next.config.ts` enables `cacheComponents`, `partialPrefetching`, `reactCompiler`, and Turbopack CSS loading — use newer conventions (e.g. `LayoutProps<"/">` in `layout.tsx`), not older Next patterns.
- The Express API base URL is read from `process.env.NEXT_SERVER_PORT` (server-side only, used by the `/api/backend/[…path]` proxy).
- Theme colors used in the UI: text `#3F3330`, muted text `#7A6A62`, brand `#8B2E3F`, hover `#742535`, soft background `#F6EDE6`, border `#EADFD3`, page background `#FFFBF7`.

## Assignment 9 — authoritative requirements

### Project

WedPlan is a role-based wedding planning platform.

Customers discover wedding services and request bookings. Vendors publish services and manage booking requests. Admins manage users, services, and transactions.

Stack:

- Next.js
- TypeScript/JavaScript
- shadcn/ui
- Express.js
- MongoDB
- Better Auth
- Stripe Checkout
- ImgBB image hosting
- Framer Motion / Motion

Submission/quality requirements:

- Minimum 20 meaningful client-side commits.
- Minimum 12 meaningful server-side commits.
- Separate GitHub repositories for client and server.
- README with project description, features, stack, setup, run instructions, live link, repo links, and environment variables.
- All secrets in environment variables.
- Never push `.env` files.
- Fully responsive, professional wedding-themed UI.
- Proper error handling and loading states.
- Server-side role verification on protected APIs.
- Premium access only after verified Stripe webhook events.
- Reloading any route must not break the app.
- Logged-in users must remain authenticated after refresh.

### Public routes

- Home
- Browse Services
- Sign In
- Sign Up

Authenticated navbar must show user profile dropdown with:

- User name and image
- Dashboard
- Profile Settings
- Logout

Footer must contain:

- Logo and short description
- Important navigation links
- Contact information
- Social media links
- Copyright information

### Home page

Required sections:

1. Banner
   - Clear headline
   - Short description
   - CTA button: “Explore Wedding Services”
   - Wedding-themed background image or illustration

2. Featured Wedding Services
   - At least 6 services from the database
   - Only approved and active services
   - Card data:
     - Service image
     - Service name
     - Category
     - Price
     - Location
     - Vendor information
     - View Details button

3. Wedding Service Categories
   - Photography & Videography
   - Wedding Venues
   - Decoration & Florist
   - Catering Services
   - Makeup & Styling
   - Wedding Fashion
   - Category cards must let users explore services by category.

4. Additional sections:
   - “Why Choose WedPlan?”
   - One of: How WedPlan Works, Popular Wedding Destinations, Customer Testimonials, Wedding Planning Tips

5. Animation
   - Use Framer Motion / Motion on suitable homepage sections.
   - Animations must be smooth and not hurt usability.

### Browse Services page

Public page where anyone can browse available services without logging in.

Listing rules:

- Display approved and active services from the database.
- Responsive card layout.
- Card data must include:
  - Service image
  - Service name
  - Category
  - Price
  - Location
  - Vendor information
  - View Details button

Search & filter:

- Search services by name.
- Filter by category.
- Filter by location.

Sorting:

- Sort by price ascending and descending.

States:

- Loading state.
- Empty state.

Access rule:

- If an unauthenticated user clicks View Details or tries to book, redirect to Sign In.

### Service Details page

Dynamic route: `/services/[id]`

Must display:

- Service name
- Multiple service images
- Category
- Description
- Price
- Location
- Vendor information
- Booking option

Booking rules:

- Customers must be authenticated to submit booking requests.
- Vendors cannot book their own services.
- Admins cannot submit customer booking requests.
- Invalid service IDs must show an appropriate error message.
- Only approved and active services can be booked.

### Authentication

Use Better Auth.

Sign Up fields:

- Full Name
- Email
- Password
- Profile Image (optional, file upload through ImgBB)
- Account Role: Vendor or Customer

Password rules:

- Minimum 6 characters
- At least one uppercase letter
- At least one lowercase letter

Auth features:

- Email/password registration
- Google authentication
- Success and error messages
- Redirect to the appropriate page after registration

Security note:

- Admin accounts must not be created through public registration.
- Admin access must be assigned securely.

Sign In fields:

- Email
- Password

Sign In features:

- Credential login
- Google login
- Success and error messages
- Redirect users according to their roles

Protected routes:

- Protect all dashboard routes.
- Only Admin can access the Admin Dashboard.
- Only Vendors can access the Vendor Dashboard.
- Only Customers can access the Customer Dashboard.
- Unauthenticated users must be redirected to Sign In.
- Blocked users must not access protected features.
- Role verification must also exist on the server.

### Dashboards

Separate dashboard layout with:

- Sidebar navigation
- Main content area
- Responsive layout
- Role-based navigation
- Statistics cards
- Consistent theme

#### Vendor Dashboard

Overview must show:

- Total Services
- Active Services
- Pending Booking Requests
- Accepted Bookings
- Current Subscription Plan

Add Service fields:

- Service Name
- Service Category
- Description
- Price
- Location
- Service Image (file upload through ImgBB or another image host)

Add Service rules:

- Vendor must be authenticated.
- Required fields must be validated.
- Vendor can see submitted services and approval status.
- Store in `services` collection.
- Default status: `pending`.
- Free vendors can publish a maximum of 3 active services.
- Premium vendors can publish unlimited services.

My Services rules:

- Show all services created by the logged-in vendor.
- Vendor can view service information.
- Vendor can update services.
- Vendor can delete services.
- Vendor can view approval status.
- Vendor can manage service availability.
- Rejected services must not be visible to customers.

Booking Requests must show:

- Customer information
- Service information
- Event date
- Event location
- Customer message
- Booking status

Vendor booking actions:

- Accept
- Reject
- Only pending requests can be accepted or rejected.
- Processed requests cannot be processed again.
- Vendors cannot modify bookings belonging to other vendors.

Subscription:

- Free Plan:
  - Maximum 3 active services
  - Basic vendor dashboard
  - Booking request management
- Premium Plan:
  - Unlimited active services
  - Premium vendor badge
  - All free plan features
- Provide an “Upgrade to Premium” button.

#### Customer Dashboard

Overview must show:

- Total Booking Requests
- Pending Bookings
- Accepted Bookings
- Rejected Bookings

My Bookings must show:

- Service name and image
- Vendor information
- Event date
- Event location
- Booking status
- Booking request date

Customer actions:

- View booking details
- Cancel pending booking requests

Rules:

- Customers cannot modify or cancel another customer’s bookings.
- Customers cannot cancel accepted, rejected, or already cancelled bookings.

#### Admin Dashboard

Overview must show:

- Total Registered Users
- Total Vendors
- Total Customers
- Total Services
- Pending Services
- Total Transactions

Manage Users:

- View all users
- Search by name or email
- Filter by role
- View user details
- Block user
- Unblock user
- Blocked users cannot access protected features.

Manage Services:

- View all submitted services
- Search and filter services
- Review pending services
- Approve services
- Reject services
- Change status when necessary
- Delete inappropriate services
- Only approved and active services are visible on Browse Services.

Transactions:

- Show vendor information, subscription plan, payment amount, payment status, and transaction date.
- Admin cannot manually mark an unsuccessful payment as successful.

### Profile settings

Vendors and customers can update:

- Name
- Profile image
- Other editable profile information

Rules:

- Show success and error messages.
- Users cannot change their own role or subscription status through profile updates.

### Booking request system

Booking form fields:

- Event date
- Event location
- Additional message

Automatically identify:

- Customer
- Selected vendor

Store in `bookings` collection.

Default status: `pending`.

Allowed statuses:

- `pending`
- `accepted`
- `rejected`
- `cancelled`

Rules:

- Prevent customers from booking their own services.
- Prevent duplicate active booking requests for the same service and event date.
- Show success and error messages.
- Vendor can manage requests from the Vendor Dashboard.

### Payment system

Premium vendor feature:

- Vendors must upgrade before publishing more than 3 active services.
- Use Stripe Checkout in test mode.

Flow:

1. Vendor clicks “Upgrade to Premium”.
2. Backend creates a Stripe Checkout Session.
3. Vendor is redirected to Stripe Checkout.
4. Success redirects to Payment Success page.
5. Cancel redirects to Payment Cancel page.

Payment success:

- Show confirmation.
- Save transaction.
- Update vendor subscription only after verified payment confirmation.
- Store in `transactions` collection.

Payment security:

- Never trust the frontend success redirect.
- Verify payment events with Stripe webhooks.
- Keep Stripe secret keys on the server.
- Do not expose sensitive payment data.
- Prevent unauthorized subscription sessions for other vendors.
- Handle subscription cancellation and expiration.

### JWT & backend security

- Implement JWT-based authentication and authorization for Express.
- Generate or obtain an appropriate JWT for authenticated users.
- Store and transmit the token securely.
- Verify JWT tokens with middleware.
- Add role-based middleware for Admin, Vendor, and Customer.
- Protect private API routes.
- Verify resource ownership before updates or deletions.
- Validate request data on the server.
- Never rely only on frontend role checks.
- Never trust user IDs or roles sent by the client without server verification.
- Return 401 for unauthorized and 403 for forbidden requests.

### Database architecture

Use MongoDB. Better Auth manages its own auth collections.

Main business collections:

#### users (Better Auth)

- name
- email
- image
- role
- isBlocked
- businessName (vendor)
- subscriptionPlan
- subscriptionExpiresAt

#### services

- vendorId
- serviceName
- category
- description
- price
- location
- images
- status
- createdAt

#### bookings

- serviceId
- vendorId
- customerId
- eventDate
- eventLocation
- message
- status
- createdAt

#### transactions

- vendorId
- plan
- amount
- currency
- stripeSessionId
- stripeSubscriptionId
- status
- createdAt

### UX requirements

- Show meaningful loaders when fetching services, loading dashboard data, submitting forms, processing bookings, and processing payments.
- Handle invalid routes, failed API requests, invalid form submissions, unauthorized access, missing database records, and failed image uploads.
- Use toast notifications for success and failure.
- Do not use browser `alert()` for normal feedback.
- Responsive on desktop, tablet, and mobile.
- Consistent spacing, typography, and colors.
- Reuse components.
- Avoid unnecessary animations and visual clutter.
- All buttons and links must work.

### Required application URLs

Public:

- `/`
- `/services`
- `/services/[id]`
- `/sign-in`
- `/sign-up`

Private:

- `/dashboard`
- `/profile`
- Payment success page
- Payment cancel page
- `/dashboard/vendor`
- `/dashboard/vendor/services`
- `/dashboard/vendor/services/new`
- `/dashboard/vendor/bookings`
- `/dashboard/vendor/premium`
- `/dashboard/customer`
- `/dashboard/customer/bookings`
- `/dashboard/customer/premium`
- `/dashboard/admin`
- `/dashboard/admin/users`
- `/dashboard/admin/services`
- `/dashboard/admin/bookings`
- `/dashboard/admin/transactions`

### Current known gaps (do not implement unless the user asks)

- Public cards have a single `image` field; assignment asks for multiple `images`.
- Public services are not yet filtered to approved/active.
- Search, category filter, location filter, and price sorting are not implemented.
- Admin approval flow is not implemented.
- Booking flow is not implemented.
- Stripe premium flow is not implemented.
- JWT middleware is not implemented.
- ImgBB file upload is not implemented.

## Working rules for future tasks

- Implement only the exact feature or page the user names.
- Read existing files before editing.
- Keep code simple and beginner-friendly.
- Do not add extra features, abstractions, validations, or refactors without permission.
- Put reusable UI in `src/components` with subfolders by feature.
- Run `npx tsc --noEmit` and `npm run build` after meaningful changes.
