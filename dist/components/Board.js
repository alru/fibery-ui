import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// Kanban board: columns of cards by status, cards dragged between columns with native HTML5 drag and drop (no
// dependencies). The app owns the data: a drop only reports onMove, the app moves the card (and puts it back if the
// write is refused). Columns may start folded into a narrow strip (a queue nobody works from the board), and with
// `foldable` any column can be folded by the user. With `persistKey` the folds are remembered between visits.
// Columns end at the bottom of the window and scroll their cards inside (as on Trello, Jira, GitHub Projects), so the
// board's sideways scrollbar and the column headers stay in view; a board wider than its box is also panned by
// dragging its empty space with the mouse. A column's scrollbar is drawn by the board (ColumnCards): the native one
// lives inside its scroll box, and the owner wanted it outside the rounded window the cards are cut by.
import { useId, useLayoutEffect, useRef, useState, } from "react";
import { FoldHorizontal } from "lucide-react";
import { cx } from "../cx";
import { Button, IconButton } from "./Button";
import { useKitTexts } from "./KitLang";
import { persistentStorageKey, usePersistentState } from "./PersistentState";
const isFolds = (v) => typeof v === "object" && v !== null && !Array.isArray(v) && Object.values(v).every((x) => typeof x === "boolean");
const foldsKey = (persistKey) => `board.${persistKey}`;
/**
 * Saves a column of the board with this `persistKey` as open (or folded), for a link from another screen that should
 * land on it unfolded, e.g. "Open on the board" for a queue that starts folded. Call it before navigating there.
 */
export function setBoardColumnOpen(persistKey, columnId, open) {
    try {
        const key = persistentStorageKey(window.location.pathname, foldsKey(persistKey));
        const raw = window.localStorage.getItem(key);
        const saved = raw == null ? {} : JSON.parse(raw);
        window.localStorage.setItem(key, JSON.stringify({ ...(isFolds(saved) ? saved : {}), [columnId]: open }));
    }
    catch {
        // Storage blocked or a broken value: the board opens in its starting state.
    }
}
// Room left under the board: the bottom padding of the kit's Page (20px; 16px on narrow pages just leaves 4px more).
const BOTTOM_GAP = 20;
// Below this a column would show hardly a card; the page scrolls instead.
const MIN_COLUMN_HEIGHT = 240;
// A press on these does its own thing (open, drag a card, a button), never pans the board.
const PAN_SKIP = ".fui-board__card, .fui-board__thumb, button, a, input, textarea, select, label, [role='button'], [contenteditable='true']";
// The thumb runs this far inside the list's top and bottom, clear of the window's rounded corners.
const THUMB_INSET = 6;
const MIN_THUMB = 24;
/**
 * A column's card list with its own scrollbar thumb beside it, outside the list's rounded clip window. The list keeps
 * native scrolling (wheel, touchpad, keys, drag-over autoscroll) with the native bar hidden; the thumb follows it and
 * can be dragged.
 */
function ColumnCards({ children }) {
    const listRef = useRef(null);
    const thumbRef = useRef(null);
    // Straight to the DOM: it runs on every scroll frame.
    const sync = () => {
        const list = listRef.current;
        const thumb = thumbRef.current;
        if (!list || !thumb)
            return;
        const { scrollHeight, clientHeight, scrollTop } = list;
        const track = clientHeight - 2 * THUMB_INSET;
        if (scrollHeight <= clientHeight + 1 || track <= MIN_THUMB) {
            thumb.hidden = true;
            return;
        }
        const size = Math.max(MIN_THUMB, Math.round((track * clientHeight) / scrollHeight));
        const offset = Math.round(((track - size) * scrollTop) / (scrollHeight - clientHeight));
        thumb.hidden = false;
        thumb.style.top = `${list.offsetTop + THUMB_INSET + offset}px`;
        thumb.style.height = `${size}px`;
    };
    // Cards added or removed change the scroll height without resizing the list; a resize changes both.
    useLayoutEffect(sync);
    useLayoutEffect(() => {
        const list = listRef.current;
        if (!list)
            return;
        const observer = new ResizeObserver(sync);
        observer.observe(list);
        return () => observer.disconnect();
    }, []);
    const dragThumb = (e) => {
        const list = listRef.current;
        if (!list || e.button !== 0)
            return;
        e.preventDefault(); // also keeps the board's pan (a mousedown) from starting
        const thumb = e.currentTarget;
        const startY = e.clientY;
        const startTop = list.scrollTop;
        const free = list.clientHeight - 2 * THUMB_INSET - thumb.offsetHeight;
        const perPixel = (list.scrollHeight - list.clientHeight) / Math.max(1, free);
        thumb.setPointerCapture(e.pointerId);
        thumb.setAttribute("data-dragging", "");
        const move = (m) => {
            list.scrollTop = startTop + (m.clientY - startY) * perPixel;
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
    return (_jsxs(_Fragment, { children: [_jsx("ul", { ref: listRef, className: "fui-board__cards", onScroll: sync, children: children }), _jsx("div", { ref: thumbRef, className: "fui-board__thumb", "aria-hidden": true, onPointerDown: dragThumb })] }));
}
// Caps the columns at the window's bottom edge and marks a board wider than its box as pannable. Written straight to
// the DOM: it runs on every resize, and React doesn't own these attributes, so re-renders keep them.
function fitBoard(board) {
    const tallest = Math.max(0, ...Array.from(board.children, (c) => c.offsetHeight));
    // Padding and the sideways scrollbar: what the board adds around its columns.
    const chrome = board.offsetHeight - tallest;
    const top = board.getBoundingClientRect().top + window.scrollY;
    const height = `${Math.max(MIN_COLUMN_HEIGHT, Math.floor(window.innerHeight - top - BOTTOM_GAP - chrome))}px`;
    if (board.style.getPropertyValue("--fui-board-height") !== height)
        board.style.setProperty("--fui-board-height", height);
    board.toggleAttribute("data-pannable", board.scrollWidth > board.clientWidth + 1);
}
/**
 * Columns side by side (248px each, `--fui-board-column` to change), as tall as the tallest one but never past the
 * window's bottom edge (at least 240px): a longer column scrolls its cards under its header. The board scrolls sideways
 * inside itself when the columns don't fit, the page doesn't; then the board's empty space (not a card or a button)
 * shows a grab cursor and pans it when dragged with the mouse. Meant as the last thing on the page. Column header:
 * title, count (tabular), `aside` on the right, `note` under it. Drag a card onto another column to move it; the
 * column under it gets a focus-colored ring. Keyboard and touch users need the same move elsewhere, e.g. in the card's
 * menu.
 */
export function Board({ columns, cardId, renderCard, onMove, canDrag, limit = 50, onMore, moreLabel, foldable, persistKey, "aria-label": label, className, }) {
    const t = useKitTexts();
    const baseId = useId();
    // Both hooks always run (hooks can't be conditional); persistKey picks the one in use.
    const [memoryFolds, setMemoryFolds] = useState({});
    const [savedFolds, setSavedFolds] = usePersistentState(foldsKey(persistKey ?? ""), {}, isFolds);
    const [folds, setFolds] = persistKey ? [savedFolds, setSavedFolds] : [memoryFolds, setMemoryFolds];
    const [showAll, setShowAll] = useState(new Set());
    const [drag, setDrag] = useState(null);
    const [over, setOver] = useState(null);
    const toggle = (set, id, on) => {
        const next = new Set(set);
        if (on)
            next.add(id);
        else
            next.delete(id);
        return next;
    };
    const isOpen = (column) => column.open ?? folds[column.id] ?? column.collapsed !== true;
    const open = (column, on) => {
        column.onOpenChange?.(on);
        if (column.open === undefined)
            setFolds((f) => ({ ...f, [column.id]: on }));
    };
    const endDrag = () => {
        setDrag(null);
        setOver(null);
    };
    const boardRef = useRef(null);
    // Window and layout changes (a callout above, the side panel opening); the effect below covers changes of the
    // board's own content (cards, folds), which may not resize it.
    useLayoutEffect(() => {
        const board = boardRef.current;
        if (!board)
            return;
        const fit = () => fitBoard(board);
        const observer = new ResizeObserver(fit);
        observer.observe(board);
        observer.observe(document.body);
        window.addEventListener("resize", fit);
        return () => {
            observer.disconnect();
            window.removeEventListener("resize", fit);
        };
    }, []);
    useLayoutEffect(() => {
        if (boardRef.current)
            fitBoard(boardRef.current);
    });
    const startPan = (e) => {
        const board = e.currentTarget;
        const target = e.target;
        if (e.button !== 0 || !board.hasAttribute("data-pannable") || target.closest(PAN_SKIP))
            return;
        // A press on a scrollbar (the board's or a column's) lands on its element, beyond the element's client box.
        if (e.nativeEvent.offsetX >= target.clientWidth || e.nativeEvent.offsetY >= target.clientHeight)
            return;
        e.preventDefault(); // no text selection while panning
        const startX = e.clientX;
        const startLeft = board.scrollLeft;
        board.setAttribute("data-panning", "");
        const move = (m) => {
            board.scrollLeft = startLeft - (m.clientX - startX);
        };
        const end = () => {
            board.removeAttribute("data-panning");
            window.removeEventListener("mousemove", move);
            window.removeEventListener("mouseup", end);
        };
        window.addEventListener("mousemove", move);
        window.addEventListener("mouseup", end);
    };
    return (_jsx("div", { ref: boardRef, className: cx("fui-board", className), role: "group", "aria-label": label, onMouseDown: startPan, children: columns.map((column, index) => {
            const folded = !isOpen(column);
            const count = column.count ?? column.cards.length;
            // By position: a column id may hold spaces, and aria-labelledby splits on them.
            const titleId = `${baseId}-column-${index}`;
            const accepts = drag != null && drag.fromId !== column.id;
            const dropProps = {
                onDragOver: (e) => {
                    if (!accepts)
                        return;
                    e.preventDefault();
                    e.dataTransfer.dropEffect = "move";
                    if (over !== column.id)
                        setOver(column.id);
                    if (folded)
                        open(column, true);
                },
                onDragLeave: (e) => {
                    // Moving onto a child also fires dragleave on the column: only leaving the column itself counts.
                    if (e.currentTarget.contains(e.relatedTarget))
                        return;
                    setOver((o) => (o === column.id ? null : o));
                },
                onDrop: (e) => {
                    if (!drag || drag.fromId === column.id)
                        return;
                    e.preventDefault();
                    onMove?.(drag.cardId, drag.fromId, column.id);
                    endDrag();
                },
            };
            if (folded) {
                return (_jsx("section", { className: "fui-board__column", "data-collapsed": "", "data-drop-target": over === column.id ? "" : undefined, "aria-labelledby": titleId, ...dropProps, children: _jsxs("button", { type: "button", className: "fui-board__strip", "aria-expanded": false, title: t.expandColumn, onClick: () => open(column, true), children: [_jsx("span", { className: "fui-board__count", children: count }), _jsx("span", { id: titleId, className: "fui-board__strip-title", children: column.foldedTitle ?? column.title })] }) }, column.id));
            }
            const all = showAll.has(column.id);
            const shown = all ? column.cards : column.cards.slice(0, limit);
            const hidden = column.cards.length - shown.length;
            return (_jsxs("section", { className: "fui-board__column", "data-drop-target": over === column.id ? "" : undefined, "aria-labelledby": titleId, ...dropProps, children: [_jsxs("header", { className: "fui-board__header", children: [_jsxs("div", { className: "fui-board__heading", children: [_jsxs("h3", { id: titleId, className: "fui-board__title", children: [column.title, _jsx("span", { className: "fui-board__count", children: count })] }), column.aside != null && _jsx("span", { className: "fui-board__aside", children: column.aside }), (column.collapsed || foldable) && (_jsx(IconButton, { icon: _jsx(FoldHorizontal, {}), "aria-label": t.collapseColumn, size: "sm", className: "fui-board__fold", onClick: () => open(column, false) }))] }), column.note != null && _jsx("div", { className: "fui-board__note", children: column.note })] }), _jsxs(ColumnCards, { children: [shown.map((card) => {
                                const id = cardId(card);
                                const draggable = onMove != null && (canDrag?.(id) ?? true);
                                return (_jsx("li", { className: "fui-board__card", draggable: draggable, "data-dragging": drag?.cardId === id ? "" : undefined, onDragStart: draggable
                                        ? (e) => {
                                            e.dataTransfer.effectAllowed = "move";
                                            // Firefox starts a drag only with some data set.
                                            e.dataTransfer.setData("text/plain", id);
                                            setDrag({ cardId: id, fromId: column.id });
                                        }
                                        : undefined, onDragEnd: draggable ? endDrag : undefined, children: renderCard(card, column.id) }, id));
                            }), column.cards.length === 0 && _jsx("li", { className: "fui-board__empty", children: column.empty ?? t.empty })] }), hidden > 0 && (_jsx("div", { className: "fui-board__more", children: _jsx(Button, { variant: "ghost", size: "sm", onClick: () => (onMore ? onMore(column.id) : setShowAll((s) => toggle(s, column.id, true))), children: moreLabel ? moreLabel(hidden) : t.moreCount(hidden) }) }))] }, column.id));
        }) }));
}
