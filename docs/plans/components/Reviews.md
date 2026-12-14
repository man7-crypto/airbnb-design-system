---
kind: component
component: Reviews
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/3GZt1lLFS59ZtnYCFnRIcb/Airbnb-UI-Kit-26083723d?node-id=235-2442&m=dev
facts_complete: true
open_questions: 0
---

# Reviews 컴포넌트 구현 계획

> AI는 확인된 사실·해석·질문을 구분해 작성한다. 사용자 승인 전 구현 파일을 수정하지 않는다. `approved`는 사용자만 확정한다.

## 1. 요청과 적용 규칙

- 요청한 작업: Reviews 컴포넌트 + Storybook 스토리 생성. `src/tokens/tokens.css`의 승인된 디자인 토큰만 사용.
  - variant `summary`: 전체 별점 헤더 + 6개 카테고리 진행 바
  - variant `card`: 개별 리뷰 카드 (아바타/이니셜, 이름, 날짜, 별점, 댓글)
  - 단일 플랫 인터페이스 `ReviewsProps` (union type 금지)
- 읽은 공통 규칙: `docs/ai-component-workflow.md` v1.0, `docs/ai-design-system-spec.md` v1.1
- Figma 파일·노드·조회 시점: Figma Desktop MCP 연결 불가 (offline mode). 사용자 명시적 지침: "Do NOT run pnpm ds:figma or call Figma MCP (offline mode)."
- 대상 코드·토큰 기준 버전: `src/tokens/tokens.css` 현재 상태 (primitive + semantic + layout tokens)
- 근거: 사용자 명세 + `my-website/pages/ListingDetailPage.tsx`의 인라인 리뷰 패턴 참조

## 2. 컴포넌트의 역할과 AI의 해석

| 항목 | 확인된 사실과 출처 | AI의 해석 | 사용자의 확정/정정 |
|---|---|---|---|
| 부품의 역할 | 사용자 명세: 리뷰 요약 및 개별 리뷰 표시 | 두 variant: `summary` (카테고리별 평점 바), `card` (개별 리뷰) | 확인 |
| 누를 수 있는 영역 | 사용자 명세에 없음 | 없음 — 정적 표시 컴포넌트 | 확인 |
| 클릭/선택/열림 동작 | 사용자 명세에 없음 | 없음 | 확인 |
| 키보드·포커스 범위 | 사용자 명세에 없음 | 포커스 불필요 (정적 콘텐츠) | 확인 |
| disabled 동작 | 사용자 명세에 없음 | 해당 없음 | 확인 |

## 3. 기존 부품과 변경 범위

- 동일 역할의 기존 컴포넌트: 없음 (신규)
- 참고 사용처: `my-website/pages/ListingDetailPage.tsx` — 인라인 리뷰 섹션 (★ 4.90 · 128 reviews, 리뷰 카드 4개)
- 새 부품이 필요한 이유: ListingDetailPage의 인라인 리뷰를 재사용 가능한 DS 컴포넌트로 추출
- 변경할 파일:
  - `src/components/Reviews/Reviews.tsx` — 컴포넌트 로직
  - `src/components/Reviews/Reviews.css` — 스타일 (semantic/layout 토큰만)
  - `src/components/Reviews/Reviews.stories.tsx` — Storybook 스토리
  - `src/components/Reviews/index.ts` — export
- 승인된 변경에서 영향받는 기존 사용처: 없음 (신규 부품)

## 4. Nested parts

이 컴포넌트는 Figma 인스턴스나 기존 DS 부품을 하위로 포함하지 않는다. 모든 요소(별, 진행 바, 아바타)는 Reviews 내부에서 직접 렌더링한다.

- Nested parts 없음 — 확인된 부속 인스턴스 없음.

## 5. Figma 상태·크기 전체 목록

Figma offline mode — 사용자 명세 기반:

| 조합 | 발생 이벤트 또는 지속 상태 | 적용 영역 | 코드 API/CSS 연결 | 확정 여부 |
|---|---|---|---|---|
| summary — default | 정적 표시 | 전체 영역 | `variant="summary"` | 확인 |
| card — default | 정적 표시 | 전체 영역 | `variant="card"` | 확인 |

- Figma에 실제로 없는 상태·조합: hover/active/disabled (정적 표시 컴포넌트)
- 미조회/실패/잘린 응답: Figma Desktop MCP 연결 불가 (fetch failed)

## 6. 색·alpha·디자인 토큰 대응

| 요소 / 상태 | semantic / 역할 | 생성 CSS의 해석 값 | 미확정 또는 새 매핑 필요 사유 |
|---|---|---|---|
| 전체 텍스트 | `--color-text` | #222222 | — |
| 보조 텍스트 (날짜, 라벨) | `--color-text-secondary` | #717171 | — |
| 별 (fill) | `--color-text` | #222222 | 확인 — --color-text 선택 |
| 진행 바 fill | `--color-shade-02` | #222222 | 사용자 지정 |
| 진행 바 track | `--color-neutral-02` | #EBEBEB | — |
| 아바타 배경 | `--color-shade-02` | #222222 | 확인 — dark circle 선택 |
| 아바타 텍스트 (이니셜) | `--color-on-primary` | #FFFFFF | 확인 — white text 선택 |
| 카드 배경 | `--color-bg` | #FFFFFF | — |
| 카드 테두리 | `--color-border` | #DDDDDD | — |
| 카테고리 스코어 숫자 | `--color-text` | #222222 | — |

- 컴포넌트 fill과 Figma 부모 배경을 구분한 결과: Figma offline — 사용자 명세 기반
- 신규 token: 없음. 기존 semantic/layout 토큰으로 충분.

## 7. 원본 아이콘·asset

| asset | 크기·색 | 확인 여부 |
|---|---|---|
| ★ (별 문자) | 14px,currentColor | 확인 |
| 원형 아바타 (이니셜) | 40×40px, --color-shade-02 bg / --color-on-primary text | 확인 |
| 진행 바 (horizontal bar) | height 4px, border-radius var(--radius-full) | 확인 |

## 8. 공개 API와 실제 기능

### 단일 플랫 인터페이스 (union type 금지)

```ts
export interface ReviewsProps {
  variant?: "summary" | "card";
  overallRating?: number;
  totalReviews?: number;
  reviewerName?: string;
  reviewDate?: string;
  comment?: string;
}
```

| prop | 근거 | 기본값·허용값 | 실제 동작 / 결과 |
|---|---|---|---|
| `variant` | 사용자 명세 | `"summary"` \| `"card"`, 기본 `"card"` | 렌더링 모드 전환 |
| `overallRating` | 사용자 명세 | number, 기본 `0` | summary 헤더 별점 표시 (e.g., "★ 4.90") |
| `totalReviews` | 사용자 명세 | number, 기본 `0` | summary 헤더 리뷰 수 (e.g., "· 128 reviews") |
| `reviewerName` | 사용자 명세 | string, 기본 `""` | card: 이름 표시 + 이니셜 추출 (first char uppercase) |
| `reviewDate` | 사용자 명세 | string, 기본 `""` | card: 날짜 표시 (e.g., "March 2026") |
| `comment` | 사용자 명세 | string, 기본 `""` | card: 리뷰 댓글 표시 |

- `summary` mode: `overallRating` + `totalReviews` 사용. 6개 카테고리 바는 내부 데모 데이터 (고정).
- `card` mode: `reviewerName` + `reviewDate` + `comment` 사용.
- 카테고리 데이터 (summary): 내부 상수 — Cleanliness 4.8, Accuracy 4.9, Check-in 4.7, Communication 5.0, Location 4.9, Value 4.6.

### CSS 클래스 구조

- Root: `ds-reviews`, `ds-reviews--summary`, `ds-reviews--card`
- Summary: `ds-reviews__header`, `ds-reviews__rating`, `ds-reviews__categories`, `ds-reviews__category-row`, `ds-reviews__category-label`, `ds-reviews__category-bar`, `ds-reviews__category-bar-fill`, `ds-reviews__category-score`
- Card: `ds-reviews__avatar`, `ds-reviews__avatar-initial`, `ds-reviews__meta`, `ds-reviews__name`, `ds-reviews__date`, `ds-reviews__stars`, `ds-reviews__comment`
- Root `data-testid="ds-reviews"`

### Layout tokens

| 요소 | CSS 값 |
|---|---|
| summary header margin-bottom | `calc(var(--spacing) * 5)` (20px) |
| category row gap | `calc(var(--spacing) * 3)` (12px) |
| category bar height | `calc(var(--spacing) * 1)` (4px) |
| category bar border-radius | `var(--radius-full)` |
| card gap | `calc(var(--spacing) * 3)` (12px) |
| avatar size | `calc(var(--spacing) * 10)` (40px) |
| avatar border-radius | `var(--radius-full)` |
| card padding | `calc(var(--spacing) * 5)` (20px) |
| card border | `var(--border-width-thin) solid var(--color-border)` |
| card border-radius | `var(--radius-lg)` (12px) |
| font-size: header | `var(--text-title)` (20px) |
| font-size: body | `var(--text-body-1)` (16px) |
| font-size: secondary | `var(--text-body-2)` (14px) |
| font-weight: bold | `var(--font-weight-bold)` (700) |
| font-weight: medium | `var(--font-weight-medium)` (500) |

## 9. Q&A와 사용자 결정

| 질문 ID | 미확정 항목과 근거 | 선택지 / 각 선택의 영향 | 사용자 답 | 해결 상태 |
|---|---|---|---|---|
| Q-01 | 별 fill 색상 — Figma offline이라 원본 확인 불가. 기존 ListingDetailPage 인라인 리뷰는 #222 사용. | A) `--color-text` (#222222) — 기존 인라인 패턴과 일관 / B) `--color-primary` (#FF385C) — 브랜드 악센트 강조 / C) `--color-neutral-06` (#B0B0B0) — 부드러운 중립 | A) --color-text (#222222) (chosen in chat) | resolved |
| Q-02 | 아바타 이니셜 색상 scheme | A) `--color-shade-02` bg + `--color-on-primary` text (진한 원 + 흰 글자) / B) `--color-neutral-02` bg + `--color-text` text (밝은 원 + 진한 글자) | A) Dark circle + white text (chosen in chat) | resolved |
| Q-03 | summary 카테고리 진행 바 너비 — 바의 max-width | A) 100% (col full width, label과 score가 양쪽 끝) / B) 고정 120px (label — bar — score 나란히) | A) Label — bar fills width — score (chosen in chat) | resolved |

## 10. 검증 계획

| 확인 대상 | 원본의 기대 결과 | 검사 방법 | 완료 증거 |
|---|---|---|---|
| 타입체크 | 0 errors | `pnpm typecheck` | exit code 0 |
| DS guard | G1-G16 pass | `pnpm ds:guard` | exit code 0 |
| ai:check | pass | `pnpm ai:check Reviews` | exit code 0 |
| ai:verify | pass | `pnpm ai:verify Reviews` | exit code 0 |
| summary story | 헤더 + 6개 카테고리 바 렌더링 | Storybook Matrix story | DOM 확인 |
| card story | 아바타 + 이름 + 날짜 + 별 + 댓글 렌더링 | Storybook play story | DOM 확인 |
| token compliance | primitive 직접 참조 없음 | CSS inspection | G1 pass |

필수 명령: `pnpm ai:check Reviews`, `pnpm ai:verify Reviews`, `pnpm typecheck`, `pnpm ds:guard`.

## 11. 사용자 검토

- 계획 내용에 대한 사용자 수정·결정: Q-01 → --color-text (#222), Q-02 → dark circle + white text, Q-03 → label—bar fills width—score
- 승인한 revision: —
- 구현 전에 남은 조건: 없음
