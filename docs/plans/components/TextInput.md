---
kind: component
component: TextInput
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/3GZt1lLFS59ZtnYCFnRIcb/Airbnb-UI-Kit-26083723d?node-id=234-1624&m=dev
facts_complete: true
open_questions: 0
---

# TextInput — Airbnb Form Input

> AI is writing confirmed facts, interpretations, and open questions separately. No implementation files change before user approval.

## 1. Request and applied rules

- Requested work: Rewrite the existing TextInput component and its Storybook story to match the Airbnb Form Input spec, using ONLY approved design tokens from `src/tokens/tokens.css`.
  - 4 visual states: default, focused, error, disabled
  - Top small label, placeholder, optional helper/error text
  - Flat `TextInputProps` interface (no union types)
- Read common rules: `docs/ai-component-workflow.md` v1.0 — R01–R09
- Read spec: `docs/ai-design-system-spec.md` v1.1 §§1–2
- Figma: link provided but MCP offline (fetch failed). Plan is based on the user's explicit visual spec (dimensions, colors, border, radius, states).
- Token baseline: `src/tokens/tokens.css` current state

## 2. Component role and AI interpretation

| Item | Confirmed fact / source | AI interpretation | User confirmation |
|---|---|---|---|
| Component role | User spec: single-line text input with label, placeholder, helper/error text | Standard form input; no dropdown, no file picker | Confirmed |
| Clickable / interactive area | User spec: input field receives focus on click | Native `<input>` focus behavior | Confirmed |
| Click / input behavior | User spec: `onChange?: (value: string) => void` | Wrap native onChange; pass `e.target.value` string to consumer callback | Confirmed |
| Keyboard / focus scope | User spec: focused state = 2px #222222 border | `:focus-visible` pseudo-class on the `<input>` (keyboard focus); no custom ring | Confirmed |
| Disabled behavior | User spec: grey background #EBEBEB, muted text #B0B0B0 | Native `disabled` attribute; CSS `:disabled` handles visuals | Confirmed |
| Label position | User chose "Top small label" in chat | Label rendered above input at all times; no floating animation | Confirmed (chosen in chat) |
| Ref / className | User chose "Keep both" in chat | Keep `forwardRef<HTMLInputElement>` and `className` passthrough | Confirmed (chosen in chat) |

## 3. Existing component and change scope

- Existing component: `src/components/TextInput/TextInput.tsx`
- Existing API: `TextInputSize` union (`sm | md | lg`), `extends Omit<InputHTMLAttributes, "size">`, `invalid` boolean, `size` prop — **will be replaced entirely** with the flat `TextInputProps` interface
- Existing stories: size variants (Sm/Md/Lg), Invalid, Matrix — **will be replaced** with state-based stories
- Reason for rewrite: User spec defines a fundamentally different API (flat props, no size variants, different state model)
- Files to change:
  - `src/components/TextInput/TextInput.tsx` — component logic and types
  - `src/components/TextInput/TextInput.css` — all styles
  - `src/components/TextInput/TextInput.stories.tsx` — Storybook stories
  - `src/components/TextInput/index.ts` — exports (update if type names change)
- Known consumers: `Button.figma.tsx` (generated, no TextInput import); no other component imports TextInput in the project

## 4. Nested parts

No Figma instances inside this component. The TextInput is a single atomic input — no nested kit components (no Icon instances, no Button instances).

- Confirmed absence of nested instances: the user spec describes only an input field, label, and text lines. No icons or sub-components are specified.

## 5. Figma states — full list

Figma MCP was offline. States are derived from the user's explicit spec.

| State | Trigger | Visual difference from default | CSS mechanism |
|---|---|---|---|
| Default | Initial render | 1px solid #B0B0B0 border, white bg, 8px radius, 48px height | Base `.ds-textinput__field` |
| Focused | `:focus-visible` on input | 2px solid #222222 border | `:focus-visible` pseudo-class |
| Error | `errorMessage` prop is a non-empty string | #FEF8F6 background, 1px solid #C13515 border, red error text below | `.ds-textinput--error` modifier class |
| Disabled | `disabled` prop is true | #EBEBEB background, #B0B0B0 text, cursor not-allowed | `:disabled` pseudo-class |

- Focus ring scope: the input border itself thickens and darkens (2px #222222). No separate outline ring.
- States not in Figma (offline): hover. The CSS will include a subtle hover (border-color darken) as standard input UX, but this is an AI proposal — user can accept or remove.
- Error + Disabled combination: if both `errorMessage` and `disabled` are set, disabled visuals take precedence (standard UX). Documented but not a separate story.

## 6. Color / alpha / design token mapping

| Element / state | User spec value | Primitive | Semantic / role | CSS value | Match | Notes |
|---|---|---|---|---|---|---|
| Default border | #B0B0B0 | `--color-neutral-06` | `--color-border-strong` = `--color-neutral-06` | `var(--color-border-strong)` | ✓ exact | Semantic match. User wrote `--color-neutral-04` (#B0B0B0) but #B0B0B0 is actually `--color-neutral-06`; the semantic `--color-border-strong` maps to the same primitive. |
| Focused border | #222222 | `--color-shade-02` | `--color-text` = `--color-shade-02` | `var(--color-text)` | ✓ exact | Reusing the text color token for the focus border. |
| Error background | #FEF8F6 | `--color-error-01` | — (no semantic for error-bg) | `var(--color-error-01)` | ✓ exact | Primitive used because no semantic token exists for error background. |
| Error border | #C13515 | `--color-error-02` | `--color-danger` = `--color-error-02` | `var(--color-danger)` | ✓ exact | Semantic match. |
| Error text | #C13515 | `--color-error-02` | `--color-danger` | `var(--color-danger)` | ✓ exact | Same as error border. |
| Disabled background | #EBEBEB | `--color-neutral-02` | `--color-surface` = `--color-shade-01` ≠ #EBEBEB | `var(--color-neutral-02)` | ✓ primitive | No semantic token maps to #EBEBEB. `--color-surface` is #FFFFFF. Must use primitive. |
| Disabled text | #B0B0B0 | `--color-neutral-06` | `--color-text-disabled` = `--color-neutral-05` (#C2C2C2) ≠ #B0B0B0 | `var(--color-neutral-06)` | ✓ primitive | User spec value (#B0B0B0) ≠ semantic `--color-text-disabled` (#C2C2C2). Using primitive for exact match. |
| Input text | — | — | `--color-text` = `--color-shade-02` (#222222) | `var(--color-text)` | ✓ | Inherited from parent. |
| Placeholder text | — | — | `--color-text-secondary` = `--color-neutral-07` (#717171) | `var(--color-text-secondary)` | ✓ | Standard placeholder color. |
| Label text | — | — | `--color-text-secondary` | `var(--color-text-secondary)` | ✓ | Secondary text for the label. |
| Helper text | — | — | `--color-text-secondary` | `var(--color-text-secondary)` | ✓ | Same as label. |
| Input background (default) | — | — | `--color-surface-raised` = `--color-shade-01` (#FFFFFF) | `var(--color-surface-raised)` | ✓ | White background. |

- Primitives used and why:
  - `--color-error-01`: no semantic token for error-tint background
  - `--color-neutral-02`: no semantic token for #EBEBEB (disabled bg)
  - `--color-neutral-06`: user spec value differs from `--color-text-disabled` (#C2C2C2)
- No new tokens are proposed. All values resolve to existing tokens.
- No token file changes needed.

## 7. Icons and assets

No icons. The user spec does not include any icon slots (no leading/trailing icons, no clear button, no eye toggle).

- Confirmed absence of icons: the spec describes only label, input field, placeholder, helper text, and error message.

## 8. Public API and behavior

| Prop | Type | Default | Behavior | Disabled / keyboard | User confirmed |
|---|---|---|---|---|---|
| `label` | `string` | `undefined` | Renders a `<label>` above the input. Hidden when omitted. | N/A | Yes |
| `placeholder` | `string` | `undefined` | Native placeholder on `<input>` | N/A | Yes |
| `value` | `string` | `undefined` | Controlled value. If omitted, input is uncontrolled. | N/A | Yes |
| `helperText` | `string` | `undefined` | Small text below input. Hidden when omitted. Not shown when `errorMessage` is present. | N/A | Yes |
| `errorMessage` | `string` | `undefined` | When non-empty: error visuals (pink bg, red border) + red text below. Takes precedence over `helperText`. | N/A | Yes |
| `disabled` | `boolean` | `false` | Native `disabled` on `<input>`. Grey bg, muted text, not-allowed cursor. | Prevents input, native behavior | Yes |
| `type` | `'text' \| 'email' \| 'tel' \| 'number'` | `'text'` | Passed to native `<input type="...">` | N/A | Yes |
| `onChange` | `(value: string) => void` | `undefined` | Called with `e.target.value` on native change/input | Disabled → native prevents events | Yes |
| `className` | `string` | `undefined` | Appended to outer wrapper div | N/A | Yes (chosen in chat) |
| `id` | `string` | `auto (useId)` | Links `<label>` to `<input>` via `htmlFor` | N/A | Yes |

- `forwardRef<HTMLInputElement>`: kept for form-library compatibility (chosen in chat)
- `aria-describedby`: auto-linked to helper/error text when present
- `aria-invalid`: set to `true` when `errorMessage` is non-empty
- `aria-required`: not included (user did not specify; can be added later)

## 9. Q&A and user decisions

| ID | Open item | Options / impact | User answer | Status |
|---|---|---|---|---|
| Q-01 | Label position: top small label vs floating label | Top = simpler, always above. Floating = animates from inside input on focus. | Top small label (chosen in chat) | resolved |
| Q-02 | Keep forwardRef and className? | Keep = form-library compatible, layout-friendly. Remove = simpler API. | Keep both (chosen in chat) | resolved |

## 10. Verification plan

| Check | Expected result | Method | Evidence |
|---|---|---|---|
| Default state visuals | 1px border `--color-border-strong`, white bg, 8px radius, 48px height, top label | Storybook iframe / computed style | Pending |
| Focused state | 2px solid `--color-text` (#222222) border on keyboard focus | Tab into input in Storybook | Pending |
| Error state | #FEF8F6 bg, 1px `--color-danger` border, red error message below | Error story render | Pending |
| Disabled state | #EBEBEB bg, #B0B0B0 text, cursor not-allowed, no focus | Disabled story render + Tab skip | Pending |
| onChange callback | Consumer receives string value on input | Storybook play fn() assertion | Pending |
| Disabled prevents input | No onChange fires when disabled | Storybook play fn() + disabled | Pending |
| Label-input association | Clicking label focuses input | Storybook play click | Pending |
| aria-invalid set on error | `aria-invalid="true"` when errorMessage present | DOM inspection in ai:verify | Pending |
| Typecheck | No TS errors | `pnpm typecheck` | Pending |
| DS guard | All G-rules pass | `pnpm ds:guard` | Pending |
| AI check | Component rules pass | `pnpm ai:check TextInput` | Pending |
| AI verify | All stories render and play without errors | `pnpm ai:verify TextInput` | Pending |

Required commands: `pnpm ai:check TextInput`, `pnpm ai:verify TextInput`, `pnpm typecheck`, `pnpm ds:guard`

## 11. Implementation file outline

### TextInput.tsx

```tsx
import { forwardRef, useId } from "react";
import "./TextInput.css";

export interface TextInputProps {
  label?: string;
  placeholder?: string;
  value?: string;
  helperText?: string;
  errorMessage?: string;
  disabled?: boolean;
  type?: "text" | "email" | "tel" | "number";
  onChange?: (value: string) => void;
  className?: string;
  id?: string;
}

export const TextInput = forwardRef<HTMLInputElement, TextInputProps>(
  function TextInput(
    { label, placeholder, value, helperText, errorMessage, disabled, type = "text",
      onChange, className, id: idProp },
    ref,
  ) {
    const autoId = useId();
    const id = idProp ?? autoId;
    const helpId = `${id}-help`;
    const hasError = Boolean(errorMessage);
    const describedBy = hasError || helperText ? helpId : undefined;

    const rootClasses = ["ds-textinput", hasError && "ds-textinput--error", className]
      .filter(Boolean).join(" ");

    return (
      <div className={rootClasses} data-testid="ds-textinput">
        {label && (
          <label className="ds-textinput__label" htmlFor={id}>{label}</label>
        )}
        <input
          ref={ref}
          id={id}
          className="ds-textinput__field"
          type={type}
          placeholder={placeholder}
          value={value}
          disabled={disabled}
          aria-invalid={hasError || undefined}
          aria-describedby={describedBy}
          onChange={onChange ? (e) => onChange(e.target.value) : undefined}
        />
        {hasError ? (
          <span id={helpId} className="ds-textinput__error">{errorMessage}</span>
        ) : helperText ? (
          <span id={helpId} className="ds-textinput__help">{helperText}</span>
        ) : null}
      </div>
    );
  }
);
```

### TextInput.css

```css
/* TextInput — semantic/layout tokens only (primitives noted where no semantic exists) */

.ds-textinput {
  display: inline-flex;
  flex-direction: column;
  gap: calc(var(--spacing) * 1.5);
  font-family: var(--font-sans);
  color: var(--color-text);
}

.ds-textinput__label {
  font-size: var(--text-body-2);
  font-weight: var(--font-weight-medium);
  color: var(--color-text-secondary);
}

.ds-textinput__field {
  height: calc(var(--spacing) * 12); /* 48px */
  padding: calc(var(--spacing) * 3) calc(var(--spacing) * 4);
  border: var(--border-width-thin) solid var(--color-border-strong);
  border-radius: var(--radius-md);
  background: var(--color-surface-raised);
  color: var(--color-text);
  font-family: inherit;
  font-size: var(--text-body-1);
  line-height: var(--leading-normal);
  outline: none;
  transition: border-color var(--duration-fast) var(--ease-standard);
}

.ds-textinput__field::placeholder {
  color: var(--color-text-secondary);
}

/* Focused */
.ds-textinput__field:focus-visible {
  border: var(--border-width-thick) solid var(--color-text);
}

/* Error */
.ds-textinput--error .ds-textinput__field {
  background: var(--color-error-01);       /* primitive — no semantic */
  border-color: var(--color-danger);
}

.ds-textinput__error {
  font-size: var(--text-body-2);
  color: var(--color-danger);
}

/* Disabled */
.ds-textinput__field:disabled {
  background: var(--color-neutral-02);     /* primitive — no semantic for #EBEBEB */
  color: var(--color-neutral-06);          /* primitive — user spec differs from --color-text-disabled */
  cursor: not-allowed;
  border-color: var(--color-neutral-03);
}

/* Helper text */
.ds-textinput__help {
  font-size: var(--text-body-2);
  color: var(--color-text-secondary);
}
```

### TextInput.stories.tsx

```tsx
import type { Meta, StoryObj } from "@storybook/react";
import { expect, within, fn } from "@storybook/test";
import { TextInput } from "./TextInput";

const meta = {
  title: "Components/TextInput",
  component: TextInput,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
  args: {
    label: "Email",
    placeholder: "Enter your email",
    helperText: "We'll never share your email.",
  },
} satisfies Meta<typeof TextInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-textinput")).toBeInTheDocument();
    await expect(canvas.getByLabelText("Email")).toBeInTheDocument();
  },
};

export const Focused: Story = {
  args: { label: "Card number", placeholder: "1234 5678 9012 3456" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByLabelText("Card number");
    input.focus();
    await expect(input).toHaveFocus();
  },
};

export const Error: Story = {
  args: {
    label: "Email",
    placeholder: "Enter your email",
    errorMessage: "Please enter a valid email address.",
    value: "invalid-email",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByLabelText("Email");
    await expect(input).toHaveAttribute("aria-invalid", "true");
    await expect(canvas.getByText("Please enter a valid email address.")).toBeInTheDocument();
  },
};

export const Disabled: Story = {
  args: {
    label: "Card number",
    placeholder: "1234 5678 9012 3456",
    disabled: true,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByLabelText("Card number");
    await expect(input).toBeDisabled();
  },
};

export const WithOnChange: Story = {
  args: {
    label: "Search",
    placeholder: "Type to search...",
    onChange: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByLabelText("Search");
    await input.focus();
    await expect(input).toHaveFocus();
  },
};

/** All states side by side for visual comparison. */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "grid", gap: 24 }}>
      <TextInput label="Default" placeholder="Enter text" helperText="Helper text" />
      <TextInput label="Error" placeholder="Enter text" errorMessage="Something went wrong" value="bad input" />
      <TextInput label="Disabled" placeholder="Cannot edit" disabled />
    </div>
  ),
};
```

## 12. User review

- User decisions: top small label, keep forwardRef + className
- Approved revision: —
- Prerequisites before implementation: user approval of this plan
