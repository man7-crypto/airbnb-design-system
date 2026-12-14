---
kind: component
component: Chips
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/3GZt1lLFS59ZtnYCFnRIcb/Airbnb-UI-Kit-26083723d?node-id=234-2569&m=dev
facts_complete: true
open_questions: 0
---

# Chips 컴포넌트 구현 계획

> AI는 확인된 사실·해석·질문을 구분해 작성한다. 사용자 승인 전 구현 파일을 수정하지 않는다.

## 1. 요청과 적용 규칙

- 요청한 작업: Airbnb Filter Pill 스타일의 Chips 컴포넌트와 Storybook 스토리를 `src/tokens/tokens.css`의 승인된 디자인 토큰만 사용하여 신규 구현
  - 3 상태: default, selected, disabled
  - 단일 flat `ChipsProps` 인터페이스 (union type 금지)
  - Props: `label`, `selected?`, `disabled?`, `onClick?`
- 읽은 공통 규칙: `docs/ai/work-card.md` v1, `src/tokens/tokens.css` 현재 상태
- Figma: offline mode — Figma MCP 호출 금지, `pnpm ds:figma` 실행 금지. 사용자 제공 사양을 사실 근거로 사용
- 대상 코드·토큰 기준 버전: `src/tokens/tokens.css` 현재 상태

## 2. 컴포넌트의 역할과 AI의 해석

| 항목 | 확인된 사실 (사용자 사양) | AI의 해석 | 사용자 확정 |
|---|---|---|---|
| 부품의 역할 | Airbnb Filter Pill — 필터 선택용 토글 pill 버튼 | 클릭으로 선택/해제 전환. 폼 제출 아닌 UI 필터 토글 | 확인 |
| 누를 수 있는 영역 | pill 전체 (height 36px, padding 0 16px) | `<button>` 전체가 클릭 영역 | 확인 |
| 클릭/선택 동작 | `selected` boolean prop, `onClick` callback | controlled component. 부모가 `selected` 상태 관리 | 확인 |
| 키보드·포커스 범위 | 명시 없음 | `<button>` 이므로 기본 Tab 포커스. `:focus-visible` 링 적용 | 확인 |
| disabled 동작 | `disabled` boolean prop | 네이티브 `disabled` 속성 + 시각 변화 + 클릭 차단 | 확인 |

## 3. 기존 부품과 변경 범위

- 동일 역할의 기존 컴포넌트: 없음 (신규)
- 변경할 파일:
  - `src/components/Chips/Chips.tsx` — 컴포넌트 로직 (신규)
  - `src/components/Chips/Chips.css` — 스타일 (신규)
  - `src/components/Chips/Chips.stories.tsx` — Storybook 스토리 (신규)
  - `src/components/Chips/index.ts` — export 배럴 (신규)
- 승인된 변경에서 영향받는 기존 사용처: 없음 (신규 부품)

## 4. Nested parts

이 컴포넌트는 Figma 인스턴스(하위 부품)를 포함하지 않는다. Text 컴포넌트도 사용하지 않고, pill 내부 텍스트는 자체 `<span>`으로 렌더링한다.

- Nested parts 없음 확인.

## 5. 상태·크기 목록

| 조합 | 적용 영역 | 기본 상태와 다른 값 | 코드 API/CSS 연결 | 확정 |
|---|---|---|---|---|
| Default | pill 전체 | bg #FFFFFF, border 1px #DDDDDD, text #222222, h 36px, radius 999px | `.ds-chips` | 확인 |
| Selected | pill 전체 | bg #F7F7F7, border 2px #222222, text #222222 | `.ds-chips--selected` | 확인 |
| Disabled | pill 전체 | bg #EBEBEB, text #B0B0B0, border transparent, cursor not-allowed | `.ds-chips:disabled` | 확인 |

- Figma에 실제로 없는 상태: hover/active/focus 명시 없음. CSS `:hover`, `:focus-visible`는 기본 패턴으로 추가
- 크기: 단일 크기 (height 36px)

## 6. 색·디자인 토큰 대응

| 요소 / 상태 | 사용자 사양 값 | primitive | semantic / CSS 해석 | 비고 |
|---|---|---|---|---|
| Default 배경 | #FFFFFF | `--color-shade-01` | `var(--color-bg)` | semantic ✓ |
| Default 텍스트 | #222222 | `--color-shade-02` | `var(--color-text)` | semantic ✓ |
| Default 테두리 | #DDDDDD 1px | `--color-neutral-03` | `var(--color-border)` | semantic ✓ |
| Selected 배경 | #F7F7F7 | `--color-neutral-01` | `var(--color-neutral-01)` | ⚠ primitive — 해당 semantic 토큰 없음. Button.css도 동일 토큰 직접 사용 |
| Selected 테두리 | #222222 2px | `--color-shade-02` | `var(--color-text)` + `var(--border-width-thick)` | semantic ✓ |
| Disabled 배경 | #EBEBEB | `--color-neutral-02` | `var(--color-neutral-02)` | ⚠ primitive — `--color-bg-disabled` semantic 토큰 부재. Button.css도 동일 토큰 직접 사용 |
| Disabled 텍스트 | #B0B0B0 | `--color-neutral-06` | `var(--color-neutral-06)` 직접 사용 | 사용자 선택: semantic 토큰(--color-text-disabled = #C2C2C2) 대신 primitive 직접 사용 |

- `--radius-full` (9999px)는 사용자 사양 999px과 시각적으로 동일 (완전 pill 형태). 토큰 값 사용
- height 36px = `calc(var(--spacing) * 9)`
- padding 0 16px = `0 calc(var(--spacing) * 4)`

## 7. 원본 아이콘·asset

아이콘 지원 없음 (Q-01 답변: 추가하지 않음). Props는 `label`, `selected`, `disabled`, `onClick`만 구현.

## 8. 공개 API

| prop | 타입 | 기본값 | 동작 | 키보드·disabled 처리 | 확정 |
|---|---|---|---|---|---|
| `label` | `string` | (required) | pill 내부 텍스트 | — | 확인 |
| `selected` | `boolean` | `false` | 선택 상태 제어 | — | 확인 |
| `disabled` | `boolean` | `false` | 비활성화 | 네이티브 `disabled` + `aria-disabled` | 확인 |
| `onClick` | `() => void` | `undefined` | 클릭 콜백 | disabled 시 호출 차단 | 확인 |

- `forwardRef` 사용 (Button 패턴 준수)
- `data-testid="ds-chips"`
- `type="button"` 기본값

## 9. Q&A와 사용자 결정

| 질문 ID | 미확정 항목 | 선택지 | 사용자 답 | 해결 상태 |
|---|---|---|---|---|
| Q-01 | 기본 상태 설명에 "optional leading icon" 언급. Props 목록에는 icon prop 없음. 아이콘 지원을 추가할 것인가? | A) 추가하지 않음 (명시된 Props만 구현) / B) `icon?: ReactNode` 추가 (label 앞에 아이콘 렌더링) | A) 추가하지 않음 (chosen in chat) | resolved |

## 10. 구현 상세

### 10.1 CSS 구조

```
.ds-chips                         — 기본 스타일 (default state)
.ds-chips--selected               — selected state override
.ds-chips:disabled                — disabled state (native :disabled)
.ds-chips:focus-visible           — 포커스 링
.ds-chips:hover:not(:disabled)    — hover (미명시, 기본 패턴)
```

### 10.2 CSS 토큰 사용

```css
.ds-chips {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: calc(var(--spacing) * 9);          /* 36px */
  padding: 0 calc(var(--spacing) * 4);       /* 0 16px */
  border: var(--border-width-thin) solid var(--color-border);  /* 1px #DDDDDD */
  border-radius: var(--radius-full);          /* pill */
  background: var(--color-bg);                /* #FFFFFF */
  color: var(--color-text);                   /* #222222 */
  font-family: var(--font-sans);
  font-size: var(--text-body-2);              /* 14px — filter pill은 작은 텍스트 */
  font-weight: var(--font-weight-medium);     /* 500 */
  line-height: var(--leading-normal);
  cursor: pointer;
  transition: all var(--duration-fast) var(--ease-standard);
}

.ds-chips--selected {
  background: var(--color-neutral-01);        /* #F7F7F7 — primitive (semantic 부재) */
  border: var(--border-width-thick) solid var(--color-text);  /* 2px #222222 */
}

.ds-chips:hover:not(:disabled) {
  background: var(--color-neutral-01);        /* hover 시 약간 강조 */
}

.ds-chips:focus-visible {
  outline: 2px solid var(--color-text);
  outline-offset: 2px;
}

.ds-chips:disabled {
  background: var(--color-neutral-02);        /* #EBEBEB — primitive (semantic 부재) */
  color: var(--color-neutral-06);             /* #B0B0B0 — 사용자 사양 값 */
  border-color: transparent;
  cursor: not-allowed;
}
```

### 10.3 Stories 구조

| Story | 설명 | play |
|---|---|---|
| `Default` | 기본 state | click → `onClick` 호출 확인 |
| `Selected` | selected=true | click → `onClick` 호출 확인 |
| `Disabled` | disabled=true | click → `onClick` 미호출 확인 |
| `Matrix` | default × selected × disabled 한눈에 | controls 비활성화 |

## 11. 검증 계획

| 확인 대상 | 검사 방법 |
|---|---|
| 타입체크 | `pnpm typecheck` |
| DS guard | `pnpm ds:guard` (G1-G16) |
| ai:check | `pnpm ai:check Chips` |
| ai:verify | `pnpm ai:verify Chips` |
| Storybook play | click assertions, disabled non-call, Tab/focus |
| 모든 state | Matrix story로 렌더링 확인 |
| 토큰 사용 | primitive 직접 사용 최소화, semantic 우선 |

필수 명령: `pnpm ai:check Chips`, `pnpm ai:verify Chips`, `pnpm typecheck`, `pnpm ds:guard`.

## 12. 사용자 검토

- 계획 내용에 대한 사용자 수정·결정: Q-01 해결 (아이콘 없음), disabled text → `var(--color-neutral-06)` 직접 사용
- 승인한 revision: —
- 구현 전에 남은 조건: 없음
