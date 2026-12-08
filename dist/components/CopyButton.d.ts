import type { ReactNode } from "react";
export type CopyButtonProps = {
    /** Text put on the clipboard. */
    value: string;
    /** Toast after copying, e.g. "Phone copied"; «Скопировано» / "Copied" by default. */
    message?: ReactNode;
    "aria-label"?: string;
    className?: string;
};
/** Icon button that copies `value` and shows `message` in a toast; clicks don't reach a clickable row around it. */
export declare function CopyButton({ value, message, "aria-label": ariaLabel, className }: CopyButtonProps): import("react").JSX.Element;
export type ValueChipProps = {
    /** What the value is, e.g. "Phone"; the value itself shows on hover. */
    label: ReactNode;
    /** Text copied on click (and the hover text). */
    value: string;
    /** Opens this address in a new tab instead of copying, for values that are links. */
    href?: string;
    /** Mark before the label, e.g. a channel's emoji or a 12px icon. */
    icon?: ReactNode;
    /** Toast after copying; «Скопировано» / "Copied" by default. */
    message?: ReactNode;
    className?: string;
};
/**
 * A value behind a neutral pill with its name: a click copies the value with a toast, or, with `href`, opens the link
 * in a new tab. The value shows on hover. Clicks and keys don't reach a clickable row around it.
 */
export declare function ValueChip({ label, value, href, icon, message, className }: ValueChipProps): import("react").JSX.Element;
