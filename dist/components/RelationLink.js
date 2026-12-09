import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// A link to another record (a company, a person, a deal): one arrow after the name, the same for every relation,
// says "this leads to another record" (owner's rule). Router-agnostic: `asChild` dresses the app's router link (e.g.
// TanStack's <Link>) instead of rendering an <a>.
import { cloneElement, forwardRef, isValidElement } from "react";
import { Slot } from "@radix-ui/react-slot";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import { cx } from "../cx";
// The word joiner (U+2060) forbids a line break between the name and the arrow, so the arrow wraps with the last word
// and never stands alone on a new line.
// A pill ends with a chevron instead of the arrow (owner, 2026-12-09): inside a capsule it reads as "open".
const content = (name, pill, icon) => {
    const Arrow = pill ? ChevronRight : ArrowUpRight;
    return (_jsxs(_Fragment, { children: [icon && (_jsx("span", { className: "fui-relation-link__icon", "aria-hidden": true, children: icon })), _jsx("span", { className: "fui-relation-link__name", children: name }), "⁠", _jsx(Arrow, { className: "fui-relation-link__arrow", "aria-hidden": true })] }));
};
/**
 * A link to a related record: the name, then a muted arrow on the line of its last word. The name wraps (never "…")
 * and alone gets the hover underline; the color is inherited, so it reads in a muted line too. Anything that stands
 * before the name (a person's avatar) goes outside the link.
 */
export const RelationLink = forwardRef(({ size = "md", shape = "plain", icon, asChild = false, className, children, ...props }, ref) => {
    const dataShape = shape === "pill" ? "pill" : undefined;
    if (asChild && isValidElement(children)) {
        const child = children;
        return (_jsx(Slot, { ref: ref, "data-size": size, "data-shape": dataShape, className: cx("fui-relation-link", className), ...props, children: cloneElement(child, undefined, content(child.props.children, shape === "pill", icon)) }));
    }
    return (_jsx("a", { ref: ref, "data-size": size, "data-shape": dataShape, className: cx("fui-relation-link", className), ...props, children: content(children, shape === "pill", icon) }));
});
RelationLink.displayName = "RelationLink";
