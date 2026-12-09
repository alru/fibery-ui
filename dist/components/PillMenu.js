import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { ChevronDown } from "lucide-react";
import { cx } from "../cx";
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from "./Overlay";
/**
 * Pill + a 20px round button (24px in a card's field, the height of the pill there) with a grey ring and a chevron;
 * the button fills on hover and while the menu is open.
 */
export function PillMenu({ children, label, menu, align = "start", disabled, className }) {
    return (_jsxs("span", { className: cx("fui-pill-menu", className), children: [children, _jsxs(DropdownMenu, { children: [_jsx(DropdownMenuTrigger, { asChild: true, disabled: disabled, children: _jsx("button", { type: "button", className: "fui-pill-menu__button", "aria-label": label, children: _jsx(ChevronDown, { "aria-hidden": true }) }) }), _jsx(DropdownMenuContent, { align: align, children: menu })] })] }));
}
