import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cx } from "../cx";
import { CopyButton } from "./CopyButton";
/**
 * Outline capsule for a card's value, the size of the other pills there (24px, 14px text): icon, value (wraps
 * anywhere), copy button (always shown, muted; its round fill and full color on hover).
 */
export function ValuePill({ icon, children, copy, copyMessage, className }) {
    return (_jsxs("span", { "data-copy": copy ? "" : undefined, className: cx("fui-value-pill", className), children: [icon && (_jsx("span", { className: "fui-value-pill__icon", "aria-hidden": true, children: icon })), _jsx("span", { className: "fui-value-pill__value", children: children }), copy && _jsx(CopyButton, { value: copy, message: copyMessage })] }));
}
