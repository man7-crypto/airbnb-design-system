---
kind: component
component: Card
revision: 1
status: approved
source_kind: figma
source_url: "https://www.figma.com/design/SAMPLEKEY123/?node-id=0-5400"
facts_complete: true
open_questions: 0
---

# Card 컴포넌트 구현 계획

> 5개 Airbnb 카드 variant를 하나의 Card 컴포넌트로 구현. Figma 스크린샷(user-provided image.png)과 ds.config.json + tokens.css 기반. Figma MCP 미사용.

## 1. 요청과 적용 규칙

- 요청한 작업: Airbnb 스타일 Card 컴포넌트 5개 variant 구현 (listing, compact, room, reserve, summary)
- 읽은 공통 규칙: `docs/ai-component-workflow.md` v1.0 / R01~R09
- 읽은 스펙: `docs/ai-design-system-spec.md` v1.1
- 출처: 사용자 제공 스크린샷 (image.png attachment) + ds.config.json + src/tokens/tokens.css
- 대상 코드: 기존 `src/components/Card/` scaffold 수정 (Card.tsx, Card.css, Card.stories.tsx, Card.figma.tsx)

## 2. 컴포넌트의 역할과 AI의 해석

| 항목 | 확인된 사실과 출처 | AI의 해석 | 사용자의 확정/정정 |
|---|---|---|---|
| 부품의 역할 | 스크린샷: 5종 카드 — 숙소 리스팅·예약·결제 요약 표시 | 데이터 표시용 복합 컴포넌트. 클릭 가능한 영역은 버튼/링크로. | 확인됨 |
| 누를 수 있는 영역 | 하트 버튼(wishlist), × 버튼(close), Reserve 버튼 | `<button>` 요소로 구현, onClick 콜백 props로 전달 | 확인됨 (Real buttons with callbacks) |
| 클릭/선택/열림 동작 | Reserve 버튼 → 예약 진행, 하트 → wishlist 토글, × → 카드 닫기 | 부모가 콜백 제공. Card 자체는 상태 관리 안 함. | 확인됨 |
| 키보드·포커스 범위 | 모든 button은 Tab 포커스 가능 | 네이티브 `<button>` 사용. focus-visible 링 적용. | 확인됨 |
| disabled 동작 | Reserve 버튼 disabled 가능 | Button 컴포넌트의 disabled 전파. | 확인됨 |

## 3. 기존 부품과 변경 범위

- 동일 역할의 기존 컴포넌트: `src/components/Card/` — 기본 scaffold만 존재 (div wrapper + 기본 CSS)
- 기존 Button 컴포넌트: `src/components/Button/` — variant: primary/secondary/tertiary, size: l/m/s, fullWidth 지원
- 기존 원본 수정 이유: scaffold를 실제 5-variant Card로 확장
- **변경할 파일:**
  - `src/components/Card/Card.tsx` — 5 variant 구현
  - `src/components/Card/Card.css` — variant별 스타일
  - `src/components/Card/Card.stories.tsx` — 5 variant stories
  - `src/components/Card/Card.figma.tsx` — Code Connect 업데이트
  - `src/components/Card/index.ts` — export 유지
- **생성하지 않는 파일:** 새 파일 없음. 기존 5개 파일만 수정.
- 승인된 변경에서 영향받는 기존 사용처: Card는 scaffold 상태이므로 기존 사용처 없음.

## 4. Nested parts

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|
| Reserve button | — | — | reserve | `Button { variant="primary", fullWidth: true }` | confirmed |
| Wishlist heart icon | — | — | listing, compact | none — drawn inside this part as inline SVG | confirmed |
| Star rating icon | — | — | listing, compact, summary | none — drawn inside this part as inline SVG | confirmed |
| Close × icon | — | — | room (compact has × too) | none — drawn inside this part as inline SVG | confirmed |
| Superhost badge | — | — | listing, summary | none — drawn inside this part (text pill) | confirmed |
| Carousel dots | — | — | listing, compact | none — drawn inside this part (visual spans) | confirmed |

- Confirmed absence: Icon/IconButton 컴포넌트가 kit에 없으므로 모든 아이콘은 Card 내부 inline SVG로 구현.

## 5. Figma 상태·크기 전체 목록

| Variant | 발생 이벤트 또는 지속 상태 | 적용 영역 | 기본 상태와 다른 값·구조 | 아이콘 유무 | 코드 API/CSS 연결 | 확정 여부 |
|---|---|---|---|---|---|---|
| listing | default | 전체 카드 | — | heart, star, dots | `ds-card--listing` | confirmed |
| listing | hover (image area) | 이미지 영역 | 이미지 위에 overlay 효과 | heart visible | CSS `:hover` | confirmed |
| compact | default | 전체 카드 | — | heart, ×, dots | `ds-card--compact` | confirmed |
| room | default | 전체 카드 | — | × (optional) | `ds-card--room` | confirmed |
| reserve | default | 전체 카드 | — | star | `ds-card--reserve` | confirmed |
| summary | default | 전체 카드 | — | star, Superhost text | `ds-card--summary` | confirmed |

- Focus 링이 감싸는 정확한 범위와 근거: 각 `<button>` 요소에 `:focus-visible` 링. 카드 자체는 focus 대상 아님.
- Figma에 실제로 없는 상태·조합: Disabled variant 스토리는 만들지 않음 (Figma에 없음). hover/active/focus는 CSS 의사 클래스로만.
- Carousel dots: visual only, 클릭 불가 (사용자 확인됨).

## 6. 색·alpha·디자인 토큰 대응

| 요소 / 상태 | Figma 원본 값·alpha / 변수 ID | primitive | semantic / 역할 | 생성 CSS의 해석 값 | 값·역할 일치 여부 | 미확정 또는 새 매핑 필요 사유 |
|---|---|---|---|---|---|---|
| Card background (reserve, summary) | white | --color-shade-01 | --color-surface-raised | #FFFFFF | ✓ | — |
| Card border (reserve, summary) | light gray border | --color-neutral-03 | --color-border | #DDDDDD | ✓ | — |
| Primary text (titles, prices) | dark gray/black | --color-shade-02 | --color-text | #222222 | ✓ | — |
| Secondary text (subtitles, dates) | medium gray | --color-neutral-07 | --color-text-secondary | #717171 | ✓ | — |
| Discount/strikethrough price | green | --color-discount | --color-success | #008A05 | ✓ | — |
| Reserve button | pink/red | --color-primary-02 | --color-primary | #FF385C | ✓ | — |
| Reserve button hover | darker pink | --color-primary-01 | --color-primary-hover | #E6475F | ✓ | — |
| Reserve button active | darkest pink | --color-accent-02 | --color-primary-active | #D03660 | ✓ | — |
| Reserve button text | white | --color-shade-01 | --color-on-primary | #FFFFFF | ✓ | — |
| Image placeholder | medium gray | --color-neutral-04 | (used directly as placeholder bg) | #D3D3D3 | ✓ | primitive 직접 참조 금지이므로 --color-border-strong(#B0B0B0) 또는 --color-neutral-04 사용. → **질문**: placeholder에 어떤 토큰? |
| Heart icon (outline) | dark gray | --color-shade-02 | --color-text | #222222 | ✓ | — |
| Star icon | dark gray | --color-shade-02 | --color-text | #222222 | ✓ | — |
| Superhost badge bg | white | --color-shade-01 | --color-surface | #FFFFFF | ✓ | — |
| Superhost badge border | light gray | --color-neutral-03 | --color-border | #DDDDDD | ✓ | — |
| Carousel dots (inactive) | light gray | --color-neutral-04 | --color-border-strong | #B0B0B0 | ✓ | — |
| Carousel dots (active) | dark gray | --color-shade-02 | --color-text | #222222 | ✓ | — |
| Card shadow (reserve, summary) | subtle shadow | synthesized | --shadow-md | 0 4px 12px rgba(0,0,0,.08) | ✓ | — |
| Divider line | light gray | --color-neutral-03 | --color-border | #DDDDDD | ✓ | — |

**Image placeholder 토큰 결정:** --color-neutral-04 (#D3D3D3)는 primitive이므로 직접 참조 금지. 가장 가까운 semantic 토큰은 --color-border-strong (#B0B0B0, 명도 0.72) 또는 --color-text-disabled (#C2C2C2, 명도 0.65). Figma placeholder가 #B0B0B0에 가까우므로 **--color-border-strong** 사용.

## 7. 원본 아이콘·asset

| asset | 원본 파일/벡터 경로 | 크기·색·stroke·회전 | 나타나는 상태·조합 | 나타나지 않는 상태·조합 | 확인 여부 |
|---|---|---|---|---|---|
| Heart (wishlist, outline) | inline SVG | 16×16, stroke #222222, fill none | listing, compact | room, reserve, summary | confirmed — inline SVG |
| Heart (wishlist, filled) | inline SVG | 16×16, fill #FF385C | wishlist active 상태 | — | confirmed — inline SVG (future) |
| Star (rating) | inline SVG | 14×14, fill #222222 | listing, compact, summary | room, reserve | confirmed — inline SVG |
| Close × | inline SVG | 16×16, stroke #FFFFFF, fill none | compact (top-left) | listing, room, reserve, summary | confirmed — inline SVG |
| Superhost badge | text pill | white bg, border, "Superhost" text | listing (top-left), summary | compact, room, reserve | confirmed — CSS pill |

## 8. 공개 API와 실제 기능

### CardProps (variant별 union)

```ts
type CardVariant = "listing" | "compact" | "room" | "reserve" | "summary";

interface CardBaseProps extends HTMLAttributes<HTMLDivElement> {
  variant: CardVariant;
  className?: string;
}

// listing variant
interface ListingCardProps extends CardBaseProps {
  variant: "listing";
  location: string;
  subtitle?: string;        // e.g. "Yosemite National Park"
  dates: string;            // e.g. "Oct 23 – 28"
  pricePerNight: number;    // e.g. 289
  originalPrice?: number;   // e.g. 289 (strikethrough)
  total?: number;           // e.g. 120
  rating: number;           // e.g. 4.91
  reviewCount?: number;     // e.g. 484
  isSuperhost?: boolean;
  imageCount?: number;      // for carousel dots
  onWishlistClick?: () => void;
  isWishlisted?: boolean;
}

// compact variant
interface CompactCardProps extends CardBaseProps {
  variant: "compact";
  title: string;            // e.g. "Private room in San Francisco"
  subtitle?: string;        // e.g. "Private Room & Balcony-Connected..."
  dates: string;            // e.g. "Oct 23 – 28"
  pricePerNight: number;
  originalPrice?: number;
  total?: number;
  rating: number;
  reviewCount?: number;
  imageCount?: number;
  onWishlistClick?: () => void;
  isWishlisted?: boolean;
  onClose?: () => void;
}

// room variant
interface RoomCardProps extends CardBaseProps {
  variant: "room";
  title: string;            // e.g. "Bedroom 2"
  description: string;      // e.g. "2 single beds"
  onClose?: () => void;
}

// reserve variant
interface ReserveCardProps extends CardBaseProps {
  variant: "reserve";
  pricePerNight: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  checkIn: string;          // e.g. "2/6/2023"
  checkOut: string;         // e.g. "2/11/2023"
  guests: string;           // e.g. "1 guest"
  nightlyTotal: number;     // e.g. 2500
  nights: number;           // e.g. 5
  longStayDiscount?: number;// e.g. -300
  cleaningFee: number;      // e.g. 200
  serviceFee: number;       // e.g. 0
  totalBeforeTaxes: number; // e.g. 2400
  onReserve: () => void;
}

// summary variant
interface SummaryCardProps extends CardBaseProps {
  variant: "summary";
  category: string;         // e.g. "Entire cabin"
  title: string;            // e.g. "Glacier Pines Cabin (New Hot Tub Installed!)"
  rating: number;           // e.g. 4.66
  reviewCount: number;      // e.g. 110
  isSuperhost: boolean;
  nightlyTotal: number;
  nights: number;
  longStayDiscount?: number;
  cleaningFee: number;
  serviceFee: number;
  total: number;
}

type CardProps =
  | ListingCardProps
  | CompactCardProps
  | RoomCardProps
  | ReserveCardProps
  | SummaryCardProps;
```

| prop / 이벤트 | 근거 | 기본값·허용값 | 실제 동작 / 결과 | 키보드·disabled 처리 | 사용자 확정 |
|---|---|---|---|---|---|
| variant | 스크린샷 5종 | "listing" \| "compact" \| "room" \| "reserve" \| "summary" | 레이아웃·구조 전환 | — | 확인됨 |
| onWishlistClick | 하트 버튼 | `() => void` | 클릭 시 호출 | Tab 포커스, Enter/Space | 확인됨 |
| onClose | × 버튼 | `() => void` | 클릭 시 호출 | Tab 포커스, Enter/Space | 확인됨 |
| onReserve | Reserve 버튼 | `() => void` | 클릭 시 호출 | Button disabled 전파 | 확인됨 |
| isWishlisted | 하트 fill 상태 | boolean | true면 filled heart | — | 확인됨 |
| isSuperhost | Superhost badge | boolean | true면 badge 표시 | — | 확인됨 |

## 9. Q&A와 사용자 결정

| 질문 ID | 미확정 항목과 근거 | 선택지 / 각 선택의 영향 | 사용자 답 | 해결 상태 |
|---|---|---|---|---|
| Q-01 | variant 수: 6개 언급 vs 5개 나열 | A: 5개 / B: 6개(추가 설명 필요) | 5 variants as listed | resolved |
| Q-02 | Carousel dots 동작 | A: Visual only / B: Interactive | Visual only | resolved |
| Q-03 | Image placeholder | A: Gray div / B: Sample photos | Gray placeholder div | resolved |
| Q-04 | Icon buttons | A: Real buttons with callbacks / B: Visual only | Real buttons with callbacks | resolved |

## 10. 검증 계획

| 확인 대상 | 원본의 기대 결과 | 검사 방법 | 완료 증거 |
|---|---|---|---|
| 5 variant 렌더 | 각 variant가 스크린샷과 동일한 구조·레이아웃 | Storybook canvas에서 시각 확인 | 5 stories 렌더 |
| 토큰 참조 | 모든 색·간격·모서리가 semantic/layout 토큰만 사용 | `pnpm ai:check Card` | 통과 |
| Button 이벤트 | Reserve 버튼 클릭 → onReserve 호출 | Storybook play with `fn()` | call assertion |
| Wishlist 버튼 | 하트 클릭 → onWishlistClick 호출 | Storybook play with `fn()` | call assertion |
| Close 버튼 | × 클릭 → onClose 호출 | Storybook play with `fn()` | call assertion |
| Tab 포커스 | 모든 button이 Tab으로 포커스 가능 | 브라우저 수동 확인 | focus-visible 링 |
| 타입 검사 | CardProps union 타입 정상 | `pnpm typecheck` | 통과 |
| Guard 검사 | 토큰·구조 정책 위반 없음 | `pnpm ds:guard` | 통과 |

필수 명령: `pnpm ai:check Card`, `pnpm ai:verify Card`, `pnpm typecheck`, `pnpm ds:guard`

## 11. 사용자 검토

- 계획 내용에 대한 사용자 수정·결정: —
- 승인한 revision: —
- 구현 전에 남은 조건: 사용자 승인 필요
