import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// Content building blocks modeled on Fibery entity pages: avatar, card, list rows (Fibery relation rows or divided
// worklist rows with an actions column), property list, the assistant bar under a details panel's header.
import { createContext, forwardRef, useContext, useEffect, useId, useState, } from "react";
import { ChevronDown, CircleHelp, Plus, Zap } from "lucide-react";
import { cx } from "../cx";
import { Button, IconButton } from "./Button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, Tooltip } from "./Overlay";
import { Spinner } from "./States";
import { useKitTexts } from "./KitLang";
const initials = (name) => name.trim().split(/\s+/).slice(0, 2).map((w) => w[0]?.toUpperCase() ?? "").join("");
/** Round avatar, 20 / 24 / 32px; falls back to initials. */
export function Avatar({ name, src, size = "md", hue, className }) {
    return (_jsx("span", { "data-size": size, "data-hue": hue, className: cx("fui-avatar", className), title: name, children: src ? _jsx("img", { src: src, alt: name }) : initials(name) }));
}
/** Surface with Fibery's card ring (and soft shadow unless flat), radius 8px. */
export const Card = forwardRef(({ interactive, variant = "raised", className, ...props }, ref) => (_jsx("div", { ref: ref, "data-interactive": interactive ? "" : undefined, "data-variant": variant === "flat" ? "flat" : undefined, className: cx("fui-card", className), ...props })));
Card.displayName = "Card";
/** Card title row with optional description and actions. */
export function CardHeader({ title, count, description, actions, className, ...props }) {
    return (_jsxs("div", { className: cx("fui-card__header", className), ...props, children: [_jsxs("div", { className: "fui-card__heading", children: [_jsxs("h3", { className: "fui-card__title", children: [title, count != null && _jsx("span", { className: "fui-card__count", children: count })] }), description && _jsx("p", { className: "fui-card__description", children: description })] }), actions && _jsx("div", { className: "fui-card__actions", children: actions })] }));
}
/** Padded card body. */
export function CardContent({ className, ...props }) {
    return _jsx("div", { className: cx("fui-card__content", className), ...props });
}
/** Vertical stack of ListItem rows. */
export const List = forwardRef(({ variant = "default", className, ...props }, ref) => (_jsx("ul", { ref: ref, "data-variant": variant, className: cx("fui-list", className), ...props })));
List.displayName = "List";
const stopEvent = (e) => e.stopPropagation();
/**
 * Row in the style of Fibery relation lists: ringed, radius 6px, single-line text with ellipsis; inside
 * `<List variant="divided">`, a flat worklist row.
 */
export const ListItem = forwardRef(({ leading, trailing, onClick, multiline, selected, actions, actionSlots, actionsVisible, busy, className, children, ...props }, ref) => {
    const onKeyDown = (e) => {
        // Enter on a control inside the row belongs to that control.
        if (e.target !== e.currentTarget)
            return;
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onClick?.();
        }
    };
    return (_jsxs("li", { ref: ref, "data-multiline": multiline ? "" : undefined, "data-selected": selected ? "" : undefined, "aria-busy": busy || undefined, className: cx("fui-list-item", className), ...(onClick && { role: "button", tabIndex: 0, onClick, onKeyDown, "aria-pressed": selected, "data-interactive": "" }), ...props, children: [leading, _jsx("span", { className: "fui-list-item__main", children: children }), trailing && _jsx("span", { className: "fui-list-item__trailing", children: trailing }), actions && _jsx(ListItemActions, { actions: actions, slots: actionSlots, visible: actionsVisible, busy: busy })] }));
});
ListItem.displayName = "ListItem";
/**
 * ListItem's actions column on its own, to place inside a multi-line row's content, e.g. at the right of its last
 * line instead of a column along the whole row. Shows and hides like ListItem `actions`: secondary verbs on hover,
 * focus inside, a selected row, an open menu and touch screens. Clicks and keys inside never reach the row.
 */
export function ListItemActions({ actions, slots, visible, busy, className }) {
    return (_jsx("span", { className: cx("fui-list-item__actions", className), "data-visible": visible ? "" : undefined, style: { "--fui-action-slots": Math.max(slots ?? 0, actions.length) }, onClick: stopEvent, onKeyDown: stopEvent, children: _jsx("fieldset", { className: "fui-list-item__action-set", disabled: busy, children: actions.map((action, i) => (_jsx("span", { className: "fui-list-item__action", "data-main": i === 0 ? "" : undefined, children: i === 0 && busy ? _jsx(Spinner, { size: "sm" }) : action }, i))) }) }));
}
/**
 * Icon-only verb for a ListItem's `actions`: a small ghost IconButton with a tooltip. Also works as a menu trigger
 * (`<DropdownMenuTrigger asChild><RowAction … /></DropdownMenuTrigger>`).
 */
export const RowAction = forwardRef(({ label, ...props }, ref) => (_jsx(Tooltip, { content: label, children: _jsx(IconButton, { ref: ref, "aria-label": label, size: "sm", ...props }) })));
RowAction.displayName = "RowAction";
const HideEmptyContext = createContext(false);
/** Two-column label/value grid, like the field list on a Fibery entity page. */
export const PropertyList = forwardRef(({ hideEmpty = false, className, ...props }, ref) => (_jsx(HideEmptyContext.Provider, { value: hideEmpty, children: _jsx("dl", { ref: ref, className: cx("fui-properties", className), ...props }) })));
PropertyList.displayName = "PropertyList";
const isBlank = (node) => node == null || node === false || node === "" || (Array.isArray(node) && node.every(isBlank));
/** One row of a PropertyList. */
export function Property({ label, icon, empty, children }) {
    const hideEmpty = useContext(HideEmptyContext);
    if (hideEmpty && (empty ?? isBlank(children)))
        return null;
    return (_jsxs(_Fragment, { children: [_jsxs("dt", { className: "fui-property__label", children: [icon, label] }), _jsx("dd", { className: "fui-property__value", children: children })] }));
}
/** «+ Поле» / "+ Field" button with a menu of the empty fields, e.g. in a PropertyGroup's `actions`. */
export function PropertyAdd({ fields, onAdd, label, className }) {
    const t = useKitTexts();
    if (fields.length === 0)
        return null;
    return (_jsxs(DropdownMenu, { children: [_jsx(DropdownMenuTrigger, { asChild: true, children: _jsx(Button, { variant: "ghost", size: "sm", icon: _jsx(Plus, {}), className: className, children: label ?? t.addField }) }), _jsx(DropdownMenuContent, { align: "end", children: fields.map((f) => (_jsx(DropdownMenuItem, { icon: f.icon, onSelect: () => onAdd(f.id), children: f.label }, f.id))) })] }));
}
/**
 * Titled block of a details card ("Работа", "Контакты"): a bold title with an icon, a hairline above every group but
 * the first, and denser property rows with smaller muted labels, so groups read apart at a glance. With
 * `collapsible`, the header becomes a toggle with a chevron on the right.
 */
export function PropertyGroup({ title, icon, hint, actions, children, collapsible, open: openProp, onOpenChange, defaultOpen = true, className, }) {
    const [ownOpen, setOwnOpen] = useState(defaultOpen);
    const hintId = useId();
    const open = !collapsible || (openProp ?? ownOpen);
    const toggle = () => {
        setOwnOpen(!open);
        onOpenChange?.(!open);
    };
    const hasHint = hint != null && hint !== "";
    const heading = (_jsxs(_Fragment, { children: [icon, title, hasHint && (_jsx(Tooltip, { content: hint, children: _jsx("span", { className: "fui-property-group__hint", "aria-hidden": true, onClick: (e) => e.stopPropagation(), children: _jsx(CircleHelp, {}) }) }))] }));
    return (_jsxs("section", { className: cx("fui-property-group", className), "data-collapsed": open ? undefined : "", children: [title != null && (_jsxs("div", { className: "fui-property-group__header", children: [_jsxs("h3", { className: "fui-property-group__title", children: [collapsible ? (_jsx("button", { type: "button", className: "fui-property-group__toggle", "aria-expanded": open, "aria-describedby": hasHint ? hintId : undefined, onClick: toggle, children: _jsx("span", { className: "fui-property-group__heading", children: heading }) })) : (heading), hasHint && (_jsx("span", { id: hintId, className: "fui-visually-hidden", children: hint }))] }), actions && _jsx("div", { className: "fui-property-group__actions", children: actions }), collapsible && (_jsx("button", { type: "button", className: "fui-property-group__chevron-button", tabIndex: -1, "aria-hidden": true, onClick: toggle, children: _jsx(ChevronDown, { className: "fui-property-group__chevron" }) }))] })), open && children] }));
}
// The most buttons an AssistantBar's actions row shows; more is a mistake (warned in the console, the rest dropped).
const ASSISTANT_MAX_ACTIONS = 3;
/**
 * One button of an AssistantBar (outline unless the action says otherwise), a menu trigger when the action has a menu.
 * `menuAlign`: the menu's edge under the button — `"end"` (default) for buttons at a row's right end.
 */
export function AssistantBarButton({ action, menuAlign = "end" }) {
    const button = (_jsxs(Button, { variant: action.variant ?? "outline", size: "sm", icon: action.icon, disabled: action.disabled, loading: action.loading, onClick: action.onClick, children: [_jsx("span", { children: action.label }), action.menu && _jsx(ChevronDown, { className: "fui-assistant__menu-chevron", "aria-hidden": true })] }));
    if (!action.menu)
        return button;
    return (_jsxs(DropdownMenu, { children: [_jsx(DropdownMenuTrigger, { asChild: true, children: button }), _jsx(DropdownMenuContent, { align: menuAlign, children: action.menu })] }));
}
/**
 * The record's assistant: a full-width block right under a SidePanel's header (its `assistant` prop) that says what
 * needs doing — a fixed lightning icon, the title, a description and a row of up to 3 quick actions under it; with
 * `children`, a chevron at the end of the title line folds more content (rows, secondary buttons). The block draws both
 * dividers itself, covering the header's bottom line, so a yellow block gets yellow lines on both sides. Not a live
 * region: it is there when the card opens.
 */
export function AssistantBar({ tone, title, description, actions = [], children, defaultOpen = false, className }) {
    const [open, setOpen] = useState(defaultOpen);
    const titleId = useId();
    const contentId = useId();
    const expandable = children != null && children !== false;
    const toggle = () => setOpen(!open);
    const tooMany = actions.length > ASSISTANT_MAX_ACTIONS;
    useEffect(() => {
        if (tooMany)
            console.warn(`AssistantBar: at most ${ASSISTANT_MAX_ACTIONS} actions, the rest are not shown`);
    }, [tooMany]);
    const shown = actions.slice(0, ASSISTANT_MAX_ACTIONS);
    return (_jsxs("section", { className: cx("fui-assistant", className), "data-tone": tone, "data-open": expandable && open ? "" : undefined, "aria-labelledby": titleId, children: [_jsx("span", { className: "fui-assistant__icon", "aria-hidden": true, children: _jsx(Zap, {}) }), _jsx("h3", { className: "fui-assistant__title", id: titleId, children: expandable ? (_jsx("button", { type: "button", className: "fui-assistant__toggle", "aria-expanded": open, "aria-controls": contentId, onClick: toggle, children: title })) : (title) }), expandable && (_jsx("button", { type: "button", className: "fui-assistant__chevron-button", tabIndex: -1, "aria-hidden": true, onClick: toggle, children: _jsx(ChevronDown, { className: "fui-assistant__chevron" }) })), description != null && description !== false && _jsx("div", { className: "fui-assistant__description", children: description }), shown.length > 0 && (_jsx("div", { className: "fui-assistant__actions", children: shown.map((action, i) => (_jsx(AssistantBarButton, { action: action, menuAlign: "start" }, i))) })), expandable && (_jsx("div", { id: contentId, className: "fui-assistant__content", hidden: !open, children: children }))] }));
}
