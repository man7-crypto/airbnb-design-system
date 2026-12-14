---
kind: tokens
revision: 2
status: approved
source_url: https://www.figma.com/design/offline-import/?node-id=0-1
palette_hash: a5f15e785c5c53b84d90ce04eefbe268f6ea7b97b2bb56a23cc94449ecd4feb0
content_hash: 7f69975fe2a6e44307500417ae9535ce062feb31190ceade4ecf7add9fe0b2bf
open_questions: 0
---
# Student color role proposal

A color plan carries no `source_kind` / `source_ref` (those belong to component plans) and the header keeps only this template's keys.

Typography stays at its defaults in this plan. Changing the Airbnb text scale needs its own `docs/templates/typography-plan.md` plan, and its questions are not counted in this plan's open questions. The 3-level soft card elevation and the text styles are layout/typography tokens that arrive with a Figma import (`effects` / `typography`), not rows of this table. The kit still carries its default `--shadow-sm` / `--shadow-md` / `--shadow-lg` (`0 1px 2px rgba(0,0,0,.06)` / `0 4px 12px rgba(0,0,0,.08)` / `0 12px 32px rgba(0,0,0,.12)`); replacing them with the exact Airbnb shadow values needs a design import or a typography/layout plan.

Student Figma file/node and read time:
- Source of the palette: the student imported the 20 Airbnb colors offline into `.ds/figma-variables.json` on 2026-12-14. No Figma node was read through the MCP in this workspace, and the import carries no `file_key` and no node list.
- Because of that, `source_url` uses `offline-import` as a marker file key with node `0-1`, and the node column says `0:1`. Both are markers for "offline import", not a real Figma node. The apply command rejects a plain word like `offline-import` here: it requires a figma.com design/file URL with a `node-id`, and a `\d+:\d+` node number in the table.
- Confirmed by `pnpm ds:tokens` on 2026-12-14: `Figma: 학생 Figma / source d024362124f709c2`, 20 color primitives, 0 semantic declarations, all 16 standard roles missing (`BLOCKED_INPUT: Your palette needs review`). Primitive names and raw values in the table below are copied from the regenerated `src/tokens/tokens.css`.

Basis for the role choices and the questions the student must decide:
- Figma declares no semantic collection for this palette, so all 16 standard roles are AI proposals that needed one student decision. That decision was given in chat on 2026-12-14 and is recorded under Student review.
- Weakest mapping, flagged to the student before the decision: `warning`. The palette has no amber/orange, so `warning` borrows Accent 02 #D03660, which is also `primary-active`. Alternatives if the student changes it later: share Error 02 #C13515 with `danger`, or add a real warning color in Figma and re-import (a change after approval means revision 2 and a new approval).
- Second judgment call, flagged to the student: `bg` / `surface` / `surface-raised` all use Shade 01 #FFFFFF (Airbnb's canvas, cards and floating layers are all white; separation comes from the #DDDDDD border and the elevation shadows). If the student prefers a gray canvas, `bg` becomes Neutral 01 #F7F7F7.
- Colors that get no role stay usable primitives and are not rows of this table: neutral-01 #F7F7F7, neutral-02 #EBEBEB, neutral-04 #D3D3D3, neutral-08 #5E5E5E, accent-01 #F6D7DF, error-01 #FEF8F6, shade-02-5 rgba(34, 34, 34, 0.05), shade-02-30 rgba(34, 34, 34, 0.30). Gradient 01/02/03 are not in the offline import at all: gradients become `--gradient-*` layout tokens from a part's design read, never color roles, so their stops #D73B5E / #BD1E59 / #9E194D do not exist as primitives yet.

<!-- token-mappings:start -->
| Role | Student primitive | Imported Figma node number (e.g. 0:1) | Raw value | Reason |
|---|---|---|---|---|
| bg | shade-01 | 0:1 | #FFFFFF | Airbnb screens use a pure-white canvas; shade-01 is the palette's only white. neutral-01 #F7F7F7 stays a primitive for section fills. |
| surface | shade-01 | 0:1 | #FFFFFF | Cards, tiles and inputs sit on the same white canvas and are separated by the #DDDDDD border, not by another fill. Same primitive as bg: the import declares no separate surface tint. |
| surface-raised | shade-01 | 0:1 | #FFFFFF | Modals, popovers, tooltips and menus are white as well; they are separated by the 3-level elevation shadows. Same primitive as bg: the import declares no raised-surface tint. |
| border | neutral-03 | 0:1 | #DDDDDD | Airbnb's hairline border and divider color; the lightest neutral dark enough to read on white. |
| border-strong | neutral-06 | 0:1 | #B0B0B0 | One clearly stronger step than #DDDDDD for hover/focus borders and input outlines; kept distinct from text-disabled. |
| text | shade-02 | 0:1 | #222222 | Airbnb's body-text color and the palette's darkest solid. |
| text-secondary | neutral-07 | 0:1 | #717171 | Airbnb's secondary/helper text gray. |
| text-disabled | neutral-05 | 0:1 | #C2C2C2 | Disabled text (contrast-exempt); the palette's mid-light gray, clearly weaker than #717171. |
| primary | primary-02 | 0:1 | #FF385C | The import's "Primary 02" is the brand action color (Airbnb Rausch) used for the main CTA. |
| primary-hover | primary-01 | 0:1 | #E6475F | The palette's declared darker primary step; it is also the start color of Gradient 01, so hover follows the design's own ramp. |
| primary-active | accent-02 | 0:1 | #D03660 | Only remaining solid color darker than #E6475F, and the same direction as the Gradient 01→02 ramp (#D73B5E → #BD1E59), whose stops are not primitives in this import. |
| on-primary | shade-01 | 0:1 | #FFFFFF | White label on the brand color, as in the Airbnb buttons; 3.5:1 on #FF385C, so the contrast table shows a warning for small text and the color is not adjusted. |
| danger | error-02 | 0:1 | #C13515 | The import's "Error 02" is the error text/icon/border color; error-01 #FEF8F6 is its background tint and stays a primitive. |
| success | discount | 0:1 | #008A05 | The palette's only green, imported as "Discount" and used for positive/savings messages. |
| warning | accent-02 | 0:1 | #D03660 | AI proposal kept by the student: the palette has no amber/orange, and accent-02 is the only warm color left that stays distinguishable from error-02. Shares the primitive with primary-active for that reason. |
| info | link | 0:1 | #004CC4 | The palette's only blue, imported as "Link" and used for informational links. |
| surface-info | neutral-01 | 0:1 | #F7F7F7 | Soft neutral background for informational callout notices. |
| surface-warning | error-01 | 0:1 | #FEF8F6 | Soft error-tinted background for warning callout notices. |
<!-- token-mappings:end -->

<!-- token-contrast:start -->
Normal text needs 4.5:1; disabled text is exempt. Colors are never adjusted automatically.
| Text | Background | Contrast | Result |
|---|---|---|---|
| text | bg | 15.91:1 | pass |
| text | surface | 15.91:1 | pass |
| text | surface-raised | 15.91:1 | pass |
| text-secondary | bg | 4.88:1 | pass |
| text-secondary | surface | 4.88:1 | pass |
| text-secondary | surface-raised | 4.88:1 | pass |
| text-disabled | bg | 1.78:1 | disabled (exempt) |
| text-disabled | surface | 1.78:1 | disabled (exempt) |
| text-disabled | surface-raised | 1.78:1 | disabled (exempt) |
| on-primary | primary | 3.52:1 | warning |
| on-primary | primary-hover | 3.87:1 | warning |
| on-primary | primary-active | 4.80:1 | pass |
| danger | bg | 5.54:1 | pass |
| danger | surface | 5.54:1 | pass |
| warning | bg | 4.80:1 | pass |
| warning | surface | 4.80:1 | pass |
| success | bg | 4.53:1 | pass |
| success | surface | 4.53:1 | pass |
| info | bg | 7.42:1 | pass |
| info | surface | 7.42:1 | pass |
<!-- token-contrast:end -->

## Student review

- Student decisions and the reasons for them:
- Q: Use these 16 role mappings (role → student primitive) as proposed, including warning → accent-02 #D03660 and bg/surface/surface-raised → shade-01 #FFFFFF? → A: "Use these roles" — all 16 mappings kept as proposed (AI proposal, chosen in chat, 2026-12-14).
- Q: Which node goes into `source_url` and the node column? → A: the student imported the palette offline and asked for "offline-import" as the marker; the apply command only accepts a figma.com URL with a node-id and a `\d+:\d+` node, so the marker is written as the `offline-import` file key with node `0:1` (chosen in chat, 2026-12-14).
- `open_questions` is 0: both answers above are the student's real chat answers, recorded here. The AI did not answer for the student and did not delete a question.
- `pnpm ds:apply-token-plan docs/plans/tokens.md --prepare` fixes the contrast table and the palette/content hashes; it never approves.
- After the prepare step the AI summarizes role → color in the chat and asks "Approve revision 1" / "Change something". Only after the student chooses approval does the AI change the single `status:` line and run `pnpm ds:apply-token-plan docs/plans/tokens.md`, which writes `.ds/semantic.json` and regenerates `src/tokens/tokens.css`, `.ds/tokens.json`, `.ds/provenance.json` and `.ds/foundation.json` (the data behind Storybook → Foundation → Color / Overview).
- Any content change after approval needs a new revision and a new review; the AI never writes `approved` without the student choosing that revision.
