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
    {
      label,
      placeholder,
      value,
      helperText,
      errorMessage,
      disabled,
      type = "text",
      onChange,
      className,
      id: idProp,
    },
    ref,
  ) {
    const autoId = useId();
    const id = idProp ?? autoId;
    const helpId = `${id}-help`;
    const hasError = Boolean(errorMessage);
    const describedBy = hasError || helperText ? helpId : undefined;

    const rootClasses = ["ds-textinput", hasError && "ds-textinput--error", className]
      .filter(Boolean)
      .join(" ");

    return (
      <div className={rootClasses} data-testid="ds-textinput">
        {label ? (
          <label className="ds-textinput__label" htmlFor={id}>
            {label}
          </label>
        ) : null}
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
          <span id={helpId} className="ds-textinput__error">
            {errorMessage}
          </span>
        ) : helperText ? (
          <span id={helpId} className="ds-textinput__help">
            {helperText}
          </span>
        ) : null}
      </div>
    );
  },
);
