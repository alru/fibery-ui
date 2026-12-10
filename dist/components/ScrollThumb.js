import { jsx as _jsx } from "react/jsx-runtime";
// The kit's quiet scrollbar, shared by the Board's columns and the dropdown lists (menus, selects, pickers). The scroll
// box keeps native scrolling (wheel, touchpad, touch, keys, focus and scrollIntoView, drag-over autoscroll) with its
// native bar hidden (class `fui-scroll`); a separate thumb, absolutely placed beside it, follows the scroll and can be
// dragged. Being outside the scroll box, the thumb never takes width from the content: a list that starts or stops
// scrolling keeps its size. The look (an 8px grab area around a 4px bar) is `.fui-scroll-thumb` in base.css; the
// component places the thumb's right edge with its own CSS.
import { useCallback, useLayoutEffect, useRef } from "react";
import { cx } from "../cx";
const MIN_THUMB = 24;
// A child of the scroll box with this attribute sticks to its bottom (a footer that must stay inside the box, e.g. a
// Radix Select item, which only counts as an item inside the select's viewport): the thumb runs above it, and
// keyboard scrolling keeps the focused row clear of it.
export const PINNED_ATTR = "data-fui-pinned";
// Track (the thumb's run), view (the visible part of the list) and the scroll range of a box. Also keeps the box's
// scroll padding equal to a pinned footer's height, so a row scrolled into view never ends up under the footer.
function measure(box, inset) {
    const pinned = box.querySelector(`:scope > [${PINNED_ATTR}]`);
    const bottom = pinned?.offsetHeight ?? 0;
    const padding = bottom ? `${bottom}px` : "";
    if (box.style.scrollPaddingBottom !== padding)
        box.style.scrollPaddingBottom = padding;
    const view = box.clientHeight - bottom;
    return { track: view - 2 * inset, view, range: box.scrollHeight - box.clientHeight };
}
/**
 * Custom scrollbar for one scroll box. Put `ref` and `onScroll` on the box (plus the `fui-scroll` class), and render
 * `thumb` as a sibling inside a positioned ancestor: it is placed against the box's `offsetTop`. `inset` keeps the
 * thumb this far inside the box's top and bottom edges (clear of rounded corners); a fixed number per call site.
 * While the thumb is shown the box carries `data-scrolls`, so CSS can make room for the thumb only then.
 */
export function useScrollThumb(inset, thumbClassName) {
    const boxRef = useRef(null);
    const thumbRef = useRef(null);
    const observerRef = useRef(undefined);
    // Straight to the DOM: it runs on every scroll frame. Reads refs only, so a stable function is never stale.
    const sync = useCallback(() => {
        const box = boxRef.current;
        const thumb = thumbRef.current;
        if (!box || !thumb)
            return;
        const { track, view, range } = measure(box, inset);
        const shown = range > 1 && track > MIN_THUMB;
        if (box.hasAttribute("data-scrolls") !== shown)
            box.toggleAttribute("data-scrolls", shown);
        if (!shown) {
            thumb.hidden = true;
            return;
        }
        const size = Math.max(MIN_THUMB, Math.round((track * view) / (view + range)));
        const offset = Math.round(((track - size) * box.scrollTop) / range);
        thumb.hidden = false;
        thumb.style.top = `${box.offsetTop + inset + offset}px`;
        thumb.style.height = `${size}px`;
    }, []);
    // A callback ref: in a popup the box mounts on opening, long after the component holding the hook.
    const ref = useCallback((box) => {
        const previous = boxRef.current;
        if (previous && previous !== box)
            observerRef.current?.unobserve(previous);
        boxRef.current = box;
        if (box)
            observerRef.current?.observe(box);
    }, []);
    // A resize changes the scroll height and the view; the observer also reports a box as soon as it is observed, by
    // when the thumb is in the DOM too.
    useLayoutEffect(() => {
        const observer = new ResizeObserver(sync);
        observerRef.current = observer;
        if (boxRef.current)
            observer.observe(boxRef.current);
        return () => {
            observer.disconnect();
            observerRef.current = undefined;
        };
    }, [sync]);
    // Rows added or removed change the scroll height without resizing the box.
    useLayoutEffect(sync);
    const dragThumb = (e) => {
        const box = boxRef.current;
        if (!box || e.button !== 0)
            return;
        e.preventDefault(); // no text selection, and the Board's pan (a mousedown) doesn't start
        const thumb = e.currentTarget;
        const startY = e.clientY;
        const startTop = box.scrollTop;
        const { track, range } = measure(box, inset);
        const perPixel = range / Math.max(1, track - thumb.offsetHeight);
        thumb.setPointerCapture(e.pointerId);
        thumb.setAttribute("data-dragging", "");
        const move = (m) => {
            box.scrollTop = startTop + (m.clientY - startY) * perPixel;
        };
        const end = () => {
            thumb.removeAttribute("data-dragging");
            thumb.removeEventListener("pointermove", move);
            thumb.removeEventListener("pointerup", end);
            thumb.removeEventListener("pointercancel", end);
        };
        thumb.addEventListener("pointermove", move);
        thumb.addEventListener("pointerup", end);
        thumb.addEventListener("pointercancel", end);
    };
    const thumb = (_jsx("div", { ref: thumbRef, className: cx("fui-scroll-thumb", thumbClassName), "aria-hidden": true, onPointerDown: dragThumb, 
        // A press on the thumb keeps focus where it is (a picker's search field, a menu's row), as a native bar does.
        onMouseDown: (e) => e.preventDefault() }));
    return { ref, onScroll: sync, thumb };
}
