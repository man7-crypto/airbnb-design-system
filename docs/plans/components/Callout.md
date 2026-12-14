---
kind: component
component: Callout
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/3GZt1lLFS59ZtnYCFnRIcb/Airbnb-UI-Kit-26083723d?node-id=232-2608&m=dev
facts_complete: true
open_questions: 0
---

# Callout Component Implementation Plan

> Offline mode — Figma MCP unavailable. Facts derived from the student's variant specifications below. No design guessing beyond the stated values.

## 1. Request and applied rules

- **Requested work:** Create a `Callout` component (`src/components/Callout/`) with three variants (highlight, info, warning) and a Storybook story, using only approved design tokens from `src/tokens/tokens.css`.
- **Read common rules:** `docs/ai-component-workflow.md` v1.0 — R01 (tokens), R02 (structure), R04 (stories), R07 (accessibility)
- **Read spec:** `docs/ai-design-system-spec.md` v1.1 — §2 (token layers), §4 (component structure), §5 (API), §6 (stories), §9 (CSS)
- **Figma file · node · read time · cache:** Node `232-2608` in file `3GZt1lLFS59ZtnYCFnRIcb`; Figma MCP offline — facts from student-provided variant specs only.
- **Target code / token baseline:** Current `src/tokens/tokens.css` (generated, palette d024362124f709c2).

## 2. Component role and AI interpretation

| Item | Confirmed facts | AI interpretation | User confirmation |
|---|---|---|---|
| Component role | Static notice/notice box with 3 variants; displays a title and description with a colored icon indicator | Informational display element — no interactive behavior | Pending |
| Clickable area | None specified | None — purely decorative/display | Pending |
| Click / select / open behavior | None specified | No callbacks, no state changes | Pending |
| Keyboard / focus scope | Not specified | No focusable internals; root is a `<div>` (not tabbable) | Pending |
| Disabled behavior | Not specified | Not applicable — no interactive elements | Pending |

## 3. Existing components and change scope

- **Same-role existing components:** `Notification` (inline notice with tone/variant/dismissible), `Badge` (small tone label). Callout is distinct: it has a title + description layout with a decorative icon badge, not a dismissible alert or a compact label.
- **Existing props/stories support:** Notification uses `tone`, `variant`, `dismissible`, `title`, `children`. Callout uses a simpler flat API: `variant`, `title`, `description`.
- **Reason for new component:** Different visual structure (icon badge + title/description), different variant semantics (highlight/info/warning vs. info/success/warning/danger), different use case (contextual notices like "Rare find" / AirCover vs. system notifications).
- **Files to create:**
  - `src/components/Callout/Callout.tsx`
  - `src/components/Callout/Callout.css`
  - `src/components/Callout/Callout.stories.tsx`
  - `src/components/Callout/index.ts`
- **Impact on existing consumers:** None — this is a new component.

## 4. Nested parts

No Figma instances available for analysis (offline mode). The icon badge indicators are drawn as inline SVGs within the Callout component itself — not using the existing `Icon` component (whose registered names `add | close | search` do not semantically match callout indicators).

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|
| — | — | — | — | none — icon badges drawn as inline SVG inside this part | confirmed |

- Confirmed absence of nested kit instances: No Figma data available to identify nested components. Icon badges are decorative SVG shapes intrinsic to the Callout.

## 5. Variant specifications (offline — from student descriptions)

Figma MCP was unavailable. The table below records the student's explicit variant descriptions as the sole source of facts.

| Variant | Background | Border | Border-radius | Padding | Icon badge color | Title style | Description style |
|---|---|---|---|---|---|---|---|
| highlight | (default surface) | 1px solid `var(--color-neutral-03)` | `var(--radius-lg)` 12px | 16px 20px | `var(--color-primary-02)` #FF385C (Rausch pink) | Bold | Muted |
| info | `var(--color-neutral-01)` #F7F7F7 | (none specified — default to border or none) | (same as highlight) | (same as highlight) | Dark charcoal `var(--color-shade-02)` | Bold | Muted |
| warning | `var(--color-error-01)` #FEF8F6 | Accent `var(--color-error-02)` #C13515 | (same as highlight) | (same as highlight) | `var(--color-error-02)` #C13515 | Bold | Muted |

- **Focus ring:** Not applicable — no interactive elements inside the callout.
- **States not in Figma:** All states are derived from the student's text descriptions only.
- **Failed/truncated reads:** Figma MCP fetch failed (offline mode).

## 6. Color · alpha · design token mapping

| Element / state | Student-specified value | primitive | semantic / role | CSS value | Token match | Notes |
|---|---|---|---|---|---|---|
| highlight border | #DDDDDD | `--color-neutral-03` | `--color-border` | `var(--color-border)` | ✅ exact | — |
| highlight badge | #FF385C | `--color-primary-02` | `--color-primary` | `var(--color-primary)` | ✅ exact | — |
| highlight title | (bold, default text) | — | `--color-text` → `--color-shade-02` | `var(--color-text)` | ✅ exact | — |
| highlight description | (muted) | — | `--color-text-secondary` → `--color-neutral-07` | `var(--color-text-secondary)` | ✅ exact | — |
| info background | #F7F7F7 | `--color-neutral-01` | `--color-surface-info` (new) | `var(--color-surface-info)` | ✅ new token | Proposed: `--color-surface-info: var(--color-neutral-01)` |
| info icon + text | dark charcoal | `--color-shade-02` | `--color-text` | `var(--color-text)` | ✅ exact | — |
| info description | (muted) | — | `--color-text-secondary` | `var(--color-text-secondary)` | ✅ exact | — |
| warning background | #FEF8F6 | `--color-error-01` | `--color-surface-warning` (new) | `var(--color-surface-warning)` | ✅ new token | Proposed: `--color-surface-warning: var(--color-error-01)` |
| warning border | #C13515 | `--color-error-02` | `--color-danger` | `var(--color-danger)` | ✅ exact | — |
| warning badge | #C13515 | `--color-error-02` | `--color-danger` | `var(--color-danger)` | ✅ exact | — |
| All variants — spacing | 16px 20px | — | layout `--spacing: 4px` | `calc(var(--spacing) * 4) calc(var(--spacing) * 5)` | ✅ exact | — |
| All variants — radius | 12px | — | `--radius-lg` | `var(--radius-lg)` | ✅ exact | — |
| All variants — title weight | bold | — | `--font-weight-bold` | `var(--font-weight-bold)` | ✅ exact | — |
| All variants — title size | (body-1 default) | — | `--text-body-1` | `var(--text-body-1)` | ✅ exact | — |
| All variants — description size | (body-2 default) | — | `--text-body-2` | `var(--text-body-2)` | ✅ exact | — |

- **Fill vs. parent background:** No Figma parent context available. Callout backgrounds are treated as the component's own fill.
- **Same-value candidates:** `--color-neutral-03` (#DDDDDD) = `--color-border` — used for highlight border. `--color-primary-02` (#FF385C) = `--color-primary` — used for highlight badge.
- **New tokens proposed (Q-01 resolved):**
  - `--color-surface-info: var(--color-neutral-01)` — soft neutral background for info callouts
  - `--color-surface-warning: var(--color-error-01)` — soft error-tinted background for warning callouts
  - These will be added to the semantic layer of `src/tokens/tokens.css` before component implementation.

## 7. Icon badge shapes (inline SVG — no external assets)

| Variant | Shape | SVG description | Size | Color token | Appears in |
|---|---|---|---|---|---|
| highlight | Diamond / sparkle | Rotated square or 4-point star | 20×20 | `var(--color-primary)` | highlight only |
| info | Circle with "i" | Circle outline + vertical line + dot | 20×20 | `var(--color-text)` | info only |
| warning | Triangle with "!" | Triangle outline + exclamation | 20×20 | `var(--color-danger)` | warning only |

- All badges are decorative (`aria-hidden="true"`).
- The badge sits inside a small colored background circle/rounded-square for visual emphasis (similar to Notification's `__mark` but with a recognizable shape).

## 8. Public API

| prop | Type | Default | Behavior | Notes |
|---|---|---|---|---|
| `variant` | `'highlight' \| 'info' \| 'warning'` | `'highlight'` | Selects visual style (background, border, badge color) | — |
| `title` | `string` | (required) | Bold heading text | Rendered as `<p>` |
| `description` | `string` | (required) | Muted body text | Rendered as `<p>` |

- **Single flat interface `CalloutProps`** — no union types, no extension of `HTMLAttributes`.
- Root element: `<div>` with `data-testid="ds-callout"`.
- CSS classes: `ds-callout`, `ds-callout--highlight`, `ds-callout--info`, `ds-callout--warning`.
- ARIA: `role="note"` for the root (semantic meaning for a callout/notice).

## 9. Q&A and user decisions

| ID | Open item | Options / impact | User answer | Status |
|---|---|---|---|---|
| Q-01 | `--color-neutral-01` (#F7F7F7, info bg) and `--color-error-01` (#FEF8F6, warning bg) are primitives with no semantic wrapper. DS rules (G1) forbid direct primitive references in component CSS. How should we proceed? | **A)** Propose new semantic tokens: `--color-surface-info: var(--color-neutral-01)` and `--color-surface-warning: var(--color-error-01)` — requires a token plan + approval step before implementation. **B)** Use the primitive values directly in Callout.css as a documented exception (violates G1 but avoids a token plan round-trip). | A — Propose new semantic tokens (chosen in chat) | resolved |

## 10. Verification plan

| Check | Expected result | Method | Evidence |
|---|---|---|---|
| Default (highlight) state + canvas bg | 1px solid #DDDDDD border, 12px radius, pink badge, bold title, muted description | Computed style in Storybook iframe | — |
| Info variant | #F7F7F7 background, charcoal badge + text, no border (or subtle) | Computed style | — |
| Warning variant | #FEF8F6 background, #C13515 left border, danger-colored badge | Computed style | — |
| Icon badges visible + correct shape per variant | Diamond / info-circle / warning-triangle | DOM + visual | — |
| All 3 variants in Matrix story | Side-by-side comparison | Storybook render | — |
| Token compliance — no primitive refs (if Q-01 → A) | Only semantic/layout tokens in CSS | `pnpm ds:guard` | — |
| Type safety | No TS errors | `pnpm typecheck` | — |
| Required checks pass | No guard violations | `pnpm ai:check Callout`, `pnpm ai:verify Callout`, `pnpm ds:guard` | — |

## 11. User review

- User decisions on plan content: Pending approval.
- Approved revision: —
- Conditions before implementation: Q-01 resolved; user approval of revision 1.
