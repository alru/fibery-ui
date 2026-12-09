import { type ComponentPropsWithoutRef, type ReactNode } from "react";
import * as SelectPrimitive from "@radix-ui/react-select";
export declare const Select: import("react").FC<SelectPrimitive.SelectProps>;
export declare const SelectGroup: import("react").ForwardRefExoticComponent<SelectPrimitive.SelectGroupProps & import("react").RefAttributes<HTMLDivElement>>;
export declare const SelectValue: import("react").ForwardRefExoticComponent<SelectPrimitive.SelectValueProps & import("react").RefAttributes<HTMLSpanElement>>;
export type SelectTriggerProps = ComponentPropsWithoutRef<typeof SelectPrimitive.Trigger> & {
    size?: "sm" | "md";
    invalid?: boolean;
};
/** Input-styled button that opens the select; put a `<SelectValue placeholder="…" />` inside. */
export declare const SelectTrigger: import("react").ForwardRefExoticComponent<Omit<SelectPrimitive.SelectTriggerProps & import("react").RefAttributes<HTMLButtonElement>, "ref"> & {
    size?: "sm" | "md";
    invalid?: boolean;
} & import("react").RefAttributes<HTMLButtonElement>>;
export type SelectContentProps = ComponentPropsWithoutRef<typeof SelectPrimitive.Content> & {
    /**
     * Rows pinned under the scrolling options, always in view, e.g. a `SelectSeparator` and a «Очистить» / "Clear"
     * `SelectItem`. Still options of the select: arrow keys and type-ahead reach them in order.
     */
    footer?: ReactNode;
};
/**
 * Popup list, at least as wide as the trigger, at most 320px tall; a longer one scrolls with the kit's thin scrollbar
 * and keeps `footer` in view under it.
 */
export declare const SelectContent: import("react").ForwardRefExoticComponent<Omit<SelectPrimitive.SelectContentProps & import("react").RefAttributes<HTMLDivElement>, "ref"> & {
    /**
     * Rows pinned under the scrolling options, always in view, e.g. a `SelectSeparator` and a «Очистить» / "Clear"
     * `SelectItem`. Still options of the select: arrow keys and type-ahead reach them in order.
     */
    footer?: ReactNode;
} & import("react").RefAttributes<HTMLDivElement>>;
export type SelectItemProps = ComponentPropsWithoutRef<typeof SelectPrimitive.Item> & {
    /** Muted second line under the option, e.g. what it means. Only in the list: the trigger shows the option alone. */
    description?: ReactNode;
    /**
     * Mark before the option, e.g. an `OptionIcon`; the trigger shows it too, and a description lines up under the name.
     * Give every option of a list one, so the names line up.
     */
    icon?: ReactNode;
};
/** Option row with a check mark when selected. Children may start with an icon or EnumBadge. */
export declare const SelectItem: import("react").ForwardRefExoticComponent<Omit<SelectPrimitive.SelectItemProps & import("react").RefAttributes<HTMLDivElement>, "ref"> & {
    /** Muted second line under the option, e.g. what it means. Only in the list: the trigger shows the option alone. */
    description?: ReactNode;
    /**
     * Mark before the option, e.g. an `OptionIcon`; the trigger shows it too, and a description lines up under the name.
     * Give every option of a list one, so the names line up.
     */
    icon?: ReactNode;
} & import("react").RefAttributes<HTMLDivElement>>;
/** Muted group caption inside SelectContent. */
export declare const SelectLabel: import("react").ForwardRefExoticComponent<Omit<SelectPrimitive.SelectLabelProps & import("react").RefAttributes<HTMLDivElement>, "ref"> & import("react").RefAttributes<HTMLDivElement>>;
export declare const SelectSeparator: import("react").ForwardRefExoticComponent<Omit<SelectPrimitive.SelectSeparatorProps & import("react").RefAttributes<HTMLDivElement>, "ref"> & import("react").RefAttributes<HTMLDivElement>>;
export type MultiSelectOption = {
    value: string;
    /** Row content and trigger summary, e.g. an EnumBadge. */
    label: ReactNode;
};
export type MultiSelectProps = {
    /**
     * Muted caption before the selection in the trigger, e.g. "Status"; the trigger adds the colon. Leave it out in a
     * form, where the field's own label already names it.
     */
    label?: ReactNode;
    options: MultiSelectOption[];
    value: string[];
    onValueChange: (value: string[]) => void;
    /** Trigger text while nothing is selected, i.e. the filter is off; «Все» / "All" by default. */
    placeholder?: ReactNode;
    /** Text of the menu row that clears the selection, shown only when something is selected; «Сбросить» / "Reset"
     *  by default, «Не задано» / "Not set" with `clearPosition="top"`. */
    clearLabel?: string;
    /**
     * Where the clear row goes: `"footer"` (default) pinned under the list, a filter's reset; `"top"` first in the list
     * and muted, a form field's empty choice, like a Select's.
     */
    clearPosition?: "footer" | "top";
    size?: "sm" | "md";
    className?: string;
    "aria-label"?: string;
};
/**
 * Filter picker for several values: an input-styled trigger "Label: first value +N" (without `label`, a form field's
 * "first value +N") and a menu of checkable rows that stays open while toggling. An empty selection means "no filter".
 */
export declare function MultiSelect({ label, options, value, onValueChange, placeholder, clearLabel, clearPosition, size, className, "aria-label": ariaLabel, }: MultiSelectProps): import("react").JSX.Element;
