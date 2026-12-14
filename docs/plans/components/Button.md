---
kind: component
component: Button
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/SAMPLEKEY123/?node-id=0-4856
facts_complete: true
open_questions: 0
---

# Button 컴포넌트 업데이트 계획

> AI는 확인된 사실·해석·질문을 구분해 작성한다. 사용자 승인 전 구현 파일을 수정하지 않는다.

## 1. 요청과 적용 규칙

- 요청한 작업: 기존 Button 컴포넌트와 Storybook 스토리를 `src/tokens/tokens.css`의 승인된 디자인 토큰만 사용하여 업데이트
  - 3 variants: primary, secondary, tertiary (outline)
  - 3 sizes: large (48px), medium (40px), small (32px)
  - States: default, hover, active/pressed, focus-visible (2px ring), loading (three-dot), disabled
- 읽은 공통 규칙: `.claude/rules/design-tokens.md` — 컴포넌트는 semantic + layout 토큰만 참조
- Figma: 없음 (starter-spec 기반 업데이트)
- 대상 코드·토큰 기준 버전: `src/tokens/tokens.css` 현재 상태

## 2. 기존 부품과 변경 범위

- 동일 역할의 기존 컴포넌트: `src/components/Button/Button.tsx`
- 기존 variants: primary, secondary, outline, tertiary (4개) → 3개로 정리
- 기존 props: `variant`, `size`, `hasIcon`, `children` → `hasIcon` 제거 (아이콘은 children으로 전달)
- 변경할 파일:
  - `src/components/Button/Button.tsx` — 컴포넌트 로직
  - `src/components/Button/Button.css` — 스타일
  - `src/components/Button/Button.stories.tsx` — Storybook 스토리
  - `src/tokens/tokens.css` — 시맨틱 토큰 추가/변경
- 기존 사용처: `Button.figma.tsx` (생성 파일, 직접 수정 금지), `index.ts` (export 변경 없음)

## 3. 토큰 매핑

### 3.1 시맨틱 토큰 변경

| 변경 유형 | 토큰 | 현재 값 | 새 값 | 사유 |
|---|---|---|---|---|
| 추가 | `--color-bg-disabled` | (없음) | `var(--color-neutral-02)` (#EBEBEB) | disabled 배경용 시맨틱 토큰 부재 |
| 변경 | `--color-text-disabled` | `var(--color-neutral-05)` (#C2C2C2) | `var(--color-neutral-06)` (#B0B0B0) | 사용자 명세 값. 더 진한 중립으로 대비 개선 |
| 추가 | `--radius-6` | (없음) | `6px` | medium 버튼 border-radius. --radius-sm(4px)과 --radius-md(8px) 사이 값 |

> `--color-text-disabled` 변경은 Button 외 다른 컴포넌트에도 영향을 줄 수 있음. 현재 Button 외 사용처 확인 필요.

### 3.2 Variant별 토큰 매핑

**Primary**

| 상태 | 배경 | 텍스트 | 테두리 |
|---|---|---|---|
| default | `--color-primary` (#FF385C) | `--color-on-primary` (#FFFFFF) | transparent |
| hover | `--color-primary-hover` (#E6475F) | — | — |
| active | `--color-primary-active` (#D03660) | — | — |

**Secondary**

| 상태 | 배경 | 텍스트 | 테두리 |
|---|---|---|---|
| default | `--color-text` (#222222) | `--color-on-primary` (#FFFFFF) | transparent |
| hover | `--color-neutral-08` (#5E5E5E) | — | — |
| active | `--color-neutral-07` (#717171) | — | — |

> Secondary hover/active는 `--color-neutral-08` → `--color-neutral-07` 순서로 자연스러운 단계 적용.

**Tertiary (outline)**

| 상태 | 배경 | 텍스트 | 테두리 |
|---|---|---|---|
| default | `--color-bg` (#FFFFFF) | `--color-text` (#222222) | `--color-text` (#222222), 1px |
| hover | `--color-neutral-01` (#F7F7F7) | — | — |
| active | `--color-neutral-02` (#EBEBEB) | — | — |

**공통 상태**

| 상태 | 적용 방식 | 값 |
|---|---|---|
| focus-visible | CSS `:focus-visible` | `outline: 2px solid var(--color-text)`, offset 2px |
| disabled | CSS `:disabled` | bg: `var(--color-bg-disabled)`, text: `var(--color-text-disabled)`, cursor: not-allowed |
| loading | React prop `loading` | three-dot 애니메이션, `aria-busy="true"`, pointer-events: none |

## 4. 크기

| Size | min-height | border-radius | 비고 |
|---|---|---|---|
| `l` | 48px (`--spacing` * 12) | `--radius-md` (8px) | 사용자 지정 |
| `m` | 40px (`--spacing` * 10) | `--radius-6` (6px) | 새 토큰 추가 필요 |
| `s` | 32px (`--spacing` * 8) | `--radius-sm` (4px) | 기존 토큰 |

- padding: 기존 값 유지 — `calc(var(--spacing) * 2) calc(var(--spacing) * 4)` (8px 16px)
- font-size: `--text-body-1` (16px) 전체 size 공통
- font-weight: `--font-weight-medium` (500)
- `fullWidth` prop: `width: 100%` 적용 (별도 boolean)

## 5. 공개 API

| prop | 타입 | 기본값 | 설명 |
|---|---|---|---|
| `variant` | `"primary" \| "secondary" \| "tertiary"` | `"primary"` | "outline" 제거, tertiary로 통합 |
| `size` | `"l" \| "m" \| "s"` | `"m"` | l=48px, m=40px, s=32px |
| `fullWidth` | `boolean` | `false` | true이면 width: 100% |
| `loading` | `boolean` | `false` | true이면 three-dot 표시, aria-busy, 클릭 차단 |
| `children` | `ReactNode` | — | 라벨 + 선택적 선행 아이콘 |

- `hasIcon` prop 제거 — 아이콘은 `<Button><SearchIcon /> Label</Button>` 형태로 children에 전달
- `type` 기본값 `"button"` 유지
- `disabled`는 네이티브 HTML 속성 사용
- `forwardRef` 유지

## 6. Loading indicator

- Text visible + dots after (사용자 선택)
- 세 개의 점을 `span.ds-button__dots`로 렌더링, 각 점에 `animation-delay` 차이로 wave 효과
- `@keyframes ds-button-dot` CSS 애니메이션 (opacity pulse)
- `loading` 시 `aria-busy="true"`, `aria-disabled="true"` 추가
- dots 색상: 현재 variant의 텍스트 색상 (`currentColor`)

## 7. Q&A

| 질문 ID | 미확정 항목 | 선택지 | 사용자 답 | 해결 상태 |
|---|---|---|---|---|
| Q-01 | medium, small border-radius | A) m=6px s=4px / B) m=4px s=4px / C) 모두 8px | A) m=6px s=4px (chosen in chat) | resolved |
| Q-02 | `--color-text-disabled`를 #B0B0B0으로 변경하면 다른 컴포넌트에도 영향. 기존 #C2C2C2 유지 + 새 토큰 추가? | A) 기존 토큰 값을 #B0B0B0으로 변경 / B) 새 `--color-text-disabled-strong` 추가 | A) 기존 토큰 값 변경 (chosen in chat) | resolved |

## 8. 검증 계획

| 확인 대상 | 검사 방법 |
|---|---|
| 타입체크 | `pnpm typecheck` |
| DS guard | `pnpm ds:guard` (G1-G16) |
| ai:check | `pnpm ai:check Button` |
| ai:verify | `pnpm ai:verify Button` |
| Storybook play | click assertions, Tab/focus, disabled non-call |
| 모든 variant × size × state | Matrix story로 렌더링 확인 |
| Loading animation | play story에서 three-dot 동작 확인 |
| fullWidth | story에서 width: 100% 확인 |

필수 명령: `pnpm ai:check Button`, `pnpm ai:verify Button`, `pnpm typecheck`, `pnpm ds:guard`.

## 9. 사용자 검토

- 계획 내용에 대한 사용자 수정·결정: Q-01, Q-02 답변 대기
- 승인한 revision: —
- 구현 전에 남은 조건: Q&A 2개 해결
