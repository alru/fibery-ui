import { type ComponentPropsWithoutRef, type HTMLAttributes, type ReactNode } from "react";
import * as DropdownPrimitive from "@radix-ui/react-dropdown-menu";
import * as PopoverPrimitive from "@radix-ui/react-popover";
import * as DialogPrimitive from "@radix-ui/react-dialog";
export declare const DropdownMenu: import("react").FC<DropdownPrimitive.DropdownMenuProps>;
export declare const DropdownMenuTrigger: import("react").ForwardRefExoticComponent<DropdownPrimitive.DropdownMenuTriggerProps & import("react").RefAttributes<HTMLButtonElement>>;
export declare const DropdownMenuGroup: import("react").ForwardRefExoticComponent<DropdownPrimitive.DropdownMenuGroupProps & import("react").RefAttributes<HTMLDivElement>>;
export type DropdownMenuContentProps = ComponentPropsWithoutRef<typeof DropdownPrimitive.Content> & {
    /**
     * Rows pinned under the scrolling list, always in view, e.g. a separator and a «Сбросить» / "Reset" item. Still part
     * of the menu: arrow keys reach them after the last row.
     */
    footer?: ReactNode;
};
/**
 * Menu popup, aligned to the trigger's start edge by default. A list taller than the window scrolls inside it with the
 * kit's thin scrollbar; `footer` stays under the list.
 */
export declare const DropdownMenuContent: import("react").ForwardRefExoticComponent<Omit<DropdownPrimitive.DropdownMenuContentProps & import("react").RefAttributes<HTMLDivElement>, "ref"> & {
    /**
     * Rows pinned under the scrolling list, always in view, e.g. a separator and a «Сбросить» / "Reset" item. Still part
     * of the menu: arrow keys reach them after the last row.
     */
    footer?: ReactNode;
} & import("react").RefAttributes<HTMLDivElement>>;
export type DropdownMenuItemProps = ComponentPropsWithoutRef<typeof DropdownPrimitive.Item> & {
    icon?: ReactNode;
    /** Keyboard hint at the right edge, e.g. `"⌘D"`. Display only. */
    shortcut?: string;
    destructive?: boolean;
    /** Muted line under the label, wrapping; the row grows to fit it (like `SelectItem`'s `description`). */
    description?: ReactNode;
    /**
     * The current value of a menu that picks one (a status, a stage): a check mark at the right, as `SelectItem` has,
     * so a menu of options reads like a select's list.
     */
    selected?: boolean;
};
/** 32px menu row with optional icon and shortcut hint; taller with a `description`. */
export declare const DropdownMenuItem: import("react").ForwardRefExoticComponent<Omit<DropdownPrimitive.DropdownMenuItemProps & import("react").RefAttributes<HTMLDivElement>, "ref"> & {
    icon?: ReactNode;
    /** Keyboard hint at the right edge, e.g. `"⌘D"`. Display only. */
    shortcut?: string;
    destructive?: boolean;
    /** Muted line under the label, wrapping; the row grows to fit it (like `SelectItem`'s `description`). */
    description?: ReactNode;
    /**
     * The current value of a menu that picks one (a status, a stage): a check mark at the right, as `SelectItem` has,
     * so a menu of options reads like a select's list.
     */
    selected?: boolean;
} & import("react").RefAttributes<HTMLDivElement>>;
export declare const DropdownMenuLabel: import("react").ForwardRefExoticComponent<Omit<DropdownPrimitive.DropdownMenuLabelProps & import("react").RefAttributes<HTMLDivElement>, "ref"> & import("react").RefAttributes<HTMLDivElement>>;
export declare const DropdownMenuSeparator: import("react").ForwardRefExoticComponent<Omit<DropdownPrimitive.DropdownMenuSeparatorProps & import("react").RefAttributes<HTMLDivElement>, "ref"> & import("react").RefAttributes<HTMLDivElement>>;
export declare const DropdownMenuSub: import("react").FC<DropdownPrimitive.DropdownMenuSubProps>;
export type DropdownMenuSubTriggerProps = ComponentPropsWithoutRef<typeof DropdownPrimitive.SubTrigger> & {
    icon?: ReactNode;
};
/** A menu row that opens a submenu (hover, click, →): icon, label and a chevron at the right; stays tinted while open. */
export declare const DropdownMenuSubTrigger: import("react").ForwardRefExoticComponent<Omit<DropdownPrimitive.DropdownMenuSubTriggerProps & import("react").RefAttributes<HTMLDivElement>, "ref"> & {
    icon?: ReactNode;
} & import("react").RefAttributes<HTMLDivElement>>;
/**
 * The submenu's popup, looking and scrolling like `DropdownMenuContent`; its first row lines up with the trigger row.
 */
export declare const DropdownMenuSubContent: import("react").ForwardRefExoticComponent<Omit<DropdownPrimitive.DropdownMenuSubContentProps & import("react").RefAttributes<HTMLDivElement>, "ref"> & import("react").RefAttributes<HTMLDivElement>>;
export declare const Popover: import("react").FC<PopoverPrimitive.PopoverProps>;
export declare const PopoverTrigger: import("react").ForwardRefExoticComponent<PopoverPrimitive.PopoverTriggerProps & import("react").RefAttributes<HTMLButtonElement>>;
export declare const PopoverAnchor: import("react").ForwardRefExoticComponent<PopoverPrimitive.PopoverAnchorProps & import("react").RefAttributes<HTMLDivElement>>;
export declare const PopoverClose: import("react").ForwardRefExoticComponent<PopoverPrimitive.PopoverCloseProps & import("react").RefAttributes<HTMLButtonElement>>;
/** Floating panel, 280px wide by default (override with `className`). */
export declare const PopoverContent: import("react").ForwardRefExoticComponent<Omit<PopoverPrimitive.PopoverContentProps & import("react").RefAttributes<HTMLDivElement>, "ref"> & import("react").RefAttributes<HTMLDivElement>>;
export type TooltipProps = {
    content: ReactNode;
    /** Trigger element; must accept a ref (any kit control or DOM element does). */
    children: ReactNode;
    side?: "top" | "right" | "bottom" | "left";
    delayDuration?: number;
};
/** Hover/focus hint. Self-contained: carries its own provider, no app-level setup needed. */
export declare function Tooltip({ content, children, side, delayDuration }: TooltipProps): import("react").JSX.Element;
export declare const Dialog: import("react").FC<DialogPrimitive.DialogProps>;
export declare const DialogTrigger: import("react").ForwardRefExoticComponent<DialogPrimitive.DialogTriggerProps & import("react").RefAttributes<HTMLButtonElement>>;
export declare const DialogClose: import("react").ForwardRefExoticComponent<DialogPrimitive.DialogCloseProps & import("react").RefAttributes<HTMLButtonElement>>;
/** The record a dialog changes, named in a line under its title. */
export type DialogRecord = {
    /** The record kind's icon, e.g. a handshake for a deal (Lucide, muted). */
    icon?: ReactNode;
    /** Its name; a long one is cut with "…". */
    name: ReactNode;
    /** Its current state after a "·": a stage badge, a company, a status. */
    state?: ReactNode;
    /**
     * Several records (a bulk action): `name` says how many ("3 deals"), these names follow it in one muted line, and
     * a click on the line lists them all under it.
     */
    items?: string[];
};
export type DialogContentProps = Omit<ComponentPropsWithoutRef<typeof DialogPrimitive.Content>, "title"> & {
    /** Required by Radix for screen readers. */
    title: ReactNode;
    description?: ReactNode;
    /**
     * The record the dialog changes (a change dialog): icon, name and current state in a line under the title, set off
     * from the body by a hairline, as the footer is. It is the dialog's description for screen readers.
     */
    record?: DialogRecord;
    /** 400 / 520 / 720px. */
    size?: "sm" | "md" | "lg";
    /** Close (×) button in the corner; on by default. */
    closeButton?: boolean;
    /**
     * `"center"` (default): centered on the screen. `"top"`: the top edge is fixed near the top of the screen, so a
     * dialog whose content grows or shrinks with a choice (a block opening below) never moves its title or what's above.
     */
    anchor?: "center" | "top";
};
/** Modal window with overlay, title and optional description or record line. Put actions in a DialogFooter. */
export declare const DialogContent: import("react").ForwardRefExoticComponent<Omit<Omit<DialogPrimitive.DialogContentProps & import("react").RefAttributes<HTMLDivElement>, "ref">, "title"> & {
    /** Required by Radix for screen readers. */
    title: ReactNode;
    description?: ReactNode;
    /**
     * The record the dialog changes (a change dialog): icon, name and current state in a line under the title, set off
     * from the body by a hairline, as the footer is. It is the dialog's description for screen readers.
     */
    record?: DialogRecord;
    /** 400 / 520 / 720px. */
    size?: "sm" | "md" | "lg";
    /** Close (×) button in the corner; on by default. */
    closeButton?: boolean;
    /**
     * `"center"` (default): centered on the screen. `"top"`: the top edge is fixed near the top of the screen, so a
     * dialog whose content grows or shrinks with a choice (a block opening below) never moves its title or what's above.
     */
    anchor?: "center" | "top";
} & import("react").RefAttributes<HTMLDivElement>>;
/** Right-aligned action row at the bottom of a dialog. */
export declare function DialogFooter({ className, ...props }: HTMLAttributes<HTMLDivElement>): import("react").JSX.Element;
export type ConfirmDialogProps = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    /** The question, naming the action: "Delete Jane Doe?". */
    title: ReactNode;
    /** What happens, e.g. what else goes with it. */
    description?: ReactNode;
    /** Anything more between the description and the buttons, e.g. a list of affected records. */
    children?: ReactNode;
    /** The action's verb, e.g. "Delete"; never "OK". */
    confirmLabel: ReactNode;
    /** «Отмена» / "Cancel" by default. */
    cancelLabel?: ReactNode;
    /** Red confirm button for actions that destroy data. */
    destructive?: boolean;
    /** The action is running: spinner on the confirm button, and the dialog can't be closed. */
    busy?: boolean;
    /** Called on confirm; the dialog stays open, so the caller closes it (at once, or after `busy`). */
    onConfirm: () => void;
};
/**
 * Small dialog that asks before an action: title, optional description, Cancel and the confirm button. Cancel comes
 * first, so focus starts on it (unless `children` has a control) and Enter right after opening doesn't confirm.
 */
export declare function ConfirmDialog({ open, onOpenChange, title, description, children, confirmLabel, cancelLabel, destructive, busy, onConfirm, }: ConfirmDialogProps): import("react").JSX.Element;
