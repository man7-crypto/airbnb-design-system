# Plan

## Design system (Storybook)

### Brand

- Figma file: https://www.figma.com/design/3GZt1lLFS59ZtnYCFnRIcb/Airbnb-UI-Kit-26083723d?node-id=208-2874&p=f&m=dev
- Mood words: Clean, warm, trustworthy

### Token intent

- Main action: #FF385C — the primary brand color for buttons and key interactive elements (from: brief §4).
- Text: Dark, readable text on light backgrounds — matches the "clean, trustworthy" mood. Real values come from Figma.
- Notes from the documents: Main color (HEX): #FF385C. Full token values come from Figma.

### Parts

| Part | Used for | Stories / FR |
|---|---|---|
| Navigation | Top navigation header (Home), compact navigation header (Listing Detail, Booking) | Story 1, 4, 5; FR-001, FR-005 |
| Card | Listing cards (Home), host & bedroom cards (Listing Detail), trip summary & price details card (Booking) | Story 1, 4, 5; FR-005 |
| Button | Confirm & Pay (Booking), primary actions | Story 5; FR-005 |
| TextInput | Contact and payment form fields (Booking) | Story 5; FR-005 |
| Tabs | Category filtering tabs (Home) | Story 2; FR-003, FR-005 |
| Tag | Category labels | Story 2; FR-005 |

## Website

### Pages

| Page | Route | Title | What it's for | Stories / FR |
|---|---|---|---|---|
| Home | / | Explore stays | Browse and search vacation rentals | Story 1, 2, 3; FR-001 |
| ListingDetail | /listing | Listing details | View property details and calculate trip price | Story 4; FR-001 |
| BookingConfirmation | /booking | Confirm and pay | Enter guest/payment details and confirm stay | Story 5; FR-001 |

### Sections and copy

#### Home (/)

| Section | Parts | Copy (exact words) |
|---|---|---|
| Top Navigation header | Navigation | "airbnb" text logo (chosen in chat) |
| Expanded search bar | Search (kit part) | "Search destinations" (chosen in chat) |
| Category tabs | Tabs, Tag | Beach, Mountain, City, Cabin (chosen in chat) |
| Listing grid | Card | Photo, title, location, price (chosen in chat) |

#### ListingDetail (/listing)

| Section | Parts | Copy (exact words) |
|---|---|---|
| Compact Navigation header | Navigation | "airbnb" text logo (chosen in chat) |
| Photo gallery | Card | Card with image area (chosen in chat); demo placeholder images (chosen in chat) |
| Host & bedroom cards | Card | Host: name & avatar; Bedrooms: count & type (chosen in chat) |
| Amenities | Tag | Wifi, Kitchen, Pool, Parking, AC (chosen in chat) |
| Sticky Reserve price-breakdown card | Card | Nightly rate × nights, Cleaning fee, Service fee, Total (chosen in chat) |

#### BookingConfirmation (/booking)

| Section | Parts | Copy (exact words) |
|---|---|---|
| Compact Navigation header | Navigation | "airbnb" text logo (chosen in chat) |
| Trip summary & price details card | Card | Nightly rate × nights, Cleaning fee, Service fee, Total (chosen in chat) |
| Contact & payment form | TextInput | Full name, Email, Card number, Expiry, CVV (chosen in chat) |
| Confirm & Pay button | Button | "Confirm & Pay" (from: brief §3) |

### Data and actions

- Listing cards: demo data (from: no backend in scope, brief §6).
- Category filtering: demo data filtered by selected tab.
- Wishlist toggle: local state only (no backend).
- Booking form: demo submission — no real payment processing (from: brief §6 "no real payment gateway processing").
- Confirm & Pay: Replace the form with a booking confirmation summary showing dates, total, and a "Booking confirmed!" message. (chosen in chat)
