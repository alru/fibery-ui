import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// Metric card of a stats page: a number with what it counts and how, and how it moved against the previous period.
import { useId } from "react";
import { ArrowDown, ArrowUp, CircleHelp } from "lucide-react";
import { cx } from "../cx";
import { formatDelta } from "../metrics";
import { Skeleton } from "./States";
import { Tooltip } from "./Overlay";
import { useKitTexts } from "./KitLang";
/**
 * A flat sheet (like `Card variant="flat"`): the number in 24px monospace digits, the label, its definition, and the
 * comparison line pinned to the bottom, so cards in a row line up. The change follows its arrow without a sign, both
 * green or red by `better` — by whether the move is good, not by its sign: growth of lost deals is bad.
 */
export function MetricCard({ value, label, definition, definitionAs = "line", compare, note, onClick, loading, className, }) {
    const t = useKitTexts();
    const id = useId();
    const Arrow = compare && compare.delta > 0 ? ArrowUp : compare && compare.delta < 0 ? ArrowDown : null;
    const good = compare && compare.delta !== 0 && Number.isFinite(compare.delta) ? (compare.delta > 0) === ((compare.better ?? "up") === "up") : null;
    return (_jsxs("div", { className: cx("fui-metric", className), "data-interactive": onClick ? "" : undefined, children: [onClick && (_jsx("button", { type: "button", className: "fui-metric__hit", "aria-labelledby": `${id}-value ${id}-label`, "aria-describedby": [definitionAs === "line" && `${id}-definition`, compare && `${id}-compare`].filter(Boolean).join(" ") || undefined, onClick: onClick })), _jsx("span", { id: `${id}-value`, className: "fui-metric__value", children: loading ? _jsx(Skeleton, { className: "fui-metric__skeleton" }) : value }), definitionAs === "hint" ? (_jsxs("span", { id: `${id}-label`, className: "fui-metric__label", children: [label, _jsx("span", { className: "fui-visually-hidden", children: definition }), _jsx(Tooltip, { content: definition, children: _jsx("span", { className: "fui-metric__hint", "aria-hidden": true, children: _jsx(CircleHelp, {}) }) })] })) : (_jsxs(_Fragment, { children: [_jsx("span", { id: `${id}-label`, className: "fui-metric__label", children: label }), _jsx("span", { id: `${id}-definition`, className: "fui-metric__definition", children: definition })] })), note != null && _jsx("span", { className: "fui-metric__note", children: note }), compare !== undefined && (_jsx("span", { id: `${id}-compare`, className: "fui-metric__compare", children: compare && !loading && (_jsxs(_Fragment, { children: [t.was, " ", compare.prev, " \u00B7", _jsxs("span", { className: "fui-metric__delta", "data-trend": good === null ? undefined : good ? "good" : "bad", children: [Arrow && _jsx(Arrow, { "aria-hidden": true }), _jsx("span", { "aria-hidden": true, children: formatDelta(compare.delta, compare.format, compare.unit, false) }), _jsx("span", { className: "fui-visually-hidden", children: formatDelta(compare.delta, compare.format, compare.unit) })] })] })) }))] }));
}
