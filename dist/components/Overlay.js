import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// Overlays on Radix: dropdown menu, popover, tooltip and dialog, styled like Fibery's popups, plus ConfirmDialog —
// the ask-before-acting dialog every app needs.
import { forwardRef, useState, } from "react";
import * as DropdownPrimitive from "@radix-ui/react-dropdown-menu";
import * as PopoverPrimitive from "@radix-ui/react-popover";
import * as TooltipPrimitive from "@radix-ui/react-tooltip";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { Check, ChevronDown, ChevronRight, X } from "lucide-react";
import { cx } from "../cx";
import { Button, IconButton } from "./Button";
import { useKitTexts } from "./KitLang";
import { useScrollThumb } from "./ScrollThumb";
// ─── Dropdown menu ───────────────────────────────────────────────────────────
export const DropdownMenu = DropdownPrimitive.Root;
export const DropdownMenuTrigger = DropdownPrimitive.Trigger;
export const DropdownMenuGroup = DropdownPrimitive.Group;
// The thumb runs this far inside the list's top and bottom edges.
const MENU_THUMB_INSET = 2;
/**
 * Menu popup, aligned to the trigger's start edge by default. A list taller than the window scrolls inside it with the
 * kit's thin scrollbar; `footer` stays under the list.
 */
export const DropdownMenuContent = forwardRef(({ className, sideOffset = 4, align = "start", footer, children, ...props }, ref) => {
    const scroll = useScrollThumb(MENU_THUMB_INSET);
    return (_jsx(DropdownPrimitive.Portal, { children: _jsxs(DropdownPrimitive.Content, { ref: ref, sideOffset: sideOffset, align: align, className: cx("fui-popup fui-menu", className), ...props, children: [_jsx("div", { ref: scroll.ref, className: "fui-menu__scroll fui-scroll", onScroll: scroll.onScroll, children: children }), scroll.thumb, footer != null && footer !== false && _jsx("div", { className: "fui-popup__footer", children: footer })] }) }));
});
DropdownMenuContent.displayName = "DropdownMenuContent";
/** 32px menu row with optional icon and shortcut hint; taller with a `description`. */
export const DropdownMenuItem = forwardRef(({ icon, shortcut, destructive, description, selected, className, children, ...props }, ref) => (_jsxs(DropdownPrimitive.Item, { ref: ref, "data-variant": destructive ? "destructive" : undefined, "data-description": description ? "" : undefined, "aria-current": selected || undefined, className: cx("fui-menu-item", className), ...props, children: [icon, description ? (_jsxs("span", { className: "fui-menu-item__text fui-menu-item__body", children: [_jsx("span", { children: children }), _jsx("span", { className: "fui-menu-item__description", children: description })] })) : (_jsx("span", { className: "fui-menu-item__text", children: children })), shortcut && _jsx("span", { className: "fui-menu-item__shortcut", children: shortcut }), selected && (_jsx("span", { className: "fui-menu-item__check", children: _jsx(Check, {}) }))] })));
DropdownMenuItem.displayName = "DropdownMenuItem";
export const DropdownMenuLabel = forwardRef(({ className, ...props }, ref) => _jsx(DropdownPrimitive.Label, { ref: ref, className: cx("fui-menu-label", className), ...props }));
DropdownMenuLabel.displayName = "DropdownMenuLabel";
export const DropdownMenuSeparator = forwardRef(({ className, ...props }, ref) => (_jsx(DropdownPrimitive.Separator, { ref: ref, className: cx("fui-menu-separator", className), ...props })));
DropdownMenuSeparator.displayName = "DropdownMenuSeparator";
export const DropdownMenuSub = DropdownPrimitive.Sub;
/** A menu row that opens a submenu (hover, click, →): icon, label and a chevron at the right; stays tinted while open. */
export const DropdownMenuSubTrigger = forwardRef(({ icon, className, children, ...props }, ref) => (_jsxs(DropdownPrimitive.SubTrigger, { ref: ref, className: cx("fui-menu-item", className), ...props, children: [icon, _jsx("span", { className: "fui-menu-item__text", children: children }), _jsx(ChevronRight, { className: "fui-menu-item__chevron" })] })));
DropdownMenuSubTrigger.displayName = "DropdownMenuSubTrigger";
/**
 * The submenu's popup, looking and scrolling like `DropdownMenuContent`; its first row lines up with the trigger row.
 */
export const DropdownMenuSubContent = forwardRef(({ className, sideOffset = 4, alignOffset = -4, children, ...props }, ref) => {
    const scroll = useScrollThumb(MENU_THUMB_INSET);
    return (_jsx(DropdownPrimitive.Portal, { children: _jsxs(DropdownPrimitive.SubContent, { ref: ref, sideOffset: sideOffset, alignOffset: alignOffset, className: cx("fui-popup fui-menu", className), ...props, children: [_jsx("div", { ref: scroll.ref, className: "fui-menu__scroll fui-scroll", onScroll: scroll.onScroll, children: children }), scroll.thumb] }) }));
});
DropdownMenuSubContent.displayName = "DropdownMenuSubContent";
// ─── Popover ─────────────────────────────────────────────────────────────────
export const Popover = PopoverPrimitive.Root;
export const PopoverTrigger = PopoverPrimitive.Trigger;
export const PopoverAnchor = PopoverPrimitive.Anchor;
export const PopoverClose = PopoverPrimitive.Close;
/** Floating panel, 280px wide by default (override with `className`). */
export const PopoverContent = forwardRef(({ className, sideOffset = 4, align = "center", ...props }, ref) => (_jsx(PopoverPrimitive.Portal, { children: _jsx(PopoverPrimitive.Content, { ref: ref, sideOffset: sideOffset, align: align, className: cx("fui-popup fui-popover", className), ...props }) })));
PopoverContent.displayName = "PopoverContent";
/** Hover/focus hint. Self-contained: carries its own provider, no app-level setup needed. */
export function Tooltip({ content, children, side = "top", delayDuration = 300 }) {
    return (_jsx(TooltipPrimitive.Provider, { delayDuration: delayDuration, children: _jsxs(TooltipPrimitive.Root, { children: [_jsx(TooltipPrimitive.Trigger, { asChild: true, children: children }), _jsx(TooltipPrimitive.Portal, { children: _jsx(TooltipPrimitive.Content, { side: side, sideOffset: 4, className: "fui-tooltip", children: content }) })] }) }));
}
// ─── Dialog ──────────────────────────────────────────────────────────────────
export const Dialog = DialogPrimitive.Root;
export const DialogTrigger = DialogPrimitive.Trigger;
export const DialogClose = DialogPrimitive.Close;
function RecordLine({ icon, name, state, items }) {
    const [open, setOpen] = useState(false);
    const many = !!items?.length;
    const line = (_jsxs(_Fragment, { children: [icon && _jsx("span", { className: "fui-dialog__record-icon", children: icon }), _jsx("span", { className: "fui-dialog__record-name", children: name }), state != null && state !== false && _jsx("span", { className: "fui-dialog__record-state", children: state }), many && _jsx("span", { className: "fui-dialog__record-items", children: items.join(", ") }), many && _jsx(ChevronDown, { className: "fui-dialog__record-chevron", "aria-hidden": true })] }));
    return (_jsxs(_Fragment, { children: [_jsx(DialogPrimitive.Description, { asChild: true, children: many ? (_jsx("button", { type: "button", className: "fui-dialog__record", "aria-expanded": open, onClick: () => setOpen(!open), children: line })) : (_jsx("div", { className: "fui-dialog__record", children: line })) }), many && open && (_jsx("ul", { className: "fui-dialog__record-list", children: items.map((item, i) => (_jsx("li", { children: item }, i))) }))] }));
}
/** Modal window with overlay, title and optional description or record line. Put actions in a DialogFooter. */
export const DialogContent = forwardRef(({ title, description, record, size = "md", closeButton = true, anchor = "center", className, children, ...props }, ref) => {
    const t = useKitTexts();
    return (_jsxs(DialogPrimitive.Portal, { children: [_jsx(DialogPrimitive.Overlay, { className: "fui-dialog-overlay" }), _jsxs(DialogPrimitive.Content, { ref: ref, "data-size": size, "data-anchor": anchor === "top" ? "top" : undefined, "data-record": record ? "" : undefined, ...(!description && !record && { "aria-describedby": undefined }), className: cx("fui-dialog", className), ...props, children: [_jsxs("div", { className: "fui-dialog__header", children: [_jsx(DialogPrimitive.Title, { className: "fui-dialog__title", children: title }), description &&
                                (record ? (_jsx("p", { className: "fui-dialog__description", children: description })) : (_jsx(DialogPrimitive.Description, { className: "fui-dialog__description", children: description }))), record && _jsx(RecordLine, { ...record })] }), children, closeButton && (_jsx(DialogPrimitive.Close, { asChild: true, children: _jsx(IconButton, { icon: _jsx(X, {}), "aria-label": t.close, size: "sm", className: "fui-dialog__close" }) }))] })] }));
});
DialogContent.displayName = "DialogContent";
/** Right-aligned action row at the bottom of a dialog. */
export function DialogFooter({ className, ...props }) {
    return _jsx("div", { className: cx("fui-dialog__footer", className), ...props });
}
/**
 * Small dialog that asks before an action: title, optional description, Cancel and the confirm button. Cancel comes
 * first, so focus starts on it (unless `children` has a control) and Enter right after opening doesn't confirm.
 */
export function ConfirmDialog({ open, onOpenChange, title, description, children, confirmLabel, cancelLabel, destructive, busy, onConfirm, }) {
    const t = useKitTexts();
    // While the action runs, closing would hide its outcome; Radix asks to close on Escape and outside clicks.
    const change = (next) => !busy && onOpenChange(next);
    return (_jsx(Dialog, { open: open, onOpenChange: change, children: _jsxs(DialogContent, { title: title, description: description, size: "sm", closeButton: !busy, children: [children, _jsxs(DialogFooter, { children: [_jsx(Button, { variant: "ghost", disabled: busy, onClick: () => change(false), children: cancelLabel ?? t.cancel }), _jsx(Button, { variant: destructive ? "destructive" : "primary", loading: busy, onClick: onConfirm, children: confirmLabel })] })] }) }));
}
