import { type HTMLAttributes, type LiHTMLAttributes, type ReactNode } from "react";
import type { Hue } from "../colors";
import { type ButtonVariant, type IconButtonProps } from "./Button";
export type AvatarProps = {
    /** Used for initials and as the image alt text. */
    name: string;
    /** Image URL, e.g. `makeFileUrl(secret)` of a Fibery avatar. */
    src?: string;
    size?: "sm" | "md" | "lg";
    /** Initials on a highlight hue, e.g. `hueFor(user.id)`, so people are told apart at a glance; neutral by default. */
    hue?: Hue;
    className?: string;
};
/** Round avatar, 20 / 24 / 32px; falls back to initials. */
export declare function Avatar({ name, src, size, hue, className }: AvatarProps): import("react").JSX.Element;
export type CardProps = HTMLAttributes<HTMLDivElement> & {
    /** Adds a hover state and pointer cursor; pair with `onClick`. */
    interactive?: boolean;
    /**
     * `"raised"` (default) — Fibery's card ring and soft shadow. `"flat"` — the ring alone: a sheet on a grey page
     * (`bg-muted`), for columns, board cards and metric cards; when interactive, hover tints the background and the
     * ring stays.
     */
    variant?: "raised" | "flat";
};
/** Surface with Fibery's card ring (and soft shadow unless flat), radius 8px. */
export declare const Card: import("react").ForwardRefExoticComponent<HTMLAttributes<HTMLDivElement> & {
    /** Adds a hover state and pointer cursor; pair with `onClick`. */
    interactive?: boolean;
    /**
     * `"raised"` (default) — Fibery's card ring and soft shadow. `"flat"` — the ring alone: a sheet on a grey page
     * (`bg-muted`), for columns, board cards and metric cards; when interactive, hover tints the background and the
     * ring stays.
     */
    variant?: "raised" | "flat";
} & import("react").RefAttributes<HTMLDivElement>>;
export type CardHeaderProps = Omit<HTMLAttributes<HTMLDivElement>, "title"> & {
    title: ReactNode;
    /** Number after the title in muted monospace digits, e.g. the rows of a worklist column. */
    count?: number;
    description?: ReactNode;
    /** Right-aligned controls, e.g. an IconButton with a menu. */
    actions?: ReactNode;
};
/** Card title row with optional description and actions. */
export declare function CardHeader({ title, count, description, actions, className, ...props }: CardHeaderProps): import("react").JSX.Element;
/** Padded card body. */
export declare function CardContent({ className, ...props }: HTMLAttributes<HTMLDivElement>): import("react").JSX.Element;
export type ListProps = HTMLAttributes<HTMLUListElement> & {
    /**
     * `"default"` — Fibery relation rows: ringed boxes with a 4px gap. `"divided"` — a worklist: rows edge to edge
     * with a hairline between them, no rings, 13px text; for long lists that are scanned and worked through.
     */
    variant?: "default" | "divided";
};
/** Vertical stack of ListItem rows. */
export declare const List: import("react").ForwardRefExoticComponent<HTMLAttributes<HTMLUListElement> & {
    /**
     * `"default"` — Fibery relation rows: ringed boxes with a 4px gap. `"divided"` — a worklist: rows edge to edge
     * with a hairline between them, no rings, 13px text; for long lists that are scanned and worked through.
     */
    variant?: "default" | "divided";
} & import("react").RefAttributes<HTMLUListElement>>;
export type ListItemProps = Omit<LiHTMLAttributes<HTMLLIElement>, "onClick"> & {
    /** Icon, avatar or badge before the text. */
    leading?: ReactNode;
    /** Muted content at the right edge: counts, dates, badges. */
    trailing?: ReactNode;
    /** Makes the row focusable and clickable (Enter / Space too), e.g. to `openEntity`. */
    onClick?: () => void;
    /** Lets the content wrap onto several lines and top-aligns leading/trailing, for rows with nested lists. */
    multiline?: boolean;
    /** Accent-tinted state for the row whose details are open, e.g. in a SidePanel. */
    selected?: boolean;
    /**
     * Row verbs at the right edge, usually RowActions and a "⋯" menu. The first is the main verb and always shows;
     * the others show on hover, focus inside the row, while selected and on touch screens, and keep their place
     * otherwise. Clicks and keys inside never reach the row's `onClick`.
     */
    actions?: ReactNode[];
    /** Slots (28px each) the actions column reserves, so rows with fewer verbs keep the column at one width. */
    actionSlots?: number;
    /** Shows every action all the time, e.g. in a short list where each row matters. */
    actionsVisible?: boolean;
    /** The row's action is being saved: a spinner in place of the first action, the others disabled. */
    busy?: boolean;
};
/**
 * Row in the style of Fibery relation lists: ringed, radius 6px, single-line text with ellipsis; inside
 * `<List variant="divided">`, a flat worklist row.
 */
export declare const ListItem: import("react").ForwardRefExoticComponent<Omit<LiHTMLAttributes<HTMLLIElement>, "onClick"> & {
    /** Icon, avatar or badge before the text. */
    leading?: ReactNode;
    /** Muted content at the right edge: counts, dates, badges. */
    trailing?: ReactNode;
    /** Makes the row focusable and clickable (Enter / Space too), e.g. to `openEntity`. */
    onClick?: () => void;
    /** Lets the content wrap onto several lines and top-aligns leading/trailing, for rows with nested lists. */
    multiline?: boolean;
    /** Accent-tinted state for the row whose details are open, e.g. in a SidePanel. */
    selected?: boolean;
    /**
     * Row verbs at the right edge, usually RowActions and a "⋯" menu. The first is the main verb and always shows;
     * the others show on hover, focus inside the row, while selected and on touch screens, and keep their place
     * otherwise. Clicks and keys inside never reach the row's `onClick`.
     */
    actions?: ReactNode[];
    /** Slots (28px each) the actions column reserves, so rows with fewer verbs keep the column at one width. */
    actionSlots?: number;
    /** Shows every action all the time, e.g. in a short list where each row matters. */
    actionsVisible?: boolean;
    /** The row's action is being saved: a spinner in place of the first action, the others disabled. */
    busy?: boolean;
} & import("react").RefAttributes<HTMLLIElement>>;
export type ListItemActionsProps = {
    /** The verbs; the first is the main one and always shows. */
    actions: ReactNode[];
    /** Slots (28px each) to reserve, as ListItem's `actionSlots`. */
    slots?: number;
    /** Shows every action all the time. */
    visible?: boolean;
    /** A spinner in place of the first action, the others disabled. */
    busy?: boolean;
    className?: string;
};
/**
 * ListItem's actions column on its own, to place inside a multi-line row's content, e.g. at the right of its last
 * line instead of a column along the whole row. Shows and hides like ListItem `actions`: secondary verbs on hover,
 * focus inside, a selected row, an open menu and touch screens. Clicks and keys inside never reach the row.
 */
export declare function ListItemActions({ actions, slots, visible, busy, className }: ListItemActionsProps): import("react").JSX.Element;
export type RowActionProps = Omit<IconButtonProps, "aria-label" | "size" | "variant"> & {
    /** The verb, e.g. "Done": the tooltip and the accessible name. */
    label: string;
};
/**
 * Icon-only verb for a ListItem's `actions`: a small ghost IconButton with a tooltip. Also works as a menu trigger
 * (`<DropdownMenuTrigger asChild><RowAction … /></DropdownMenuTrigger>`).
 */
export declare const RowAction: import("react").ForwardRefExoticComponent<Omit<IconButtonProps, "aria-label" | "size" | "variant"> & {
    /** The verb, e.g. "Done": the tooltip and the accessible name. */
    label: string;
} & import("react").RefAttributes<HTMLButtonElement>>;
export type PropertyListProps = HTMLAttributes<HTMLDListElement> & {
    /** Leaves out the properties without a value (see Property `empty`); pair with PropertyAdd to fill one in. */
    hideEmpty?: boolean;
};
/** Two-column label/value grid, like the field list on a Fibery entity page. */
export declare const PropertyList: import("react").ForwardRefExoticComponent<HTMLAttributes<HTMLDListElement> & {
    /** Leaves out the properties without a value (see Property `empty`); pair with PropertyAdd to fill one in. */
    hideEmpty?: boolean;
} & import("react").RefAttributes<HTMLDListElement>>;
export type PropertyProps = {
    label: ReactNode;
    /** Lucide icon shown before the label, e.g. `<Mail />` for an email field. */
    icon?: ReactNode;
    /**
     * The value is empty, so a `hideEmpty` list leaves the row out. By default: children are null, false or "".
     * Set it when the value is a component, e.g. `empty={deal.closeDate == null}` around an InlineDate.
     */
    empty?: boolean;
    children: ReactNode;
};
/** One row of a PropertyList. */
export declare function Property({ label, icon, empty, children }: PropertyProps): import("react").JSX.Element | null;
export type PropertyAddProps = {
    /** The empty fields a `hideEmpty` list left out. Nothing renders while there are none. */
    fields: {
        id: string;
        label: ReactNode;
        icon?: ReactNode;
    }[];
    /** The user picked a field: show its row, usually with its editor open (`startEditing` of an Inline* control). */
    onAdd: (id: string) => void;
    /** Button text after the plus; «Поле» / "Field" by default. */
    label?: ReactNode;
    className?: string;
};
/** «+ Поле» / "+ Field" button with a menu of the empty fields, e.g. in a PropertyGroup's `actions`. */
export declare function PropertyAdd({ fields, onAdd, label, className }: PropertyAddProps): import("react").JSX.Element | null;
export type PropertyGroupProps = {
    /** Omit for a group without a header, e.g. the first block of a card whose title already names it. */
    title?: ReactNode;
    /** Lucide icon before the title: the anchor the eye finds when scanning a long card. */
    icon?: ReactNode;
    /**
     * What the group holds, behind a "?" right after the title (on hover; screen readers get it as the title's
     * description), e.g. that a list runs across several records. A click on it doesn't fold the group.
     */
    hint?: ReactNode;
    actions?: ReactNode;
    /** A PropertyList (rows get denser inside a group), form fields or any other content. */
    children: ReactNode;
    /** The title toggles the content; a chevron after the actions, at the header's right end, does too. */
    collapsible?: boolean;
    /** Controlled open state of a collapsible group, e.g. from `usePersistentState` to keep it across cards. */
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    /** Initial state when uncontrolled. Default true. */
    defaultOpen?: boolean;
    className?: string;
};
/**
 * Titled block of a details card ("Работа", "Контакты"): a bold title with an icon, a hairline above every group but
 * the first, and denser property rows with smaller muted labels, so groups read apart at a glance. With
 * `collapsible`, the header becomes a toggle with a chevron on the right.
 */
export declare function PropertyGroup({ title, icon, hint, actions, children, collapsible, open: openProp, onOpenChange, defaultOpen, className, }: PropertyGroupProps): import("react").JSX.Element;
/** A button of an AssistantBar: exactly one of `onClick` / `menu`. */
export type AssistantBarAction = {
    label: ReactNode;
    icon?: ReactNode;
    onClick?: () => void;
    /** DropdownMenuContent children: the button opens this menu and gets a chevron (e.g. "Reschedule ▾"). */
    menu?: ReactNode;
    disabled?: boolean;
    loading?: boolean;
    /** Default `"outline"`. */
    variant?: ButtonVariant;
};
export type AssistantBarProps = {
    /** `"hint"` — a grey block with the normal dividers; `"attention"` — a yellow block with yellow dividers. */
    tone: "hint" | "attention";
    title: ReactNode;
    description?: ReactNode;
    /** Up to 3 quick actions in a row under the description, left to right by importance; visible while collapsed too. */
    actions?: AssistantBarAction[];
    /** More content (rows, buttons): its presence makes the bar expandable, with a chevron at the title line's end. */
    children?: ReactNode;
    /** Initial state; default true (nothing starts folded). No memory across records: a new record starts open again. */
    defaultOpen?: boolean;
    className?: string;
};
/**
 * One button of an AssistantBar (outline unless the action says otherwise), a menu trigger when the action has a menu.
 * `menuAlign`: the menu's edge under the button — `"end"` (default) for buttons at a row's right end.
 */
export declare function AssistantBarButton({ action, menuAlign }: {
    action: AssistantBarAction;
    menuAlign?: "start" | "end";
}): import("react").JSX.Element;
/**
 * The record's assistant: a full-width block right under a SidePanel's header (its `assistant` prop) that says what
 * needs doing — a fixed lightning icon, the title, a description and a row of up to 3 quick actions under it; with
 * `children`, a chevron at the end of the title line folds more content (rows, secondary buttons). The block draws both
 * dividers itself, covering the header's bottom line, so a yellow block gets yellow lines on both sides. Not a live
 * region: it is there when the card opens.
 */
export declare function AssistantBar({ tone, title, description, actions, children, defaultOpen, className }: AssistantBarProps): import("react").JSX.Element;
