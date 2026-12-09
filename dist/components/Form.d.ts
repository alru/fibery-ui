import { type ComponentPropsWithoutRef, type InputHTMLAttributes, type LabelHTMLAttributes, type ReactNode, type TextareaHTMLAttributes } from "react";
import * as CheckboxPrimitive from "@radix-ui/react-checkbox";
import * as SwitchPrimitive from "@radix-ui/react-switch";
export type InputProps = Omit<InputHTMLAttributes<HTMLInputElement>, "size"> & {
    size?: "sm" | "md";
    /** Lucide icon inside the input on the left. */
    icon?: ReactNode;
    /** Red ring; also sets `aria-invalid`. */
    invalid?: boolean;
};
/** Text input, 28 / 32px. */
export declare const Input: import("react").ForwardRefExoticComponent<Omit<InputHTMLAttributes<HTMLInputElement>, "size"> & {
    size?: "sm" | "md";
    /** Lucide icon inside the input on the left. */
    icon?: ReactNode;
    /** Red ring; also sets `aria-invalid`. */
    invalid?: boolean;
} & import("react").RefAttributes<HTMLInputElement>>;
/** Input with a search icon and `type="search"`. */
export declare const SearchInput: import("react").ForwardRefExoticComponent<Omit<InputProps, "icon" | "type"> & import("react").RefAttributes<HTMLInputElement>>;
export type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
    invalid?: boolean;
};
/** Multi-line input, vertically resizable. */
export declare const Textarea: import("react").ForwardRefExoticComponent<TextareaHTMLAttributes<HTMLTextAreaElement> & {
    invalid?: boolean;
} & import("react").RefAttributes<HTMLTextAreaElement>>;
/** Form label, 12px / 500. */
export declare const Label: import("react").ForwardRefExoticComponent<LabelHTMLAttributes<HTMLLabelElement> & import("react").RefAttributes<HTMLLabelElement>>;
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
export declare function Field({ label, htmlFor, hint, error, warning, changed, required, layout, children, className }: FieldProps): import("react").JSX.Element;
type ChoiceLabel = {
    /** Text to the right of the control; wraps both in a clickable `<label>`. */
    label?: ReactNode;
};
export type CheckboxProps = ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root> & ChoiceLabel;
/** 16px checkbox; supports `checked="indeterminate"`. */
export declare const Checkbox: import("react").ForwardRefExoticComponent<Omit<CheckboxPrimitive.CheckboxProps & import("react").RefAttributes<HTMLButtonElement>, "ref"> & ChoiceLabel & import("react").RefAttributes<HTMLButtonElement>>;
export type SwitchProps = ComponentPropsWithoutRef<typeof SwitchPrimitive.Root> & ChoiceLabel;
/** 34×20px toggle, as in Fibery settings popups. */
export declare const Switch: import("react").ForwardRefExoticComponent<Omit<SwitchPrimitive.SwitchProps & import("react").RefAttributes<HTMLButtonElement>, "ref"> & ChoiceLabel & import("react").RefAttributes<HTMLButtonElement>>;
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
export declare function RadioList<T extends string>({ options, value, onValueChange, className, ...props }: RadioListProps<T>): import("react").JSX.Element;
export {};
