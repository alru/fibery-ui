// Searchable pickers over a grouped option list with highlight and ↑ ↓ Enter navigation:
// - Combobox: a trigger opens a popover with its own search field (e.g. "Add skill" button, or a PickerButton
//   for a form field);
// - Autocomplete: the page's search field itself suggests options while typing (e.g. pick an exact skill), or, as
//   `variant="input"`, a form field with suggested values (e.g. "apt." for a unit type).
import {forwardRef, useId, useRef, useState, type ButtonHTMLAttributes, type KeyboardEvent, type ReactElement, type ReactNode} from "react";
import {ChevronDown} from "lucide-react";
import {cx} from "../cx";
import {Input, SearchInput, type InputProps} from "./Form";
import {Highlight, normalizeSearchText, searchTokens} from "./Highlight";
import {useKitTexts} from "./KitLang";
import {Popover, PopoverAnchor, PopoverContent, PopoverTrigger} from "./Overlay";
import {useScrollThumb} from "./ScrollThumb";

export type ComboboxOption = {
  value: string;
  /** Shown in the list and searched; matches are highlighted. */
  text: string;
  /** Extra searchable text that is not shown, e.g. the group name. */
  keywords?: string;
  /** Options with the same group are listed under one caption, in order of first appearance. */
  group?: string;
  /** Drawn before the text in the list and not searched, e.g. an Avatar or a status dot. */
  leading?: ReactNode;
};

const filterOptions = (options: ComboboxOption[], tokens: string[]) =>
  options.filter((o) => {
    const haystack = normalizeSearchText(`${o.text} ${o.keywords ?? ""}`);
    return tokens.every((t) => haystack.includes(t));
  });

// Active-option state and the ↑ ↓ Enter handler shared by both pickers. Active -1 means no row is chosen yet.
function useOptionNavigation(filtered: ComboboxOption[], pick: (option: ComboboxOption | undefined) => void) {
  const [active, setActive] = useState(0);
  const listId = useId();
  const optionId = (index: number) => `${listId}-${index}`;
  const moveTo = (index: number) => {
    setActive(index);
    document.getElementById(optionId(index))?.scrollIntoView({block: "nearest"});
  };
  /** Returns true when the key was handled. */
  const handleKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (filtered.length) moveTo(e.key === "ArrowDown" ? (active + 1) % filtered.length : (active <= 0 ? filtered.length : active) - 1);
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
  return {active, setActive, listId, optionId, handleKey, inputProps};
}

type OptionListProps = {
  options: ComboboxOption[];
  tokens: string[];
  emptyText?: string;
  separator?: string;
  nav: ReturnType<typeof useOptionNavigation>;
  onPick: (option: ComboboxOption) => void;
  /** Options from this index on are pinned under the scrolling list, always in view (the Combobox's create row). */
  pinnedFrom?: number;
  /** This many first options are pinned over the scrolling list, always in view (the Combobox's clear row). */
  pinnedTop?: number;
};

// The thumb runs this far inside the list's top and bottom edges.
const LIST_THUMB_INSET = 2;

function OptionList({options, tokens, emptyText, separator, nav, onPick, pinnedFrom = options.length, pinnedTop = 0}: OptionListProps) {
  const scroll = useScrollThumb<HTMLDivElement>(LIST_THUMB_INSET);
  let lastGroup: string | undefined;
  const row = (option: ComboboxOption, index: number) => {
    const caption = option.group !== lastGroup ? option.group : undefined;
    lastGroup = option.group;
    return (
      <div key={option.value} role="presentation">
        {caption && <div className="fui-menu-label">{caption}</div>}
        <div
          id={nav.optionId(index)}
          role="option"
          aria-selected={index === nav.active}
          data-highlighted={index === nav.active ? "" : undefined}
          data-clear={option.value === CLEAR_VALUE ? "" : undefined}
          className="fui-menu-item"
          onMouseMove={() => index !== nav.active && nav.setActive(index)}
          // Keep focus in the search field so typing and arrow keys keep working.
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => onPick(option)}
        >
          {option.leading != null && <span className="fui-menu-item__leading">{option.leading}</span>}
          <span className="fui-menu-item__text">
            <Highlight text={option.text} query={tokens} separator={separator} />
          </span>
        </div>
      </div>
    );
  };
  const pinned = options.slice(pinnedFrom);
  const top = options.slice(0, pinnedTop);
  // The thumb is placed against the popup (positioned in CSS), so it sits in the popup's edge, not over the rows.
  return (
    <div id={nav.listId} role="listbox" className="fui-combobox__list">
      {top.length > 0 && (
        <div role="presentation" className="fui-popup__header">
          {top.map((option, index) => row(option, index))}
          {pinnedFrom > pinnedTop && <div role="presentation" className="fui-menu-separator" />}
        </div>
      )}
      <div ref={scroll.ref} role="presentation" className="fui-combobox__scroll fui-scroll" onScroll={scroll.onScroll}>
        {options.length === 0 && emptyText && <div className="fui-combobox__empty">{emptyText}</div>}
        {options.slice(pinnedTop, pinnedFrom).map((option, index) => row(option, pinnedTop + index))}
      </div>
      {scroll.thumb}
      {pinned.length > 0 && (
        <div role="presentation" className="fui-popup__footer">
          {pinnedFrom > 0 && <div role="presentation" className="fui-menu-separator" />}
          {pinned.map((option, index) => row(option, pinnedFrom + index))}
        </div>
      )}
    </div>
  );
}

// Values of the synthetic "create" and "clear" rows; cannot clash with real option values, which are ids.
const CREATE_VALUE = "\u0000create";
const CLEAR_VALUE = "\u0000clear";

export type ComboboxProps = {
  options: ComboboxOption[];
  onSelect: (value: string) => void;
  /**
   * Adds a last row «Создать «…»» / "Create “…”" while the search text matches no option exactly; called with the
   * trimmed text.
   * The caller creates the value and selects it.
   */
  onCreate?: (text: string) => void;
  /** Text of the create row; «Создать «text»» / "Create “text”" by default. */
  createText?: (text: string) => string;
  /**
   * Adds a first row, muted and pinned over the list, that empties the field (an optional one that has a value): «Не
   * задано» / "Not set" by default, like a Select's empty choice. Shown while nothing is typed.
   */
  onClear?: () => void;
  /** Text of the clear row. */
  clearText?: string;
  /** Trigger element (e.g. a Button); must accept a ref. */
  children: ReactElement;
  /** Search field placeholder; «Поиск…» / "Search…" by default. */
  placeholder?: string;
  /** Text of an empty result; «Ничего не найдено» / "Nothing found" by default. */
  emptyText?: string;
  align?: "start" | "center" | "end";
  /** Path separator in option texts, drawn small and muted (see Highlight). */
  separator?: string;
  /** Classes for the popup, e.g. to change its 320px width. */
  className?: string;
};

/**
 * Picker with search, groups and ↑ ↓ Enter navigation; optionally creates a new value or clears the field. Closes
 * after a pick. The search field and the clear row stay on top and the create row under the list while the options
 * scroll.
 */
export function Combobox({
  options,
  onSelect,
  onCreate,
  createText,
  onClear,
  clearText,
  children,
  placeholder,
  emptyText,
  align = "start",
  separator,
  className,
}: ComboboxProps) {
  const t = useKitTexts();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const tokens = searchTokens(query);
  const typed = query.trim();
  const exists = options.some((o) => normalizeSearchText(o.text) === normalizeSearchText(typed));
  const clearRow = !!onClear && !typed;
  const filtered = [
    ...(clearRow ? [{value: CLEAR_VALUE, text: clearText ?? t.notSet}] : []),
    ...filterOptions(options, tokens),
    ...(onCreate && typed && !exists ? [{value: CREATE_VALUE, text: (createText ?? t.create)(typed)}] : []),
  ];
  // The first real option is active, not the clear row: Enter right after opening must not empty the field.
  const firstActive = (empty: boolean) => (onClear && empty && options.length ? 1 : 0);

  const close = () => {
    setOpen(false);
    setQuery("");
    nav.setActive(0);
  };
  const pick = (option: ComboboxOption | undefined) => {
    if (!option) return;
    if (option.value === CREATE_VALUE) onCreate?.(typed);
    else if (option.value === CLEAR_VALUE) onClear?.();
    else onSelect(option.value);
    close();
  };
  const nav = useOptionNavigation(filtered, pick);

  return (
    <Popover
      open={open}
      onOpenChange={(next) => {
        if (!next) return close();
        nav.setActive(firstActive(true));
        setOpen(true);
      }}
    >
      <PopoverTrigger asChild>{children}</PopoverTrigger>
      <PopoverContent align={align} className={cx("fui-combobox", className)}>
        <SearchInput
          size="sm"
          {...nav.inputProps}
          aria-expanded
          placeholder={placeholder ?? t.search}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            nav.setActive(firstActive(!e.target.value.trim()));
          }}
          onKeyDown={nav.handleKey}
        />
        <div className="fui-combobox__list-wrap">
          <OptionList
            options={filtered}
            tokens={tokens}
            emptyText={emptyText ?? t.nothingFound}
            separator={separator}
            nav={nav}
            onPick={pick}
            // The create row is an action, not a match: it stays in view under a long list of partial matches.
            pinnedFrom={filtered[filtered.length - 1]?.value === CREATE_VALUE ? filtered.length - 1 : undefined}
            pinnedTop={clearRow ? 1 : 0}
          />
        </div>
      </PopoverContent>
    </Popover>
  );
}

export type PickerButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> & {
  /** Current value; `placeholder` is shown while it is empty. */
  children?: ReactNode;
  placeholder?: ReactNode;
  size?: "sm" | "md";
  invalid?: boolean;
};

/** Input-styled button that shows a picked value, e.g. a Combobox trigger inside a form Field. */
export const PickerButton = forwardRef<HTMLButtonElement, PickerButtonProps>(
  ({children, placeholder, size = "md", invalid, className, ...props}, ref) => {
    const empty = children == null || children === "";
    return (
      <button
        ref={ref}
        type="button"
        data-size={size}
        data-placeholder={empty ? "" : undefined}
        aria-invalid={invalid || undefined}
        className={cx("fui-input fui-select-trigger", className)}
        {...props}
      >
        <span className="fui-select-trigger__value">{empty ? placeholder : children}</span>
        <ChevronDown />
      </button>
    );
  },
);
PickerButton.displayName = "PickerButton";

export type AutocompleteProps =Omit<InputProps, "value" | "onChange" | "onSelect" | "icon"> & {
  value: string;
  onValueChange: (value: string) => void;
  /** Full option set; the field's text filters it. */
  options: ComboboxOption[];
  /** Called when a suggestion is picked; the caller decides what happens to the text. */
  onSelect: (value: string) => void;
  /** Path separator in option texts, drawn small and muted (see Highlight). */
  separator?: string;
  /**
   * `"search"` (default): a search field, suggestions appear once something is typed. `"input"`: a plain form input
   * (replaces a native `<datalist>`), all suggestions show on focus while it is empty; any other text is accepted too.
   */
  variant?: "search" | "input";
  /**
   * For `"search"`: all options show when an empty field is focused or clicked, before anything is typed. No row is
   * chosen then, so Enter picks nothing until an arrow key or the mouse chooses one.
   */
  suggestOnFocus?: boolean;
};

/**
 * Field that suggests matching options under itself while typing. The popup only shows when there are matches;
 * Escape closes it first, and a second Escape reaches the field's own `onKeyDown`.
 */
export function Autocomplete({
  value,
  onValueChange,
  options,
  onSelect,
  separator,
  variant = "search",
  suggestOnFocus = false,
  onKeyDown,
  onFocus,
  onBlur,
  onClick,
  className,
  ...props
}: AutocompleteProps) {
  const [focused, setFocused] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const anchorRef = useRef<HTMLSpanElement>(null);
  const tokens = searchTokens(value);
  const filtered = tokens.length ? filterOptions(options, tokens) : variant === "input" || suggestOnFocus ? options : [];
  // An input whose value is typed in full needs no suggestion of itself. A search keeps it: picking may mean more
  // than the text (e.g. "exactly this skill").
  const exact =
    variant === "input" && filtered.length === 1 && normalizeSearchText(filtered[0].text) === normalizeSearchText(value.trim());
  const open = focused && !dismissed && filtered.length > 0 && !exact;
  const Field = variant === "input" ? Input : SearchInput;

  const pick = (option: ComboboxOption | undefined) => {
    if (!option) return;
    onSelect(option.value);
    setDismissed(true);
  };
  const nav = useOptionNavigation(filtered, pick);
  // Also on click: a field that keeps focus after Escape gets no new focus event.
  const showAllIfEmpty = () => {
    if (!suggestOnFocus || tokens.length) return;
    setDismissed(false);
    nav.setActive(-1);
  };

  return (
    <Popover open={open} onOpenChange={(next) => !next && setDismissed(true)}>
      <PopoverAnchor asChild>
        <span ref={anchorRef} className={cx("fui-autocomplete-anchor", className)}>
          <Field
            {...props}
            {...nav.inputProps}
            aria-expanded={open}
            value={value}
            onChange={(e) => {
              onValueChange(e.target.value);
              setDismissed(false);
              nav.setActive(suggestOnFocus && !searchTokens(e.target.value).length ? -1 : 0);
            }}
            onClick={(e) => {
              showAllIfEmpty();
              onClick?.(e);
            }}
            onFocus={(e) => {
              setFocused(true);
              showAllIfEmpty();
              onFocus?.(e);
            }}
            onBlur={(e) => {
              setFocused(false);
              onBlur?.(e);
            }}
            onKeyDown={(e) => {
              if (open && e.key === "Escape") {
                e.preventDefault();
                setDismissed(true);
                return;
              }
              if (open && nav.handleKey(e)) return;
              onKeyDown?.(e);
            }}
          />
        </span>
      </PopoverAnchor>
      <PopoverContent
        align="start"
        className="fui-autocomplete"
        // Focus stays in the field: typing continues while suggestions are shown.
        onOpenAutoFocus={(e) => e.preventDefault()}
        // A press on the list's scrollbar or a group caption would blur the field, and that closes the list.
        onMouseDown={(e) => e.preventDefault()}
        // Without this a press on the field closes the list and the click reopens it: a visible flicker.
        onInteractOutside={(e) => {
          if (suggestOnFocus && anchorRef.current?.contains(e.target as Node)) e.preventDefault();
        }}
      >
        <OptionList options={filtered} tokens={tokens} separator={separator} nav={nav} onPick={pick} />
      </PopoverContent>
    </Popover>
  );
}
