# Mokariya Courier Service All India

## Current State
- 13 navigation tabs: Home, Booking, Tracking, My Shipments, Pricing, Fast Service, AI Assistant, About, Contact, DRS, Admin, Offers, Booking History
- React + TanStack Router frontend, Motoko backend
- Colorful Indian-style theme, rainbow nav tabs

## Requested Changes (Diff)

### Add
- 7 new tabs/pages to reach 20 total tabs
- 10 new features spread across new and existing pages

**New Tabs (7):**
1. `/bulk-booking` — 📦 Bulk Booking (book multiple shipments at once)
2. `/insurance` — 🛡️ Insurance (package insurance calculator & options)
3. `/pickup` — 🗓️ Pickup Scheduler (schedule home pickup with calendar/time slots)
4. `/notifications` — 🔔 Alerts (notification & alert preferences)
5. `/reviews` — ⭐ Reviews (customer testimonials & star ratings)
6. `/faq` — ❓ FAQ (accordion FAQ with courier-related questions)
7. `/locator` — 📍 Locator (branch/service center locator with list of cities)

**10 New Features:**
1. Bulk Booking page — add multiple shipment rows, calculate combined cost
2. Insurance page — insurance tiers (Basic/Standard/Premium) with ₹ pricing
3. Pickup Scheduler — date picker + time slot grid, confirmation message
4. Notifications page — toggle switches for SMS, email, delivery updates, offers
5. Reviews page — star rating display cards with customer testimonials (static)
6. FAQ page — accordion with 10+ courier-related Q&A
7. Branch Locator page — list of 10+ Indian cities with address & phone
8. Live stats bar on Home page — animated counters: shipments delivered, cities, customers
9. Referral program section on Offers page — referral code box + share button
10. Dimension/weight helper on Pricing page — visual size guide for Small/Medium/Large

### Modify
- `App.tsx` — add 7 new routes
- `Layout.tsx` — add 7 new nav links (total 20 tabs)
- `Home.tsx` — add animated stats bar
- `Offers.tsx` — add referral section
- `Pricing.tsx` — add dimension/weight guide

### Remove
- Nothing removed

## Implementation Plan
1. Create 7 new page components: BulkBooking, Insurance, PickupScheduler, Notifications, Reviews, FAQ, BranchLocator
2. Update App.tsx to register 7 new routes
3. Update Layout.tsx navLinks array with 7 new entries (distinct colors)
4. Enhance Home.tsx with animated stats counter bar
5. Enhance Offers.tsx with referral program section
6. Enhance Pricing.tsx with package dimension/weight guide
