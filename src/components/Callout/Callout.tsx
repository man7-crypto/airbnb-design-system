import { forwardRef } from "react";
import "./Callout.css";

export type CalloutVariant = "highlight" | "info" | "warning";

export interface CalloutProps {
  variant?: CalloutVariant;
  title: string;
  description: string;
}

const badges: Record<CalloutVariant, React.ReactNode> = {
  highlight: (
    <svg viewBox="0 0 20 20" width="20" height="20" fill="none" aria-hidden focusable="false">
      <path d="M10 2l2.5 5.5L18 10l-5.5 2.5L10 18l-2.5-5.5L2 10l5.5-2.5z" fill="currentColor" />
    </svg>
  ),
  info: (
    <svg viewBox="0 0 20 20" width="20" height="20" fill="none" aria-hidden focusable="false">
      <circle cx="10" cy="10" r="7.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M10 9v4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="10" cy="6.5" r="0.75" fill="currentColor" />
    </svg>
  ),
  warning: (
    <svg viewBox="0 0 20 20" width="20" height="20" fill="none" aria-hidden focusable="false">
      <path d="M10 3L2 17h16z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M10 9v3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="10" cy="14.75" r="0.75" fill="currentColor" />
    </svg>
  ),
};

export const Callout = forwardRef<HTMLDivElement, CalloutProps>(function Callout(
  { variant = "highlight", title, description },
  ref,
) {
  return (
    <div
      ref={ref}
      className={`ds-callout ds-callout--${variant}`}
      data-testid="ds-callout"
      role="note"
    >
      <span className="ds-callout__badge" aria-hidden="true">
        {badges[variant]}
      </span>
      <div className="ds-callout__content">
        <p className="ds-callout__title">{title}</p>
        <p className="ds-callout__description">{description}</p>
      </div>
    </div>
  );
});
