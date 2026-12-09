import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// A value pill that can be switched in place: the pill exactly as it reads elsewhere, then a round grey-ringed button
// with a chevron that opens a menu of other values (a status, a stage). The pill itself is not the trigger, so its
// hint "?" keeps working and the value looks the same for those who can and can't change it.
// The round button is also exported alone (CircleButton) for other actions on a pill, e.g. "move to another company".
import { forwardRef } from "react";
import { ChevronDown } from "lucide-react";
import { cx } from "../cx";
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from "./Overlay";
/**
 * The round grey-ringed icon button that follows a pill: 20px (24px in a card's field, the height of the pill there),
 * fills on hover and while its menu is open. Forwards its ref, so it works inside Tooltip and as an `asChild` trigger.
 */
export const CircleButton = forwardRef(({ type = "button", className, ...props }, ref) => (_jsx("button", { ref: ref, type: type, className: cx("fui-circle-button", className), ...props })));
CircleButton.displayName = "CircleButton";
/** Pill + a CircleButton with a chevron that opens the menu. */
export function PillMenu({ children, label, menu, align = "start", disabled, className }) {
    return (_jsxs("span", { className: cx("fui-pill-menu", className), children: [children, _jsxs(DropdownMenu, { children: [_jsx(DropdownMenuTrigger, { asChild: true, disabled: disabled, children: _jsx(CircleButton, { "aria-label": label, children: _jsx(ChevronDown, { "aria-hidden": true }) }) }), _jsx(DropdownMenuContent, { align: align, children: menu })] })] }));
}
