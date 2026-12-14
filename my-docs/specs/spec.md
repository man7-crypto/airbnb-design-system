# Spec: Airbnb Stay Booking Web App

## User stories

### Story 1 — Browse stays (Priority: P1)

As a traveler, I want to browse vacation rentals on the home page so that I can find a stay I like.

Why P1: The home page is the entry point for discovering stays (from: brief §3 "Home — Browse and search vacation rentals").

Acceptance scenarios:

1. Given I am on the home page (/), When the page loads, Then I see a top navigation header, an expanded search bar, category tabs, and a responsive grid of listing cards.

### Story 2 — Filter by category (Priority: P1)

As a traveler, I want to filter stays by category so that I can narrow down results to my preference.

Why P1: Category filtering is a must-have feature (from: brief §5 "category filtering").

Acceptance scenarios:

1. Given I am on the home page, When I click a category tab, Then the listing grid updates to show only stays in that category.

### Story 3 — Save to wishlist (Priority: P1)

As a traveler, I want to toggle a heart icon to save a listing to my wishlist so that I can come back to it later.

Why P1: Wishlist heart toggles are a must-have feature (from: brief §5 "Interactive wishlist heart toggles").

Acceptance scenarios:

1. Given I see a listing card on the home page, When I click the heart icon, Then the heart toggles to a saved state.
2. Given a listing is saved, When I click the heart icon again, Then the heart toggles back to an unsaved state.

### Story 4 — View listing details (Priority: P1)

As a traveler, I want to view the full details of a listing so that I can decide whether to book it.

Why P1: The listing detail page is one of three core pages (from: brief §3 "Listing Detail — View property details and calculate trip price").

Acceptance scenarios:

1. Given I am on the home page, When I click a listing card, Then I navigate to the listing detail page (/listing) and see a photo gallery, host & bedroom cards, amenities, and a sticky reserve price-breakdown card.

### Story 5 — Complete a reservation (Priority: P1)

As a traveler, I want to enter my guest and payment details and confirm my stay so that my reservation is complete.

Why P1: The booking confirmation page is a core page (from: brief §3 "Booking Confirmation — Enter guest/payment details and confirm stay").

Acceptance scenarios:

1. Given I am on the listing detail page, When I choose to reserve, Then I navigate to the booking confirmation page (/booking) and see a trip summary & price details card, a contact and payment form, and a Confirm & Pay button.
2. Given I am on the booking confirmation page, When I fill in my contact and payment details and click Confirm & Pay, Then the form is replaced with a booking confirmation summary showing dates, total, and a "Booking confirmed!" message. (chosen in chat)

## Edge cases

- When no listings match the selected category or search, show a "No stays found" message. (chosen in chat)
- When payment details are invalid, show inline error messages below each invalid field. (chosen in chat)

## Functional requirements

- FR-001: The site MUST provide interactive navigation between Home → Listing Detail → Booking Confirmation (from: brief §5).
- FR-002: Users MUST be able to toggle wishlist hearts on listing cards (from: brief §5).
- FR-003: Users MUST be able to filter listings by category tabs (from: brief §5).
- FR-004: The site MUST show a live checkout confirmation state (from: brief §5).
- FR-005: The site MUST be built strictly using approved Design System parts: Navigation, Card, Button, TextInput, Tabs, Tag (from: brief §5).

## Key entities

- Listing: photo, title, location, price, category, host info, bedrooms, amenities
- Category: name (used for filtering tabs)
- Booking: guest contact details, payment details, trip summary, price breakdown

## Success criteria

- SC-001: Three pages work end-to-end: Home (/) → Listing Detail (/listing) → Booking Confirmation (/booking) (from: brief §3, §5).
- SC-002: Wishlist heart toggles, category filtering, and live checkout confirmation state are interactive (from: brief §5).
- SC-003: The current criteria (SC-001, SC-002) are sufficient — no additional success goal. (chosen in chat)

## Clarifications

### Session 2026-12-14

- Q: What voice and tone should the website copy use? → A: Friendly and casual (chosen in chat)
- Q: What happens after the traveler clicks Confirm & Pay? → A: Show a confirmation message — replace the form with a booking confirmation summary (chosen in chat)
- Q: What content should each listing card show? → A: Photo, title, location, price (chosen in chat)
- Q: What category names appear as tabs? → A: Beach, Mountain, City, Cabin (chosen in chat)
- Q: What page titles for the three pages? → A: Explore stays / Listing details / Confirm and pay (chosen in chat)
- Q: What text or logo in the Navigation? → A: "airbnb" text logo (chosen in chat)
- Q: What search bar placeholder? → A: "Search destinations" (chosen in chat)
- Q: Photo gallery — no kit part? → A: Use a Card with an image area (chosen in chat)
- Q: Host & bedroom card details? → A: Host: name & avatar; Bedrooms: count & type (chosen in chat)
- Q: Amenities list and display? → A: Wifi, Kitchen, Pool, Parking, AC — as a Tag list (chosen in chat)
- Q: Price breakdown lines? → A: Nightly rate × nights, Cleaning fee, Service fee, Total (chosen in chat)
- Q: Booking form fields? → A: Full name, Email, Card number, Expiry, CVV (chosen in chat)
- Q: Gallery photos? → A: Demo placeholder images (chosen in chat)
- Q: No results edge case? → A: Show a "No stays found" message (chosen in chat)
- Q: Invalid payment edge case? → A: Show inline error messages below each invalid field (chosen in chat)
- Q: Additional success goal? → A: No, the current criteria are enough (chosen in chat)
