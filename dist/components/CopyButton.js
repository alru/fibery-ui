import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Copy } from "lucide-react";
import { cx } from "../cx";
import { IconButton } from "./Button";
import { useKitTexts } from "./KitLang";
import { useToast } from "./Toast";
/** Icon button that copies `value` and shows `message` in a toast; clicks don't reach a clickable row around it. */
export function CopyButton({ value, message, "aria-label": ariaLabel, className }) {
    const toast = useToast();
    const t = useKitTexts();
    const copy = (e) => {
        // Rows around it usually open a panel on click; copying must not.
        e.stopPropagation();
        navigator.clipboard.writeText(value).then(() => toast({ message: message ?? t.copied, duration: 2500 }), () => toast({ message: t.copyFailed }));
    };
    return (_jsx(IconButton, { icon: _jsx(Copy, {}), "aria-label": ariaLabel ?? t.copy, className: cx("fui-copy-button", className), onClick: copy, 
        // A row's Enter / Space handler would otherwise swallow the key and open the row instead.
        onKeyDown: (e) => e.stopPropagation() }));
}
/**
 * A value behind a neutral pill with its name: a click copies the value with a toast, or, with `href`, opens the link
 * in a new tab. The value shows on hover. Clicks and keys don't reach a clickable row around it.
 */
export function ValueChip({ label, value, href, icon, message, className }) {
    const toast = useToast();
    const t = useKitTexts();
    const common = {
        className: cx("fui-badge fui-value-chip", className),
        "data-variant": "outline",
        "data-shape": "pill",
        title: value,
        onKeyDown: (e) => e.stopPropagation(),
    };
    if (href) {
        return (_jsxs("a", { ...common, href: href, target: "_blank", rel: "noopener noreferrer", onClick: (e) => e.stopPropagation(), children: [icon, label] }));
    }
    const copy = (e) => {
        e.stopPropagation();
        navigator.clipboard.writeText(value).then(() => toast({ message: message ?? t.copied, duration: 2500 }), () => toast({ message: t.copyFailed }));
    };
    return (_jsxs("button", { ...common, type: "button", "aria-label": `${t.copy}: ${value}`, onClick: copy, children: [icon, label] }));
}
