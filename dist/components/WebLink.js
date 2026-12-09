import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// A link to a web page outside the app (a URL field's value): blue with a link icon before it, so it reads apart from
// RelationLink, which leads to another record inside the app. Opens in a new tab.
import { cloneElement, forwardRef, isValidElement } from "react";
import { Link as LinkIcon } from "lucide-react";
import { cx } from "../cx";
/**
 * An external link: link icon, then the text in the accent blue; wraps anywhere (long URLs), underlined on hover (a pill
 * fills instead), opens in a new tab without the opener. Pass the shown text as children, e.g. the URL without its
 * scheme.
 */
export const WebLink = forwardRef(({ shape = "plain", icon, className, children, ...props }, ref) => (_jsxs("a", { ref: ref, target: "_blank", rel: "noopener noreferrer", "data-shape": shape === "pill" ? "pill" : undefined, className: cx("fui-web-link", className), ...props, children: [isValidElement(icon) ? (cloneElement(icon, { className: cx("fui-web-link__icon", icon.props.className), "aria-hidden": true })) : (_jsx(LinkIcon, { className: "fui-web-link__icon", "aria-hidden": true })), "⁠", _jsx("span", { className: "fui-web-link__text", children: children })] })));
WebLink.displayName = "WebLink";
