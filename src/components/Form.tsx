// Form controls: inputs with Fibery's ring-style borders, labels, field wrapper, checkbox and switch (Radix), and a
// list of radio rows with descriptions (plain buttons with role=radio, as SegmentedControl).
import {
  forwardRef,
  type ComponentPropsWithoutRef,
  type ElementRef,
  type InputHTMLAttributes,
  type KeyboardEvent,
  type LabelHTMLAttributes,
  type ReactNode,
  type TextareaHTMLAttributes,
} from "react";
import * as CheckboxPrimitive from "@radix-ui/react-checkbox";
import * as SwitchPrimitive from "@radix-ui/react-switch";
import {Check, Minus, Search} from "lucide-react";
import {cx} from "../cx";
import {useKitTexts} from "./KitLang";

export type InputProps = Omit<InputHTMLAttributes<HTMLInputElement>, "size"> & {
  size?: "sm" | "md";
  /** Lucide icon inside the input on the left. */
  icon?: ReactNode;
  /** Red ring; also sets `aria-invalid`. */
  invalid?: boolean;
};

/** Text input, 28 / 32px. */
export const Input = forwardRef<HTMLInputElement, InputProps>(({size = "md", icon, invalid, className, ...props}, ref) => {
  const input = (
    <input
      ref={ref}
      data-size={size}
      aria-invalid={invalid || undefined}
      className={cx("fui-input", !icon && className)}
      {...props}
    />
  );
  return icon ? (
    <span data-size={size} className={cx("fui-input-wrap", className)}>
      {icon}
      {input}
    </span>
  ) : (
    input
  );
});
Input.displayName = "Input";

/** Input with a search icon and `type="search"`. */
export const SearchInput = forwardRef<HTMLInputElement, Omit<InputProps, "icon" | "type">>((props, ref) => (
  <Input ref={ref} type="search" icon={<Search />} {...props} />
));
SearchInput.displayName = "SearchInput";

export type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {invalid?: boolean};

/** Multi-line input, vertically resizable. */
export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(({invalid, className, ...props}, ref) => (
  <textarea ref={ref} aria-invalid={invalid || undefined} className={cx("fui-input fui-textarea", className)} {...props} />
));
Textarea.displayName = "Textarea";

/** Form label, 12px / 500. */
export const Label = forwardRef<HTMLLabelElement, LabelHTMLAttributes<HTMLLabelElement>>(({className, ...props}, ref) => (
  <label ref={ref} className={cx("fui-label", className)} {...props} />
));
Label.displayName = "Label";

export type FieldProps = {
  label?: ReactNode;
  /** `id` of the control, so clicking the label focuses it. */
  htmlFor?: string;
  hint?: ReactNode;
  /** Error text; replaces the hint and the warning. Mark the control `invalid` yourself. */
  error?: ReactNode;
  /** Non-blocking problem, in the warning color; replaces the hint, gives way to `error`. */
  warning?: ReactNode;
  /** Accent bar in the left gutter along the whole field: the value differs from the saved one (edit forms with
   *  explicit Save). Outside the field's box, so marking a field moves nothing. */
  changed?: boolean;
  /** Marks the label with a red asterisk: the field must be filled. */
  required?: boolean;
  /**
   * `"stack"` (default): the label above the control. `"side"`: the label in a 112px column left of the control and
   * its note, while the field is at least 400px wide (a form in a 520px dialog); narrower, it goes back on top.
   */
  layout?: "stack" | "side";
  children: ReactNode;
  className?: string;
};

/** Label + control + hint/warning/error, stacked or with the label on the left. */
export function Field({label, htmlFor, hint, error, warning, changed, required, layout = "stack", children, className}: FieldProps) {
  const t = useKitTexts();
  const note = error ? (
    <p className="fui-field__error">{error}</p>
  ) : warning ? (
    <p className="fui-field__warning">{warning}</p>
  ) : (
    hint && <p className="fui-field__hint">{hint}</p>
  );
  const labelEl = label && (
    <Label htmlFor={htmlFor}>
      {label}
      {required && (
        <span className="fui-label__required" aria-label={t.requiredField}>
          *
        </span>
      )}
      {changed && <span className="fui-visually-hidden">{t.changedField}</span>}
    </Label>
  );
  if (layout === "side") {
    // The outer box is the size container: a container query can't style the element it measures.
    return (
      <div className={cx("fui-field-side", className)} data-changed={changed ? "" : undefined}>
        <div className="fui-field-side__grid">
          {labelEl || <span />}
          <div className="fui-field">
            {children}
            {note}
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className={cx("fui-field", className)} data-changed={changed ? "" : undefined}>
      {labelEl}
      {children}
      {note}
    </div>
  );
}

type ChoiceLabel = {
  /** Text to the right of the control; wraps both in a clickable `<label>`. */
  label?: ReactNode;
};

const withLabel = (control: ReactNode, label: ReactNode, className?: string) =>
  label ? (
    <label className={cx("fui-choice", className)}>
      {control}
      <span>{label}</span>
    </label>
  ) : (
    control
  );

export type CheckboxProps = ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root> & ChoiceLabel;

/** 16px checkbox; supports `checked="indeterminate"`. */
export const Checkbox = forwardRef<ElementRef<typeof CheckboxPrimitive.Root>, CheckboxProps>(
  ({label, className, ...props}, ref) =>
    withLabel(
      <CheckboxPrimitive.Root ref={ref} className={cx("fui-checkbox", !label && className)} {...props}>
        <CheckboxPrimitive.Indicator className="fui-checkbox__indicator">
          {props.checked === "indeterminate" ? <Minus /> : <Check />}
        </CheckboxPrimitive.Indicator>
      </CheckboxPrimitive.Root>,
      label,
      className,
    ),
);
Checkbox.displayName = "Checkbox";

export type SwitchProps = ComponentPropsWithoutRef<typeof SwitchPrimitive.Root> & ChoiceLabel;

/** 34×20px toggle, as in Fibery settings popups. */
export const Switch = forwardRef<ElementRef<typeof SwitchPrimitive.Root>, SwitchProps>(({label, className, ...props}, ref) =>
  withLabel(
    <SwitchPrimitive.Root ref={ref} className={cx("fui-switch", !label && className)} {...props}>
      <SwitchPrimitive.Thumb className="fui-switch__thumb" />
    </SwitchPrimitive.Root>,
    label,
    className,
  ),
);
Switch.displayName = "Switch";

export type RadioOption<T extends string> = {
  value: T;
  label: ReactNode;
  /** One muted line under the label, cut with an ellipsis: what picking the option leads to. */
  description?: ReactNode;
  disabled?: boolean;
};

export type RadioListProps<T extends string> = {
  options: RadioOption<T>[];
  value: T;
  onValueChange: (value: T) => void;
  /** Describes the choice for screen readers, e.g. "Next step". */
  "aria-label"?: string;
  className?: string;
};

/**
 * Single choice as a column of rows — a radio circle, a title and an optional one-line description — for a decision
 * whose options need a word on what they lead to (SegmentedControl is for short values). Rows have one fixed height
 * (two lines when any option has a description), so nothing shifts; arrow keys move the selection, like native radios.
 */
export function RadioList<T extends string>({options, value, onValueChange, className, ...props}: RadioListProps<T>) {
  const enabled = options.filter((o) => !o.disabled);
  // The tab stop: the selected row, or the first one that can be picked.
  const tabStop = enabled.some((o) => o.value === value) ? value : enabled[0]?.value;
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
    if (!step || enabled.length === 0) return;
    e.preventDefault();
    const at = enabled.findIndex((o) => o.value === value);
    const next = enabled[at < 0 ? (step > 0 ? 0 : enabled.length - 1) : (at + step + enabled.length) % enabled.length];
    onValueChange(next.value);
    e.currentTarget.querySelector<HTMLElement>(`[data-value="${CSS.escape(next.value)}"]`)?.focus();
  };
  return (
    <div
      role="radiogroup"
      aria-label={props["aria-label"]}
      data-described={options.some((o) => o.description != null && o.description !== "") ? "" : undefined}
      className={cx("fui-radio-list", className)}
      onKeyDown={onKeyDown}
    >
      {options.map((option) => {
        const checked = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={checked}
            tabIndex={option.value === tabStop ? 0 : -1}
            disabled={option.disabled}
            data-value={option.value}
            data-state={checked ? "checked" : "unchecked"}
            className="fui-radio-list__row"
            onClick={() => onValueChange(option.value)}
          >
            <span className="fui-radio" aria-hidden />
            <span className="fui-radio-list__text">
              <span className="fui-radio-list__label">{option.label}</span>
              {option.description != null && option.description !== "" && (
                <span className="fui-radio-list__description">{option.description}</span>
              )}
            </span>
          </button>
        );
      })}
    </div>
  );
}
