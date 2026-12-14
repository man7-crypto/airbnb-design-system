---
kind: page
site: AirbnbStayBooking
revision: 7
status: approved
source_ref: my-docs/specs/plan.md
facts_complete: true
open_questions: 0
---

# Website assembly plan

## Sourced facts

| Topic | Sourced facts and evidence |
|---|---|
| Pages and routes | Home (/), ListingDetail (/listing), BookingConfirmation (/booking) — plan.md §Pages |
| Home sections | Navigation expanded, category Tabs (Beach, Mountain, City, Cabin), listing Card grid — plan.md §Home |
| ListingDetail sections | Navigation compact, photo gallery Card, host & bedroom Cards, amenity Tags, sticky reserve Card — plan.md §ListingDetail |
| BookingConfirmation sections | Navigation compact, trip summary Card, contact & payment form (TextInput × 5), Confirm & Pay Button — plan.md §BookingConfirmation |
| Copy — Home | "airbnb" logo; "Search destinations"; tabs: Beach, Mountain, City, Cabin — plan.md + spec.md clarifications |
| Copy — ListingDetail | "airbnb" logo; amenities: Wifi, Kitchen, Pool, Parking, AC — plan.md + spec.md clarifications |
| Copy — BookingConfirmation | "airbnb" logo; form fields: Full name, Email, Card number, Expiry, CVV; button: "Confirm & Pay" — plan.md + spec.md clarifications |
| Data | All demo data — no backend (spec.md brief §6); wishlist: local state; booking: demo submission |
| Behavior — Home | Category filtering updates grid; wishlist heart toggles; card click → /listing — spec.md Story 1-3 |
| Behavior — ListingDetail | Photo gallery, host/bedroom cards, amenity tags, sticky price breakdown; Reserve → /booking — spec.md Story 4 |
| Behavior — BookingConfirmation | Form validation with inline errors; Confirm & Pay replaces form with confirmation summary (dates, total, "Booking confirmed!") — spec.md Story 5, clarifications |
| Edge cases | "No stays found" when no listings match; inline error messages for invalid payment fields — spec.md |
| Parts | Navigation (approved_scope), Card (approved_scope), Button (approved_scope), TextInput (approved_scope), Tabs (starter), Tag (starter) — catalog |
| Images | No matching pictures in my-assets/images — plan without pictures |
| Figma screens | No screens in my-website/figma/ — source_ref is plan.md only |

## AI interpretation

| Topic | AI role-state-event-element interpretations |
|---|---|
| Home Navigation | variant="expanded" covers both header and search bar sections from plan.md |
| Home listing grid | 8 demo cards (2 per category); CSS grid layout, responsive auto-fill |
| Home category filtering | Tabs onTabChange filters visible cards; "No stays found" message when empty |
| ListingDetail gallery | Card variant="listing" with imageCount for photo area |
| ListingDetail host/bedrooms | Card variant="room" for each |
| ListingDetail amenities | Individual Tag components in a flex row |
| ListingDetail reserve | Card variant="reserve" with sticky positioning via layout |
| BookingConfirmation form | HTML form section with TextInput fields and Button; onSubmit validates |
| BookingConfirmation confirmation | Card variant="summary" shown after successful submission |
| Navigation between pages | Card click → /listing (via binding); Card onReserve → /booking (via binding) |
| h1 headings | Home: "Explore stays"; ListingDetail: listing title from demo data; BookingConfirmation: "Confirm and pay" |

## Student decisions

| Topic | Student decision/correction |
|---|---|
| Voice and tone | Friendly and casual (chosen in chat) |
| Confirm & Pay behavior | Replace form with booking confirmation summary (chosen in chat) |
| Listing card content | Photo, title, location, price (chosen in chat) |
| Category names | Beach, Mountain, City, Cabin (chosen in chat) |
| Page titles | Explore stays / Listing details / Confirm and pay (chosen in chat) |
| Navigation logo | "airbnb" text logo (chosen in chat) |
| Search placeholder | "Search destinations" (chosen in chat) |
| Photo gallery | Card with image area; demo placeholder images (chosen in chat) |
| Host & bedroom details | Host: name & avatar; Bedrooms: count & type (chosen in chat) |
| Amenities | Wifi, Kitchen, Pool, Parking, AC — as Tag list (chosen in chat) |
| Price breakdown | Nightly rate × nights, Cleaning fee, Service fee, Total (chosen in chat) |
| Booking form fields | Full name, Email, Card number, Expiry, CVV (chosen in chat) |
| No results | Show "No stays found" message (chosen in chat) |
| Invalid payment | Show inline error messages below each invalid field (chosen in chat) |
| Additional success goal | No, current criteria are enough (chosen in chat) |

## Q&A

| Question ID | Decision needed, choices and impact | Student answer | Status |
|---|---|---|---|
| Q-01 | Voice and tone? | Friendly and casual (chosen in chat) | answered |
| Q-02 | After Confirm & Pay? | Replace form with confirmation summary (chosen in chat) | answered |
| Q-03 | Listing card content? | Photo, title, location, price (chosen in chat) | answered |
| Q-04 | Category tab names? | Beach, Mountain, City, Cabin (chosen in chat) | answered |
| Q-05 | Page titles? | Explore stays / Listing details / Confirm and pay (chosen in chat) | answered |
| Q-06 | Navigation text/logo? | "airbnb" text logo (chosen in chat) | answered |
| Q-07 | Search bar placeholder? | "Search destinations" (chosen in chat) | answered |
| Q-08 | Photo gallery part? | Card with image area (chosen in chat) | answered |
| Q-09 | Host & bedroom details? | Host: name & avatar; Bedrooms: count & type (chosen in chat) | answered |
| Q-10 | Amenities list and display? | Wifi, Kitchen, Pool, Parking, AC — Tag list (chosen in chat) | answered |
| Q-11 | Price breakdown lines? | Nightly rate × nights, Cleaning fee, Service fee, Total (chosen in chat) | answered |
| Q-12 | Booking form fields? | Full name, Email, Card number, Expiry, CVV (chosen in chat) | answered |
| Q-13 | Gallery photos? | Demo placeholder images (chosen in chat) | answered |
| Q-14 | No results edge case? | "No stays found" message (chosen in chat) | answered |
| Q-15 | Invalid payment edge case? | Inline error messages below each invalid field (chosen in chat) | answered |
| Q-16 | Additional success goal? | No, current criteria are enough (chosen in chat) | answered |

```page-spec
{
  "title": "Airbnb Stay Booking",
  "locale": "en",
  "catalog": {
    "Navigation": {
      "codeHash": "3353838e671d987276abd8659aad6d80becc43f72559e7da6c2532a438f763d1",
      "cssHash": "f37efc27aa5d0da215b24ba939b1374f21ca5ff31966a290bfaaa244d1ff535d",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "a8f7bd752c3b64ab8e85ea4eee1e99f91231dd3dbc8813f649e5a527bb343fc3"
    },
    "Card": {
      "codeHash": "af354ddcb147ab26b0c2305fa0830f2be8a5c5bbf4b80e2d2ae48ffa63929ed3",
      "cssHash": "80480cb8369d407fe45d4ee524c401cbb146feb3bffc94188ddf3ba73628aa6b",
      "dependencyHash": "be855c8890b6709a67ffbb24bc96e39f187dcffb7ea3d66aadddc27780c8abbe",
      "tokensHash": "a8f7bd752c3b64ab8e85ea4eee1e99f91231dd3dbc8813f649e5a527bb343fc3"
    },
    "Button": {
      "codeHash": "68bb9545cd9af4dc650bfd2b860e9339663d3303c3d071571fa22dff8cdc5983",
      "cssHash": "23af3268f155e61a412a067b3272e420faf6f8553c77386547fd898216a0fe72",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "a8f7bd752c3b64ab8e85ea4eee1e99f91231dd3dbc8813f649e5a527bb343fc3"
    },
    "TextInput": {
      "codeHash": "152c5110c161242becd513ce37d73aa831291c5a7f19fd456ac2fafcb5bc2d5e",
      "cssHash": "9a72673eaee7d7cb20bec128c8158e4d47e176449411870c2ef9f7cf1150fc5b",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "a8f7bd752c3b64ab8e85ea4eee1e99f91231dd3dbc8813f649e5a527bb343fc3"
    },
    "Tabs": {
      "codeHash": "17af55844dab84a292b5a4b3ea3587668bca8655d20a3e1cb3856d96a4963ba4",
      "cssHash": "0a09328c73b881c3275b61a03e9b0608101c65241adda164c5ffa3901f110398",
      "dependencyHash": "dcda0b203f9ec5f15cd91deb26aba4eb696a7919d711208c24901dd43cf83894",
      "tokensHash": "a8f7bd752c3b64ab8e85ea4eee1e99f91231dd3dbc8813f649e5a527bb343fc3"
    },
    "Tag": {
      "codeHash": "6942312f4c3e594dccfb359cd3a1a35588dcb9cd3817995dc4db473ba9b3a74b",
      "cssHash": "a409b276e70a6b728991eadcc194764fd530b1abfbb1002bad4971885d816292",
      "dependencyHash": "dcda0b203f9ec5f15cd91deb26aba4eb696a7919d711208c24901dd43cf83894",
      "tokensHash": "a8f7bd752c3b64ab8e85ea4eee1e99f91231dd3dbc8813f649e5a527bb343fc3"
    }
  },
  "pages": [
    {
      "name": "Home",
      "path": "/",
      "title": "Explore stays",
      "evidence": "my-docs/specs/plan.md — Home: Navigation expanded, category Tabs (Beach/Mountain/City/Cabin), listing Card grid with demo data; spec.md Stories 1-3, FR-001 to FR-003",
      "responsive": "Desktop 1440px source; listing grid uses auto-fill responsive columns",
      "sections": [
        {
          "id": "nav",
          "items": [
            {
              "id": "nav-bar",
              "component": "Navigation",
              "props": {"variant": "expanded"},
              "states": ["default"]
            }
          ]
        },
        {
          "id": "categories",
          "items": [
            {
              "id": "category-tabs",
              "component": "Tabs",
              "props": {
                "items": [
                  {"id": "beach", "label": "Beach"},
                  {"id": "mountain", "label": "Mountain"},
                  {"id": "city", "label": "City"},
                  {"id": "cabin", "label": "Cabin"}
                ],
                "defaultTab": "beach"
              },
              "states": ["default"]
            }
          ]
        },
        {
          "id": "listings",
          "items": [
            {
              "id": "listing-1",
              "component": "Card",
              "props": {"variant": "listing", "title": "Malibu Beach House", "location": "Malibu, California", "pricePerNight": 250, "rating": 4.9, "reviewCount": 128, "isSuperhost": true},
              "states": ["default"]
            },
            {
              "id": "listing-2",
              "component": "Card",
              "props": {"variant": "listing", "title": "Santa Monica Retreat", "location": "Santa Monica, California", "pricePerNight": 180, "rating": 4.8, "reviewCount": 95},
              "states": ["default"]
            },
            {
              "id": "listing-3",
              "component": "Card",
              "props": {"variant": "listing", "title": "Aspen Lodge", "location": "Aspen, Colorado", "pricePerNight": 320, "rating": 4.9, "reviewCount": 156, "isSuperhost": true},
              "states": ["default"]
            },
            {
              "id": "listing-4",
              "component": "Card",
              "props": {"variant": "listing", "title": "Rocky Mountain Cabin", "location": "Estes Park, Colorado", "pricePerNight": 200, "rating": 4.7, "reviewCount": 82},
              "states": ["default"]
            },
            {
              "id": "listing-5",
              "component": "Card",
              "props": {"variant": "listing", "title": "NYC Loft", "location": "New York, New York", "pricePerNight": 150, "rating": 4.6, "reviewCount": 203},
              "states": ["default"]
            },
            {
              "id": "listing-6",
              "component": "Card",
              "props": {"variant": "listing", "title": "Chicago Apartment", "location": "Chicago, Illinois", "pricePerNight": 130, "rating": 4.7, "reviewCount": 117, "isSuperhost": true},
              "states": ["default"]
            },
            {
              "id": "listing-7",
              "component": "Card",
              "props": {"variant": "listing", "title": "Lake Tahoe Cabin", "location": "South Lake Tahoe, California", "pricePerNight": 280, "rating": 4.9, "reviewCount": 144, "isSuperhost": true},
              "states": ["default"]
            },
            {
              "id": "listing-8",
              "component": "Card",
              "props": {"variant": "listing", "title": "Smoky Mountains Retreat", "location": "Gatlinburg, Tennessee", "pricePerNight": 190, "rating": 4.8, "reviewCount": 98},
              "states": ["default"]
            }
          ]
        }
      ],
      "layout": {
        "listings": {"display": "flex", "flex-wrap": "wrap", "gap": "var(--spacing)"}
      }
    },
    {
      "name": "ListingDetail",
      "path": "/listing",
      "title": "Listing details",
      "evidence": "my-docs/specs/plan.md — ListingDetail: Navigation compact, photo gallery Card, host & bedroom Cards, amenity Tags, sticky reserve Card; spec.md Story 4, FR-001, FR-004",
      "responsive": "Desktop 1440px source; two-column layout for content and sticky reserve card",
      "sections": [
        {
          "id": "nav",
          "items": [
            {
              "id": "nav-bar",
              "component": "Navigation",
              "props": {"variant": "compact"},
              "states": ["default"]
            }
          ]
        },
        {
          "id": "gallery",
          "items": [
            {
              "id": "photo-gallery",
              "component": "Card",
              "props": {"variant": "listing", "title": "Malibu Beach House", "location": "Malibu, California", "pricePerNight": 250, "rating": 4.9, "reviewCount": 128, "isSuperhost": true, "imageCount": 5},
              "states": ["default"]
            }
          ]
        },
        {
          "id": "host",
          "items": [
            {
              "id": "host-card",
              "component": "Card",
              "props": {"variant": "room", "title": "Sarah", "subtitle": "Superhost"},
              "states": ["default"]
            }
          ]
        },
        {
          "id": "bedrooms",
          "items": [
            {
              "id": "bedroom-card",
              "component": "Card",
              "props": {"variant": "room", "title": "3 bedrooms", "subtitle": "1 King bed, 2 Queen beds"},
              "states": ["default"]
            }
          ]
        },
        {
          "id": "amenities",
          "items": [
            {
              "id": "amenity-wifi",
              "component": "Tag",
              "props": {"tone": "neutral"},
              "children": ["Wifi"],
              "states": ["default"]
            },
            {
              "id": "amenity-kitchen",
              "component": "Tag",
              "props": {"tone": "neutral"},
              "children": ["Kitchen"],
              "states": ["default"]
            },
            {
              "id": "amenity-pool",
              "component": "Tag",
              "props": {"tone": "neutral"},
              "children": ["Pool"],
              "states": ["default"]
            },
            {
              "id": "amenity-parking",
              "component": "Tag",
              "props": {"tone": "neutral"},
              "children": ["Parking"],
              "states": ["default"]
            },
            {
              "id": "amenity-ac",
              "component": "Tag",
              "props": {"tone": "neutral"},
              "children": ["AC"],
              "states": ["default"]
            }
          ]
        },
        {
          "id": "reserve",
          "items": [
            {
              "id": "reserve-card",
              "component": "Card",
              "props": {"variant": "reserve", "checkIn": "Mar 15", "checkOut": "Mar 20", "guests": "4", "nightlyTotal": 1250, "nights": 5, "cleaningFee": 75, "serviceFee": 150, "totalBeforeTaxes": 1475},
              "states": ["default"]
            }
          ]
        }
      ],
      "layout": {
        "root": {"display": "flex", "flex-direction": "column"},
        "reserve": {"position": "sticky", "top": "var(--spacing)"}
      }
    },
    {
      "name": "BookingConfirmation",
      "path": "/booking",
      "title": "Confirm and pay",
      "evidence": "my-docs/specs/plan.md — BookingConfirmation: Navigation compact, trip summary Card, contact & payment form (TextInput × 5), Confirm & Pay Button; spec.md Story 5, FR-001, FR-004",
      "responsive": "Desktop 1440px source; two-column layout for form and summary card",
      "sections": [
        {
          "id": "nav",
          "items": [
            {
              "id": "nav-bar",
              "component": "Navigation",
              "props": {"variant": "compact"},
              "states": ["default"]
            }
          ]
        },
        {
          "id": "summary",
          "items": [
            {
              "id": "trip-summary",
              "component": "Card",
              "props": {"variant": "summary", "title": "Malibu Beach House", "location": "Malibu, California", "checkIn": "Mar 15", "checkOut": "Mar 20", "guests": "4", "nightlyTotal": 1250, "nights": 5, "cleaningFee": 75, "serviceFee": 150, "totalBeforeTaxes": 1475, "isSuperhost": true},
              "states": ["default"]
            }
          ]
        },
        {
          "id": "booking-form",
          "tag": "form",
          "items": [
            {
              "id": "field-fullname",
              "component": "TextInput",
              "props": {"label": "Full name", "placeholder": "John Doe"},
              "states": ["default"]
            },
            {
              "id": "field-email",
              "component": "TextInput",
              "props": {"label": "Email", "placeholder": "john@example.com"},
              "states": ["default"]
            },
            {
              "id": "field-card",
              "component": "TextInput",
              "props": {"label": "Card number", "placeholder": "1234 5678 9012 3456"},
              "states": ["default"]
            },
            {
              "id": "field-expiry",
              "component": "TextInput",
              "props": {"label": "Expiry", "placeholder": "MM/YY"},
              "states": ["default"]
            },
            {
              "id": "field-cvv",
              "component": "TextInput",
              "props": {"label": "CVV", "placeholder": "123"},
              "states": ["default"]
            },
            {
              "id": "confirm-btn",
              "component": "Button",
              "props": {"variant": "primary", "size": "m", "fullWidth": true},
              "children": ["Confirm & Pay"],
              "states": ["default"]
            }
          ]
        }
      ],
      "layout": {
        "root": {"display": "flex", "flex-direction": "column"}
      }
    }
  ]
}
```
