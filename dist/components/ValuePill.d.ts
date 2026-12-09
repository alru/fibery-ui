import type { ReactNode } from "react";
export type ValuePillProps = {
    /** Lucide icon before the value, muted; leave it out when the child brings its own (a WebLink). */
    icon?: ReactNode;
    /** The value: text, or a WebLink. */
    children: ReactNode;
    /** Text the copy button at the end puts on the clipboard; no button without it. */
    copy?: string;
    /** Toast after copying; «Скопировано» / "Copied" by default. */
    copyMessage?: ReactNode;
    className?: string;
};
/**
 * Outline capsule for a card's value, the size of the other pills there (24px, 14px text): icon, value (wraps
 * anywhere), copy button (always shown, muted; its round fill and full color on hover).
 */
export declare function ValuePill({ icon, children, copy, copyMessage, className }: ValuePillProps): import("react").JSX.Element;
