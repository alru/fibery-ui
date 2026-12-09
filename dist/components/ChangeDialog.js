import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { ArrowRight } from "lucide-react";
import { cx } from "../cx";
import { Button } from "./Button";
import { Field } from "./Form";
import { useKitTexts } from "./KitLang";
import { Dialog, DialogContent, DialogFooter } from "./Overlay";
/** One field of a change dialog as "label: was → becomes", aligned with the dialog's `layout="side"` fields. */
export function ChangeRow({ label, from, children, className, ...field }) {
    const t = useKitTexts();
    return (_jsx(Field, { layout: "side", label: label, className: className, ...field, children: _jsxs("div", { className: "fui-change-row", children: [_jsx("span", { className: "fui-change-row__from", children: from ?? "—" }), _jsx("span", { className: "fui-visually-hidden", children: t.changesTo }), _jsx(ArrowRight, { className: "fui-change-row__arrow", "aria-hidden": true }), _jsx("div", { className: "fui-change-row__to", children: children })] }) }));
}
/** What else a change does, one short line each, right before the dialog's buttons. */
export function Consequences({ items, title, className }) {
    const t = useKitTexts();
    const shown = items.filter((item) => !!item);
    if (shown.length === 0)
        return null;
    return (_jsxs("section", { className: cx("fui-consequences", className), children: [_jsx("p", { className: "fui-consequences__title", children: title ?? t.consequences }), _jsx("ul", { className: "fui-consequences__list", children: shown.map((item, i) => (_jsxs("li", { className: "fui-consequences__item", "data-tone": item.tone === "warning" ? "warning" : undefined, children: [_jsx("span", { className: "fui-consequences__mark", "aria-hidden": true }), _jsx("span", { className: "fui-consequences__text", children: item.text }), item.action && _jsx("span", { className: "fui-consequences__action", children: item.action })] }, i))) })] }));
}
/**
 * A dialog that changes a record, always open while mounted: anchored at the top (a block opening below never moves
 * the title), the record line, the body, and the footer — the secondary button, then the primary of a steady width.
 * Ctrl+Enter (⌘+Enter) presses the primary from anywhere in it.
 */
export function ChangeDialog({ title, record, children, submitLabel, submitLabels, onSubmit, submitDisabled, destructive, cancelLabel, onClose, busy, size = "md", ...content }) {
    const t = useKitTexts();
    const submit = () => {
        if (!busy && !submitDisabled)
            onSubmit();
    };
    // A key a control handled itself (a picker choosing a row) is left to it.
    const onKeyDown = (event) => {
        if (event.key !== "Enter" || !(event.ctrlKey || event.metaKey) || event.defaultPrevented)
            return;
        event.preventDefault();
        submit();
    };
    return (_jsx(Dialog, { open: true, onOpenChange: (open) => !open && !busy && onClose(), children: _jsxs(DialogContent, { title: title, record: record, size: size, anchor: "top", closeButton: !busy, onKeyDown: onKeyDown, ...content, children: [_jsx("fieldset", { disabled: busy, className: "fui-change-dialog__body", children: children }), _jsxs(DialogFooter, { children: [_jsx(Button, { variant: "ghost", onClick: onClose, disabled: busy, children: cancelLabel ?? t.cancel }), _jsx(Button, { variant: destructive ? "destructive" : "primary", onClick: submit, loading: busy, disabled: submitDisabled, widthOf: submitLabels, title: "Ctrl+Enter", children: submitLabel })] })] }) }));
}
