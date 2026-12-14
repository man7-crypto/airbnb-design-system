import { forwardRef } from "react";
import type { ButtonHTMLAttributes } from "react";
import "./Chips.css";

export interface ChipsProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  selected?: boolean;
  disabled?: boolean;
  onClick?: () => void;
}

export const Chips = forwardRef<HTMLButtonElement, ChipsProps>(function Chips(
  { label, selected = false, disabled = false, onClick, className, ...rest },
  ref,
) {
  const classes = [
    "ds-chips",
    selected && "ds-chips--selected",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      ref={ref}
      type="button"
      className={classes}
      data-testid="ds-chips"
      disabled={disabled}
      aria-pressed={selected}
      onClick={onClick}
      {...rest}
    >
      {label}
    </button>
  );
});
