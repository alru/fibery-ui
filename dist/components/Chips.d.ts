import { type ReactNode } from "react";
import { type QuickTerm } from "../dates";
export type ChipOption<T extends string> = {
    value: T;
    label: ReactNode;
    /** Mark before the label, e.g. a channel's emoji or a Dot. */
    glyph?: ReactNode;
    /** Hover text, e.g. what the option means. */
    title?: string;
};
export type ChipGroupProps<T extends string> = {
    options: ChipOption<T>[];
    /** The picked option; `null` — none. */
    value: T | null;
    onValueChange: (value: T | null) => void;
    /** How many options show as chips; the rest are in a «ещё ▾» / "more ▾" menu. All by default. */
    visible?: number;
    /** A click on the picked chip clears the choice (`null`), for optional values. */
    deselectable?: boolean;
    disabled?: boolean;
    "aria-label"?: string;
    className?: string;
};
/**
 * Row of separate 24px chips with wrapping, one picked at a time (the picked one in the accent color: it is a choice,
 * not a code). A radio group: arrow keys move the choice. Unlike SegmentedControl (one joined strip that never
 * wraps), it fits many options, e.g. channels or date terms.
 */
export declare function ChipGroup<T extends string>({ options, value, onValueChange, visible, deselectable, disabled, className, ...props }: ChipGroupProps<T>): import("react").JSX.Element;
export type PillToggleOption<T extends string> = {
    value: T;
    /** The pill itself, e.g. an option's badge in its Fibery color. */
    label: ReactNode;
    /** Hover text, e.g. what the option means. */
    title?: string;
};
export type PillTogglesProps<T extends string> = {
    options: PillToggleOption<T>[];
    /** The values included in the results; all of them when nothing is filtered out. */
    value: T[];
    onValueChange: (value: T[]) => void;
    "aria-label"?: string;
    className?: string;
};
/**
 * Filter that includes or excludes values (owner, 2026-12-08): the app's own pills (e.g. status badges, a hint "?"
 * inside them works) in one white 28px frame, each pill a toggle that switches its value in or out of the results. An
 * included pill looks as usual, an excluded one fades to grey; nothing changes size. `onValueChange` keeps the order
 * of `options`.
 */
export declare function PillToggles<T extends string>({ options, value, onValueChange, className, ...props }: PillTogglesProps<T>): import("react").JSX.Element;
export type CheckToggleProps = {
    /** The filter is on. */
    checked: boolean;
    onCheckedChange: (checked: boolean) => void;
    /** Text after the checkbox, e.g. "No step" and a count. */
    children: ReactNode;
    /** `sm` (28px) for filter rows, next to `sm` selects and search. */
    size?: "sm" | "md";
    title?: string;
    disabled?: boolean;
    className?: string;
};
/**
 * A single on/off filter, e.g. "only deals without a next step" (owner, 2026-12-08: a bare toggle button read as a
 * label): the white box of the inputs and selects beside it, with the kit's checkbox at the start, so it is plainly
 * something to click and plainly on or off. One button (`aria-pressed`), not a checkbox inside a button. Keep a
 * changing count at a fixed width (`tabular-nums`, a `min-width`), so the box never resizes.
 */
export declare function CheckToggle({ checked, onCheckedChange, children, size, title, disabled, className }: CheckToggleProps): import("react").JSX.Element;
export type QuickDateProps = {
    /** Quick choices with their dates, computed by the app (e.g. "Tomorrow" = tomorrow 10:00); none by default. */
    terms?: QuickTerm[];
    value: Date | null;
    onChange: (value: Date | null) => void;
    /** TimeInput next to the date and the time in the preview; on by default. */
    withTime?: boolean;
    /**
     * «Сейчас» / "Now" (with the time) or «Сегодня» / "Today" (without): sets the current moment. The only quick choice
     * stands right after the inputs; with `terms` it leads the chips under them.
     */
    now?: boolean;
    /** The picked date spelled out under everything — «пн 24 ноября, 10:00»; on by default. */
    preview?: boolean;
    size?: "sm" | "md";
    invalid?: boolean;
    disabled?: boolean;
    /** Goes on the date's text field, so a Field's `htmlFor` focuses it. */
    id?: string;
    /** Names the field for screen readers when no Field label points at it. */
    "aria-label"?: string;
    className?: string;
};
/**
 * Date (and time) field with quick choices (owner, 2026-11-27): the date and time inputs on top, the quick-term chips
 * under them, then the picked date spelled out (`preview`). A value keeps its chip picked while it stays on that
 * chip's day. The chips never change size, so nothing shifts.
 */
export declare function QuickDate({ terms, value, onChange, withTime, now, preview, size, invalid, disabled, id, className, ...props }: QuickDateProps): import("react").JSX.Element;
