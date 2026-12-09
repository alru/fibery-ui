import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// Searchable pickers over a grouped option list with highlight and ↑ ↓ Enter navigation:
// - Combobox: a trigger opens a popover with its own search field (e.g. "Add skill" button, or a PickerButton
//   for a form field);
// - Autocomplete: the page's search field itself suggests options while typing (e.g. pick an exact skill), or, as
//   `variant="input"`, a form field with suggested values (e.g. "apt." for a unit type).
import { forwardRef, useId, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { cx } from "../cx";
import { Input, SearchInput } from "./Form";
import { Highlight, normalizeSearchText, searchTokens } from "./Highlight";
import { useKitTexts } from "./KitLang";
import { Popover, PopoverAnchor, PopoverContent, PopoverTrigger } from "./Overlay";
import { useScrollThumb } from "./ScrollThumb";
const filterOptions = (options, tokens) => options.filter((o) => {
    const haystack = normalizeSearchText(`${o.text} ${o.keywords ?? ""}`);
    return tokens.every((t) => haystack.includes(t));
});
// Active-option state and the ↑ ↓ Enter handler shared by both pickers. Active -1 means no row is chosen yet.
function useOptionNavigation(filtered, pick) {
    const [active, setActive] = useState(0);
    const listId = useId();
    const optionId = (index) => `${listId}-${index}`;
    const moveTo = (index) => {
        setActive(index);
        document.getElementById(optionId(index))?.scrollIntoView({ block: "nearest" });
    };
    /** Returns true when the key was handled. */
    const handleKey = (e) => {
        if (e.key === "ArrowDown" || e.key === "ArrowUp") {
            e.preventDefault();
            if (filtered.length)
                moveTo(e.key === "ArrowDown" ? (active + 1) % filtered.length : (active <= 0 ? filtered.length : active) - 1);
            return true;
        }
        if (e.key === "Enter") {
            e.preventDefault();
            pick(filtered[active]);
            return true;
        }
        return false;
    };
    const inputProps = {
        role: "combobox",
        "aria-controls": listId,
        "aria-activedescendant": filtered.length && active >= 0 ? optionId(active) : undefined,
    };
    return { active, setActive, listId, optionId, handleKey, inputProps };
}
// The thumb runs this far inside the list's top and bottom edges.
const LIST_THUMB_INSET = 2;
function OptionList({ options, tokens, emptyText, separator, nav, onPick, pinnedFrom = options.length, pinnedTop = 0 }) {
    const scroll = useScrollThumb(LIST_THUMB_INSET);
    let lastGroup;
    const row = (option, index) => {
        const caption = option.group !== lastGroup ? option.group : undefined;
        lastGroup = option.group;
        return (_jsxs("div", { role: "presentation", children: [caption && _jsx("div", { className: "fui-menu-label", children: caption }), _jsxs("div", { id: nav.optionId(index), role: "option", "aria-selected": index === nav.active, "data-highlighted": index === nav.active ? "" : undefined, "data-clear": option.value === CLEAR_VALUE ? "" : undefined, className: "fui-menu-item", onMouseMove: () => index !== nav.active && nav.setActive(index), 
                    // Keep focus in the search field so typing and arrow keys keep working.
                    onMouseDown: (e) => e.preventDefault(), onClick: () => onPick(option), children: [option.leading != null && _jsx("span", { className: "fui-menu-item__leading", children: option.leading }), _jsx("span", { className: "fui-menu-item__text", children: _jsx(Highlight, { text: option.text, query: tokens, separator: separator }) })] })] }, option.value));
    };
    const pinned = options.slice(pinnedFrom);
    const top = options.slice(0, pinnedTop);
    // The thumb is placed against the popup (positioned in CSS), so it sits in the popup's edge, not over the rows.
    return (_jsxs("div", { id: nav.listId, role: "listbox", className: "fui-combobox__list", children: [top.length > 0 && (_jsxs("div", { role: "presentation", className: "fui-popup__header", children: [top.map((option, index) => row(option, index)), pinnedFrom > pinnedTop && _jsx("div", { role: "presentation", className: "fui-menu-separator" })] })), _jsxs("div", { ref: scroll.ref, role: "presentation", className: "fui-combobox__scroll fui-scroll", onScroll: scroll.onScroll, children: [options.length === 0 && emptyText && _jsx("div", { className: "fui-combobox__empty", children: emptyText }), options.slice(pinnedTop, pinnedFrom).map((option, index) => row(option, pinnedTop + index))] }), scroll.thumb, pinned.length > 0 && (_jsxs("div", { role: "presentation", className: "fui-popup__footer", children: [pinnedFrom > 0 && _jsx("div", { role: "presentation", className: "fui-menu-separator" }), pinned.map((option, index) => row(option, pinnedFrom + index))] }))] }));
}
// Values of the synthetic "create" and "clear" rows; cannot clash with real option values, which are ids.
const CREATE_VALUE = "\u0000create";
const CLEAR_VALUE = "\u0000clear";
/**
 * Picker with search, groups and ↑ ↓ Enter navigation; optionally creates a new value or clears the field. Closes
 * after a pick. The search field and the clear row stay on top and the create row under the list while the options
 * scroll.
 */
export function Combobox({ options, onSelect, onCreate, createText, onClear, clearText, children, placeholder, emptyText, align = "start", separator, className, }) {
    const t = useKitTexts();
    const [open, setOpen] = useState(false);
    const [query, setQuery] = useState("");
    const tokens = searchTokens(query);
    const typed = query.trim();
    const exists = options.some((o) => normalizeSearchText(o.text) === normalizeSearchText(typed));
    const clearRow = !!onClear && !typed;
    const filtered = [
        ...(clearRow ? [{ value: CLEAR_VALUE, text: clearText ?? t.notSet }] : []),
        ...filterOptions(options, tokens),
        ...(onCreate && typed && !exists ? [{ value: CREATE_VALUE, text: (createText ?? t.create)(typed) }] : []),
    ];
    // The first real option is active, not the clear row: Enter right after opening must not empty the field.
    const firstActive = (empty) => (onClear && empty && options.length ? 1 : 0);
    const close = () => {
        setOpen(false);
        setQuery("");
        nav.setActive(0);
    };
    const pick = (option) => {
        if (!option)
            return;
        if (option.value === CREATE_VALUE)
            onCreate?.(typed);
        else if (option.value === CLEAR_VALUE)
            onClear?.();
        else
            onSelect(option.value);
        close();
    };
    const nav = useOptionNavigation(filtered, pick);
    return (_jsxs(Popover, { open: open, onOpenChange: (next) => {
            if (!next)
                return close();
            nav.setActive(firstActive(true));
            setOpen(true);
        }, children: [_jsx(PopoverTrigger, { asChild: true, children: children }), _jsxs(PopoverContent, { align: align, className: cx("fui-combobox", className), children: [_jsx(SearchInput, { size: "sm", ...nav.inputProps, "aria-expanded": true, placeholder: placeholder ?? t.search, value: query, onChange: (e) => {
                            setQuery(e.target.value);
                            nav.setActive(firstActive(!e.target.value.trim()));
                        }, onKeyDown: nav.handleKey }), _jsx("div", { className: "fui-combobox__list-wrap", children: _jsx(OptionList, { options: filtered, tokens: tokens, emptyText: emptyText ?? t.nothingFound, separator: separator, nav: nav, onPick: pick, 
                            // The create row is an action, not a match: it stays in view under a long list of partial matches.
                            pinnedFrom: filtered[filtered.length - 1]?.value === CREATE_VALUE ? filtered.length - 1 : undefined, pinnedTop: clearRow ? 1 : 0 }) })] })] }));
}
/** Input-styled button that shows a picked value, e.g. a Combobox trigger inside a form Field. */
export const PickerButton = forwardRef(({ children, placeholder, size = "md", invalid, className, ...props }, ref) => {
    const empty = children == null || children === "";
    return (_jsxs("button", { ref: ref, type: "button", "data-size": size, "data-placeholder": empty ? "" : undefined, "aria-invalid": invalid || undefined, className: cx("fui-input fui-select-trigger", className), ...props, children: [_jsx("span", { className: "fui-select-trigger__value", children: empty ? placeholder : children }), _jsx(ChevronDown, {})] }));
});
PickerButton.displayName = "PickerButton";
/**
 * Field that suggests matching options under itself while typing. The popup only shows when there are matches;
 * Escape closes it first, and a second Escape reaches the field's own `onKeyDown`.
 */
export function Autocomplete({ value, onValueChange, options, onSelect, separator, variant = "search", suggestOnFocus = false, onKeyDown, onFocus, onBlur, onClick, className, ...props }) {
    const [focused, setFocused] = useState(false);
    const [dismissed, setDismissed] = useState(false);
    const anchorRef = useRef(null);
    const tokens = searchTokens(value);
    const filtered = tokens.length ? filterOptions(options, tokens) : variant === "input" || suggestOnFocus ? options : [];
    // An input whose value is typed in full needs no suggestion of itself. A search keeps it: picking may mean more
    // than the text (e.g. "exactly this skill").
    const exact = variant === "input" && filtered.length === 1 && normalizeSearchText(filtered[0].text) === normalizeSearchText(value.trim());
    const open = focused && !dismissed && filtered.length > 0 && !exact;
    const Field = variant === "input" ? Input : SearchInput;
    const pick = (option) => {
        if (!option)
            return;
        onSelect(option.value);
        setDismissed(true);
    };
    const nav = useOptionNavigation(filtered, pick);
    // Also on click: a field that keeps focus after Escape gets no new focus event.
    const showAllIfEmpty = () => {
        if (!suggestOnFocus || tokens.length)
            return;
        setDismissed(false);
        nav.setActive(-1);
    };
    return (_jsxs(Popover, { open: open, onOpenChange: (next) => !next && setDismissed(true), children: [_jsx(PopoverAnchor, { asChild: true, children: _jsx("span", { ref: anchorRef, className: cx("fui-autocomplete-anchor", className), children: _jsx(Field, { ...props, ...nav.inputProps, "aria-expanded": open, value: value, onChange: (e) => {
                            onValueChange(e.target.value);
                            setDismissed(false);
                            nav.setActive(suggestOnFocus && !searchTokens(e.target.value).length ? -1 : 0);
                        }, onClick: (e) => {
                            showAllIfEmpty();
                            onClick?.(e);
                        }, onFocus: (e) => {
                            setFocused(true);
                            showAllIfEmpty();
                            onFocus?.(e);
                        }, onBlur: (e) => {
                            setFocused(false);
                            onBlur?.(e);
                        }, onKeyDown: (e) => {
                            if (open && e.key === "Escape") {
                                e.preventDefault();
                                setDismissed(true);
                                return;
                            }
                            if (open && nav.handleKey(e))
                                return;
                            onKeyDown?.(e);
                        } }) }) }), _jsx(PopoverContent, { align: "start", className: "fui-autocomplete", 
                // Focus stays in the field: typing continues while suggestions are shown.
                onOpenAutoFocus: (e) => e.preventDefault(), 
                // A press on the list's scrollbar or a group caption would blur the field, and that closes the list.
                onMouseDown: (e) => e.preventDefault(), 
                // Without this a press on the field closes the list and the click reopens it: a visible flicker.
                onInteractOutside: (e) => {
                    if (suggestOnFocus && anchorRef.current?.contains(e.target))
                        e.preventDefault();
                }, children: _jsx(OptionList, { options: filtered, tokens: tokens, separator: separator, nav: nav, onPick: pick }) })] }));
}
