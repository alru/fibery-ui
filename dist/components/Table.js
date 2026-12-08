import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// Data table in Fibery's style: ringed surface, hairline row separators, muted small header, and its sortable header
// cell (SortHeader).
// Use native <thead>/<tbody>/<tr>/<th>/<td> inside; `data-align="right"` on a cell right-aligns it with tabular digits,
// `data-indent="1" | "2"` on a first cell nests the row under group captions of that depth,
// `data-interactive` on a body <tr> gives it a pointer cursor and a focus ring (add onClick/tabIndex yourself),
// `data-selected` tints the row whose details are open (master–detail with a SidePanel). In a `responsive` table,
// `data-narrow-hide` cells drop out below 720px of the table's width and `data-narrow-only` elements show only then.
import { useRef } from "react";
import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react";
import { cx } from "../cx";
// Text fields inside a table: an inline editor, a search in a cell.
const FIELD = "input, textarea, select, [contenteditable='true']";
const inField = (target) => target instanceof Element && target.closest(FIELD) != null;
// Controls keep their clicks: a button doesn't clear a text selection, so the selection alone can't tell.
const inControl = (target) => target instanceof Element && target.closest("button, a, label, [role='button']") != null;
/**
 * Table on a card-like surface; scrolls horizontally when wider than its container (unless the header sticks).
 * A click that only ends a text selection never reaches a clickable row: a press in a field released outside it (the
 * browser then clicks the row), or a drag that selected text in the cells.
 */
export function Table({ editing, flat, header = "plain", stickyHeader, valign = "middle", density = "compact", responsive, className, ...props }) {
    const sticky = stickyHeader != null && stickyHeader !== false;
    const pressedInField = useRef(false);
    return (_jsx("div", { className: "fui-table-wrap", onMouseDownCapture: (e) => {
            pressedInField.current = inField(e.target);
        }, onClickCapture: (e) => {
            const fromField = pressedInField.current;
            pressedInField.current = false;
            if (inField(e.target) || inControl(e.target))
                return;
            const selection = window.getSelection();
            const selectedHere = !!selection && !selection.isCollapsed && e.currentTarget.contains(selection.anchorNode);
            if (fromField || selectedHere)
                e.stopPropagation();
        }, "data-editing": editing ? "" : undefined, "data-flat": flat ? "" : undefined, "data-header": header === "tinted" ? "tinted" : undefined, "data-sticky": sticky ? "" : undefined, "data-valign": valign === "top" ? "top" : undefined, "data-density": density === "comfortable" ? "comfortable" : undefined, "data-responsive": responsive ? "" : undefined, style: typeof stickyHeader === "number" ? { "--fui-sticky-top": `${stickyHeader}px` } : undefined, children: _jsx("table", { className: cx("fui-table", className), ...props }) }));
}
/**
 * Sortable header cell: renders the `<th>` itself (so it carries `aria-sort`) with a button across the whole cell.
 * The arrow (↑ / ↓, 12px) follows the text on the active column; the others keep its place, so headers never shift
 * when the sort changes, and show a muted ↕ there on hover or focus.
 */
export function SortHeader({ active, dir, onSort, className, children, ...props }) {
    const Arrow = !active ? ArrowUpDown : dir === "asc" ? ArrowUp : ArrowDown;
    return (_jsx("th", { "aria-sort": active ? (dir === "asc" ? "ascending" : "descending") : undefined, className: cx("fui-sort-header", className), ...props, children: _jsxs("button", { type: "button", className: "fui-sort-header__button", onClick: onSort, children: [_jsx("span", { className: "fui-sort-header__text", children: children }), _jsx(Arrow, { className: "fui-sort-header__arrow", "data-active": active ? "" : undefined, "aria-hidden": true })] }) }));
}
/** Caption row that starts a group of body rows, e.g. a category; may carry its own totals. */
export function TableGroupRow({ label, colSpan, level = 1, children }) {
    return (_jsxs("tr", { className: "fui-table__group", "data-level": level, children: [_jsx("th", { colSpan: children ? undefined : colSpan, scope: children ? "row" : "colgroup", children: label }), children] }));
}
