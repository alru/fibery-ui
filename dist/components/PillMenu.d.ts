import { type ButtonHTMLAttributes, type ReactNode } from "react";
export type CircleButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
    /** The icon inside, e.g. `<ArrowRightLeft />`. */
    children: ReactNode;
    /** Accessible name; the button has no text. */
    "aria-label": string;
};
/**
 * The round grey-ringed icon button that follows a pill: 20px (24px in a card's field, the height of the pill there),
 * fills on hover and while its menu is open. Forwards its ref, so it works inside Tooltip and as an `asChild` trigger.
 */
export declare const CircleButton: import("react").ForwardRefExoticComponent<ButtonHTMLAttributes<HTMLButtonElement> & {
    /** The icon inside, e.g. `<ArrowRightLeft />`. */
    children: ReactNode;
    /** Accessible name; the button has no text. */
    "aria-label": string;
} & import("react").RefAttributes<HTMLButtonElement>>;
export type PillMenuProps = {
    /** The value as a pill (a Badge / OptionBadge), unchanged. */
    children: ReactNode;
    /** Accessible name of the round button, e.g. "Change status". */
    label: string;
    /** The menu's rows: DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator. */
    menu: ReactNode;
    /** Menu alignment to the button; `"start"` by default. */
    align?: "start" | "center" | "end";
    disabled?: boolean;
    className?: string;
};
/** Pill + a CircleButton with a chevron that opens the menu. */
export declare function PillMenu({ children, label, menu, align, disabled, className }: PillMenuProps): import("react").JSX.Element;
