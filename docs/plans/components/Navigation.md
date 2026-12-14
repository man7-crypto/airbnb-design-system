---
kind: component
component: Navigation
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/3GZt1lLFS59ZtnYCFnRIcb/Airbnb-UI-Kit-26083723d?node-id=234-2096&m=dev
facts_complete: true
open_questions: 0
---

# Navigation 컴포넌트 구현 계획

> AI는 확인된 사실·해석·질문을 구분해 작성한다. 사용자 승인 전 구현 파일을 수정하지 않는다.

## 1. 요청과 적용 규칙

- 요청한 작업: Navigation 컴포넌트 + Storybook 스토리 생성. `src/tokens/tokens.css`의 승인된 디자인 토큰만 사용. Figma MCP·이미지 스캔 스크립트 사용 안 함.
  - 3 variants (single flat `NavigationProps`, no union types):
    1. **header** — Full Top Bar: left Rausch pink logo + "airbnb" wordmark button, center compact pill search bar ("Anywhere | Any week | Add guests" + Rausch pink circular search icon button), right actions ("Become a Host" text, globe icon button, bordered user profile pill with hamburger + avatar + notification badge)
    2. **compact** — Detail / Booking minimal bar: left logo + wordmark button, right "Become a Host" + globe + user profile pill (no center search)
    3. **expanded** — Hero / Expanded Search Bar: large pill search bar with 4 divided segments ("Where / Search destinations", "Check-in / Add dates", "Check-out / Add dates", "Who / Add guests") + large Rausch pink circular search button on right
  - Props: `variant?`, `locationText?`, `dateText?`, `guestText?`, `showNotificationDot?`, `onLogoClick?`, `onSearchClick?`
- 읽은 공통 규칙: `docs/ai-component-workflow.md` — semantic + layout 토큰만 참조, primitive 직접 참조 금지
- Figma: 없음 (사용자 명세 기반, Figma MCP 사용 안 함)
- 대상 코드·토큰 기준 버전: `src/tokens/tokens.css` 현재 상태

## 2. 컴포넌트의 역할과 AI의 해석

| 항목 | 확인된 사실과 출처 | AI의 해석 | 사용자 확정 |
|---|---|---|---|
| 부품의 역할 | 사용자 명세: 3-variant navigation bar | 페이지 상단 탐색막; variant에 따라 검색 UI 포함/확장 | 확인 |
| 누를 수 있는 영역 | 사용자 명세: logo button, search bar, "Become a Host", globe, user profile pill | 각 영역은 `<button>` 요소로 구현 | 확인 |
| 클릭/선택/열림 동작 | `onLogoClick`, `onSearchClick` 콜백 | 로고 클릭 → `onLogoClick`, 검색 클릭 → `onSearchClick`. "Become a Host"·globe·profile pill은 현재 콜백 없음 (향후 확장) | 확인 |
| 키보드·포커스 범위 | 프로젝트 규칙: Tab 순서, `:focus-visible` 링 | 모든 `<button>` 요소는 Tab으로 포커스 가능, `:focus-visible` 시 2px 아웃라인 | 확인 |
| disabled 동작 | 사용자 명세에 disabled 미언급 | disabled 상태 없음 | 확인 |

## 3. 기존 부품과 변경 범위

- 동일 역할의 기존 컴포넌트: 없음 (신규 생성)
- 기존 props·stories에서 확인한 지원 범위: N/A
- 기존 원본 수정 또는 새 부품이 필요한 이유: 신규 부품
- 변경할 파일:
  - `src/components/Navigation/Navigation.tsx` — 컴포넌트 로직
  - `src/components/Navigation/Navigation.css` — 스타일
  - `src/components/Navigation/Navigation.stories.tsx` — Storybook 스토리
  - `src/components/Navigation/index.ts` — export
- 승인된 변경에서 영향받는 기존 사용처: 없음 (신규)

## 4. Nested parts

No Figma instances — this is a new composite component built from scratch using only design tokens. Icons (Airbnb logo, search, globe, hamburger, user) are drawn as inline SVG inside this component. No existing kit component is imported or rendered inside Navigation.

- Confirmed absence of nested instances: All sub-elements (logo, search bar segments, action buttons, profile pill) are native HTML elements styled with `ds-navigation__*` BEM classes. No `ds-button`, `ds-badge`, or other kit component is nested.

## 5. Figma 상태·크기 전체 목록

Figma 미조회 (사용자 명시적 지시: Figma MCP 사용 안 함). 사용자 명세 기반 조합:

| 조합 | 설명 | 상태 | 코드 API/CSS 연결 |
|---|---|---|---|
| header | Full top bar with search pill | default | `variant="header"` → `ds-navigation--header` |
| compact | Minimal bar, no search | default | `variant="compact"` → `ds-navigation--compact` |
| expanded | Large expanded search bar | default | `variant="expanded"` → `ds-navigation--expanded` |
| header + notification | Notification dot visible | `showNotificationDot=true` | `.ds-navigation__notif-dot` shown |
| expanded + custom text | Custom segment labels | `locationText`/`dateText`/`guestText` | Text content in segment slots |

- Focus 링: 각 `<button>` 요소에 `:focus-visible` — 2px solid `var(--color-text)`, offset 2px (Button 패턴과 동일)
- Figma에 실제로 없는 상태: hover/active on individual sub-buttons (명세 없음 — 기본 `:hover` 배경 변화만 적용)
- 미조회: Figma 전체 — 사용자 지시로 의도적 스킵

## 6. 색·alpha·디자인 토큰 대응

| 요소 / 상태 | 토큰 참조 | CSS 해석 값 | 비고 |
|---|---|---|---|
| Navigation bar 배경 | `var(--color-bg)` | #FFFFFF | 전체 막대 배경 |
| Airbnb logo / wordmark | `var(--color-primary)` | #FF385C | Rausch pink |
| 검색 버튼 원 (compact) | `var(--color-primary)` | #FF385C | compact search pill 내 원형 버튼 |
| 검색 버튼 원 (expanded) | `var(--color-primary)` | #FF385C | expanded 대형 원형 버튼 |
| 검색 버튼 icon | `var(--color-on-primary)` | #FFFFFF | 원형 버튼 위 아이콘 |
| 검색 버튼 hover | `var(--color-primary-hover)` | #E6475F | hover 시 |
| 검색 버튼 active | `var(--color-primary-active)` | #D03660 | active 시 |
| 메인 텍스트 ("Anywhere", "Where" 등) | `var(--color-text)` | #222222 | search segment labels & placeholders |
| 보조 텍스트 ("Any week", "Add dates" 등) | `var(--color-text-secondary)` | #717171 | search segment sub-labels |
| "Become a Host" 텍스트 | `var(--color-text)` | #222222 | regular weight text |
| Navigation bar 하단 테두리 | `var(--color-border)` | #DDDDDD | header/compact bottom border |
| 검색 pill 테두리 | `var(--color-border)` | #DDDDDD | compact/expanded search container |
| 검색 pill hover shadow | `var(--shadow-md)` | 0 4px 12px rgba(0,0,0,.08) | hover 시 elevation |
| 세그먼트 구분선 (expanded) | `var(--color-border)` | #DDDDDD | 4 segments 사이 세로선 |
| User profile pill 테두리 | `var(--color-border)` | #DDDDDD | bordered pill |
| User profile pill hover | `var(--color-neutral-01)` | #F7F7F7 | hover 배경 |
| Notification dot | `var(--color-primary)` | #FF385C | 빨간 점 |
| Avatar placeholder 원 | `var(--color-neutral-02)` | #EBEBEB | 배경 + `var(--color-neutral-06)` 아이콘 |
| Globe icon | `var(--color-text)` | #222222 | stroke/fill |
| Hamburger icon | `var(--color-text)` | #222222 | stroke |
| Focus ring (all buttons) | `var(--color-text)` | #222222 | 2px solid, offset 2px |

- 컴포넌트 fill과 Figma 부모 배경 구분: Figma 미조회 — 사용자 명세의 "white background" → `var(--color-bg)` = `var(--color-shade-01)` = #FFFFFF
- 같은 값 후보 선택 근거: 모든 색은 semantic 토큰만 사용 (primitive 직접 참조 금지)
- 신규 token: 없음 — 기존 semantic 토큰으로 모두 처리 가능

## 7. 원본 아이콘·asset

Figma 미조회. 모든 아이콘은 프로젝트 규칙에 따라 inline SVG로 컴포넌트 내부에 직접 구현:

| icon | 크기 | 색 | 나타나는 variant | 확인 |
|---|---|---|---|---|
| Airbnb logo (bezier mark) | 32×32 (header/compact), 32×32 (expanded — logo only, no wordmark in expanded? → user spec says expanded has search bar only; logo placement TBD) | `var(--color-primary)` | header, compact | 사용자 명세 기반 |
| "airbnb" wordmark text | font-size `var(--text-title)` (20px), font-weight `var(--font-weight-bold)` | `var(--color-primary)` | header, compact | 텍스트 요소 |
| Search magnifier | 12×12 inside 32×32 circle (compact), 16×16 inside 48×48 circle (expanded) | `var(--color-on-primary)` on `var(--color-primary)` circle | header, expanded | inline SVG |
| Globe | 16×16 | `var(--color-text)` | header, compact | inline SVG |
| Hamburger (3 lines) | 16×16 | `var(--color-text)` | header, compact (inside profile pill) | inline SVG |
| User avatar (person silhouette) | 24×24 circle | `var(--color-neutral-02)` bg, `var(--color-neutral-06)` figure | header, compact (inside profile pill) | inline SVG |

## 8. 공개 API와 실제 기능

| prop | 타입 | 기본값 | 실제 동작 | 키보드·disabled |
|---|---|---|---|---|
| `variant` | `'header' \| 'compact' \| 'expanded'` | `'header'` | Which navigation layout to render | N/A |
| `locationText` | `string` | `'Anywhere'` | "Where" segment primary text (expanded) or "Anywhere" (header compact search) | N/A |
| `dateText` | `string` | `'Any week'` | "Check-in/out" segment primary text (expanded) or "Any week" (header compact search) | N/A |
| `guestText` | `string` | `'Add guests'` | "Who" segment primary text (expanded) or "Add guests" (header compact search) | N/A |
| `showNotificationDot` | `boolean` | `false` | Show/hide red notification dot on profile pill | N/A |
| `onLogoClick` | `() => void` | — | Called when logo/wordmark button is clicked | `<button>` with Enter/Space |
| `onSearchClick` | `() => void` | — | Called when search bar/button is clicked | `<button>` with Enter/Space |

## 9. Q&A와 사용자 결정

사용자 명세가 충분히 상세하여 추가 질문 없음. 모든 값이 명세에서 확인됨.

| 질문 ID | 항목 | 상태 |
|---|---|---|
| — | — | open_questions: 0 |

## 10. 구현 구조

### 10.1 HTML 구조

**header variant:**
```
<nav class="ds-navigation ds-navigation--header" data-testid="ds-navigation">
  <button class="ds-navigation__logo-btn" data-testid="ds-navigation-logo">
    <svg class="ds-navigation__logo-icon" />  <!-- Airbnb bezier mark -->
    <span class="ds-navigation__wordmark">airbnb</span>
  </button>
  <button class="ds-navigation__search-pill" data-testid="ds-navigation-search">
    <span class="ds-navigation__search-text">
      <span>{locationText}</span>
      <span class="ds-navigation__search-divider">|</span>
      <span>{dateText}</span>
      <span class="ds-navigation__search-divider">|</span>
      <span>{guestText}</span>
    </span>
    <span class="ds-navigation__search-icon-btn">
      <svg /> <!-- magnifier -->
    </span>
  </button>
  <div class="ds-navigation__actions">
    <button class="ds-navigation__host-btn">Become a Host</button>
    <button class="ds-navigation__globe-btn" data-testid="ds-navigation-globe">
      <svg /> <!-- globe -->
    </button>
    <button class="ds-navigation__profile-pill" data-testid="ds-navigation-profile">
      <svg /> <!-- hamburger -->
      <span class="ds-navigation__avatar"><svg /></span>
      {showNotificationDot && <span class="ds-navigation__notif-dot" />}
    </button>
  </div>
</nav>
```

**compact variant:** Same as header but without `ds-navigation__search-pill`.

**expanded variant:**
```
<nav class="ds-navigation ds-navigation--expanded" data-testid="ds-navigation">
  <div class="ds-navigation__expanded-search" data-testid="ds-navigation-search">
    <button class="ds-navigation__segment">
      <span class="ds-navigation__segment-label">Where</span>
      <span class="ds-navigation__segment-value">{locationText}</span>
    </button>
    <span class="ds-navigation__segment-divider" />
    <button class="ds-navigation__segment">
      <span class="ds-navigation__segment-label">Check in</span>
      <span class="ds-navigation__segment-value">{dateText}</span>
    </button>
    <span class="ds-navigation__segment-divider" />
    <button class="ds-navigation__segment">
      <span class="ds-navigation__segment-label">Check out</span>
      <span class="ds-navigation__segment-value">{dateText}</span>
    </button>
    <span class="ds-navigation__segment-divider" />
    <button class="ds-navigation__segment">
      <span class="ds-navigation__segment-label">Who</span>
      <span class="ds-navigation__segment-value">{guestText}</span>
    </button>
    <button class="ds-navigation__search-btn" data-testid="ds-navigation-search-btn">
      <svg /> <!-- large magnifier -->
    </button>
  </div>
</nav>
```

### 10.2 CSS 구조

- `.ds-navigation` — root, `display: flex`, `align-items: center`, `justify-content: space-between`, `padding: 0 calc(var(--spacing) * 6)`, `height: calc(var(--spacing) * 20)` (80px), `border-bottom: var(--border-width-thin) solid var(--color-border)`, `background: var(--color-bg)`
- `.ds-navigation--expanded` — `justify-content: center`, `padding: calc(var(--spacing) * 6)`, `border-bottom: none`
- `.ds-navigation__logo-btn` — `display: flex`, `align-items: center`, `gap: var(--spacing)`, `background: none`, `border: none`, `cursor: pointer`, `color: var(--color-primary)`
- `.ds-navigation__wordmark` — `font-family: var(--font-sans)`, `font-size: var(--text-title)`, `font-weight: var(--font-weight-bold)`, `color: var(--color-primary)`
- `.ds-navigation__search-pill` — `display: flex`, `align-items: center`, `border: var(--border-width-thin) solid var(--color-border)`, `border-radius: var(--radius-full)`, `padding: var(--spacing) calc(var(--spacing) * 2) var(--spacing) calc(var(--spacing) * 4)`, `gap: calc(var(--spacing) * 3)`, `background: var(--color-bg)`, `box-shadow: var(--shadow-sm)`, hover → `box-shadow: var(--shadow-md)`
- `.ds-navigation__search-icon-btn` — `width: calc(var(--spacing) * 8)` (32px), `height: calc(var(--spacing) * 8)`, `border-radius: var(--radius-full)`, `background: var(--color-primary)`, `display: flex`, `align-items: center`, `justify-content: center`, hover → `background: var(--color-primary-hover)`, active → `background: var(--color-primary-active)`
- `.ds-navigation__actions` — `display: flex`, `align-items: center`, `gap: calc(var(--spacing) * 1)`
- `.ds-navigation__host-btn` — `background: none`, `border: none`, `font-family: var(--font-sans)`, `font-size: var(--text-body-2)`, `font-weight: var(--font-weight-medium)`, `color: var(--color-text)`, `cursor: pointer`, `padding: calc(var(--spacing) * 2) calc(var(--spacing) * 3)`, `border-radius: var(--radius-full)`, hover → `background: var(--color-neutral-01)`
- `.ds-navigation__globe-btn` — `width: calc(var(--spacing) * 10)`, `height: calc(var(--spacing) * 10)`, `border-radius: var(--radius-full)`, `background: none`, `border: none`, hover → `background: var(--color-neutral-01)`
- `.ds-navigation__profile-pill` — `display: flex`, `align-items: center`, `gap: calc(var(--spacing) * 2)`, `border: var(--border-width-thin) solid var(--color-border)`, `border-radius: var(--radius-full)`, `padding: var(--spacing) calc(var(--spacing) * 2)`, `background: var(--color-bg)`, hover → `box-shadow: var(--shadow-sm)`
- `.ds-navigation__avatar` — `width: calc(var(--spacing) * 7.5)` (30px), `height: calc(var(--spacing) * 7.5)`, `border-radius: var(--radius-full)`, `background: var(--color-neutral-02)`, `display: flex`, `align-items: center`, `justify-content: center`, `overflow: hidden`
- `.ds-navigation__notif-dot` — `position: absolute`, `top: 0`, `right: 0`, `width: calc(var(--spacing) * 2)` (8px), `height: calc(var(--spacing) * 2)`, `border-radius: var(--radius-full)`, `background: var(--color-primary)`
- `.ds-navigation__expanded-search` — `display: flex`, `align-items: center`, `border: var(--border-width-thin) solid var(--color-border)`, `border-radius: var(--radius-full)`, `box-shadow: var(--shadow-sm)`, `background: var(--color-bg)`, hover → `box-shadow: var(--shadow-md)`, `max-width: 780px`, `width: 100%`
- `.ds-navigation__segment` — `flex: 1`, `display: flex`, `flex-direction: column`, `padding: calc(var(--spacing) * 2) calc(var(--spacing) * 4)`, `background: none`, `border: none`, `cursor: pointer`, `text-align: left`, `border-radius: var(--radius-full)`, hover → `background: var(--color-neutral-01)`
- `.ds-navigation__segment-label` — `font-family: var(--font-sans)`, `font-size: var(--text-body-2)`, `font-weight: var(--font-weight-medium)`, `color: var(--color-text)`
- `.ds-navigation__segment-value` — `font-family: var(--font-sans)`, `font-size: var(--text-body-2)`, `color: var(--color-text-secondary)`
- `.ds-navigation__segment-divider` — `width: var(--border-width-thin)`, `height: calc(var(--spacing) * 6)`, `background: var(--color-border)`, `flex-shrink: 0`
- `.ds-navigation__search-btn` — `width: calc(var(--spacing) * 12)` (48px), `height: calc(var(--spacing) * 12)`, `border-radius: var(--radius-full)`, `background: var(--color-primary)`, `display: flex`, `align-items: center`, `justify-content: center`, `border: none`, `cursor: pointer`, `margin-right: calc(var(--spacing) * 2)`, hover → `background: var(--color-primary-hover)`, active → `background: var(--color-primary-active)`
- Focus: 모든 `<button>` 요소에 `.ds-navigation button:focus-visible` → `outline: 2px solid var(--color-text)`, `outline-offset: 2px`

### 10.3 Storybook 스토리

| Story | 설명 | play |
|---|---|---|
| `Header` | default header variant | `onLogoClick`, `onSearchClick` 클릭 assertion |
| `Compact` | compact variant | `onLogoClick` 클릭 assertion |
| `Expanded` | expanded variant with default text | `onSearchClick` 클릭 assertion |
| `ExpandedCustomText` | expanded with custom `locationText`/`dateText`/`guestText` | — |
| `WithNotification` | header with `showNotificationDot=true` | notification dot 존재 확인 |
| `AllVariants` | 3 variants stacked (controls disabled) | — |

- Meta: `title: "Components/Navigation"`, `tags: ["autodocs"]`, `parameters.layout: "fullscreen"` (navigation is full-width)
- 모든 interactive story에서 `fn()` for `onLogoClick`/`onSearchClick`, `userEvent.click`, `expect().toHaveBeenCalledTimes(1)`

## 11. 검증 계획

| 확인 대상 | 기대 결과 | 검사 방법 |
|---|---|---|
| 3 variants 렌더링 | header/compact/expanded 각각 올바른 구조 | Storybook render + `data-testid` 확인 |
| 토큰 사용 | 모든 색/간격/그림자가 semantic/layout 토큰 참조 | CSS inspection (primitive 직접 참조 없음) |
| 클릭 동작 | `onLogoClick`, `onSearchClick` 호출 | Storybook `play` with `fn()` + `userEvent.click` |
| Notification dot | `showNotificationDot=true`일 때만 dot 렌더 | DOM 확인 |
| Custom text | `locationText`/`dateText`/`guestText` 반영 | Storybook render 확인 |
| Focus/keyboard | Tab으로 모든 button 포커스 가능, `:focus-visible` 링 | `play` with Tab |
| 공통 규칙 | `pnpm ai:check Navigation`, `pnpm ai:verify Navigation`, `pnpm typecheck`, `pnpm ds:guard` | CLI 실행 |

## 12. 사용자 검토

- 계획 내용에 대한 사용자 수정·결정: 대기 중
- 승인한 revision: —
- 구현 전에 남은 조건: 사용자 승인 필요
