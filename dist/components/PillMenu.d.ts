import type { ReactNode } from "react";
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
/**
 * Pill + a 20px round button (24px in a card's field, the height of the pill there) with a grey ring and a chevron;
 * the button fills on hover and while the menu is open.
 */
export declare function PillMenu({ children, label, menu, align, disabled, className }: PillMenuProps): import("react").JSX.Element;
