// Select built on Radix: input-styled trigger and a Fibery-style popup menu (radius 8px, 32px rows).
// MultiSelect is its several-values sibling for filters, on a dropdown menu with checkable rows.
import {forwardRef, type ComponentPropsWithoutRef, type ElementRef, type ReactNode} from "react";
import * as DropdownPrimitive from "@radix-ui/react-dropdown-menu";
import * as SelectPrimitive from "@radix-ui/react-select";
import {Check, ChevronDown} from "lucide-react";
import {cx} from "../cx";
import {useKitTexts} from "./KitLang";
import {DropdownMenuContent} from "./Overlay";
import {PINNED_ATTR, useScrollThumb} from "./ScrollThumb";

export const Select = SelectPrimitive.Root;
export const SelectGroup = SelectPrimitive.Group;
export const SelectValue = SelectPrimitive.Value;

export type SelectTriggerProps = ComponentPropsWithoutRef<typeof SelectPrimitive.Trigger> & {
  size?: "sm" | "md";
  invalid?: boolean;
};

/** Input-styled button that opens the select; put a `<SelectValue placeholder="…" />` inside. */
export const SelectTrigger = forwardRef<ElementRef<typeof SelectPrimitive.Trigger>, SelectTriggerProps>(
  ({size = "md", invalid, className, children, ...props}, ref) => (
    <SelectPrimitive.Trigger
      ref={ref}
      data-size={size}
      aria-invalid={invalid || undefined}
      className={cx("fui-input fui-select-trigger", className)}
      {...props}
    >
      <span className="fui-select-trigger__value">{children}</span>
      <SelectPrimitive.Icon asChild>
        <ChevronDown />
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  ),
);
SelectTrigger.displayName = "SelectTrigger";

export type SelectContentProps = ComponentPropsWithoutRef<typeof SelectPrimitive.Content> & {
  /**
   * Rows pinned under the scrolling options, always in view, e.g. a `SelectSeparator` and a «Очистить» / "Clear"
   * `SelectItem`. Still options of the select: arrow keys and type-ahead reach them in order.
   */
  footer?: ReactNode;
};

// The thumb runs this far inside the list's top and bottom edges.
const SELECT_THUMB_INSET = 2;

/**
 * Popup list, at least as wide as the trigger, at most 320px tall; a longer one scrolls with the kit's thin scrollbar
 * and keeps `footer` in view under it.
 */
export const SelectContent = forwardRef<ElementRef<typeof SelectPrimitive.Content>, SelectContentProps>(
  ({className, children, footer, position = "popper", sideOffset = 4, ...props}, ref) => {
    const scroll = useScrollThumb<HTMLDivElement>(SELECT_THUMB_INSET);
    return (
      <SelectPrimitive.Portal>
        <SelectPrimitive.Content
          ref={ref}
          position={position}
          sideOffset={sideOffset}
          className={cx("fui-popup fui-select-content", className)}
          {...props}
        >
          {/* Radix scrolls the viewport itself (keys, type-ahead, the picked option on opening) and hides its native
              bar; the thumb only follows it. */}
          <SelectPrimitive.Viewport ref={scroll.ref} className="fui-select-viewport" onScroll={scroll.onScroll}>
            {children}
            {/* Inside the viewport, sticking to its bottom: Radix counts only the items in the viewport, in DOM order. */}
            {footer != null && footer !== false && (
              <div className="fui-popup__footer" {...{[PINNED_ATTR]: ""}}>
                {footer}
              </div>
            )}
          </SelectPrimitive.Viewport>
          {scroll.thumb}
        </SelectPrimitive.Content>
      </SelectPrimitive.Portal>
    );
  },
);
SelectContent.displayName = "SelectContent";

export type SelectItemProps = ComponentPropsWithoutRef<typeof SelectPrimitive.Item> & {
  /** Muted second line under the option, e.g. what it means. Only in the list: the trigger shows the option alone. */
  description?: ReactNode;
  /**
   * Mark before the option, e.g. an `OptionIcon`; the trigger shows it too, and a description lines up under the name.
   * Give every option of a list one, so the names line up.
   */
  icon?: ReactNode;
};

/** Option row with a check mark when selected. Children may start with an icon or EnumBadge. */
export const SelectItem = forwardRef<ElementRef<typeof SelectPrimitive.Item>, SelectItemProps>(
  ({description, icon, className, children, ...props}, ref) => {
    // ItemText is what Radix copies into the trigger's SelectValue: the icon goes with the name, the description not.
    const text = (
      <SelectPrimitive.ItemText>
        {icon}
        {icon ? <span className="fui-select-item__name">{children}</span> : children}
      </SelectPrimitive.ItemText>
    );
    return (
      <SelectPrimitive.Item
        ref={ref}
        data-description={description ? "" : undefined}
        data-icon={icon ? "" : undefined}
        className={cx("fui-menu-item", className)}
        {...props}
      >
        {description ? (
          <span className="fui-menu-item__body">
            {text}
            <span className="fui-menu-item__description">{description}</span>
          </span>
        ) : (
          text
        )}
        <SelectPrimitive.ItemIndicator className="fui-menu-item__check">
          <Check />
        </SelectPrimitive.ItemIndicator>
      </SelectPrimitive.Item>
    );
  },
);
SelectItem.displayName = "SelectItem";

/** Muted group caption inside SelectContent. */
export const SelectLabel = forwardRef<ElementRef<typeof SelectPrimitive.Label>, ComponentPropsWithoutRef<typeof SelectPrimitive.Label>>(
  ({className, ...props}, ref) => <SelectPrimitive.Label ref={ref} className={cx("fui-menu-label", className)} {...props} />,
);
SelectLabel.displayName = "SelectLabel";

export const SelectSeparator = forwardRef<ElementRef<typeof SelectPrimitive.Separator>, ComponentPropsWithoutRef<typeof SelectPrimitive.Separator>>(
  ({className, ...props}, ref) => <SelectPrimitive.Separator ref={ref} className={cx("fui-menu-separator", className)} {...props} />,
);
SelectSeparator.displayName = "SelectSeparator";

export type MultiSelectOption = {
  value: string;
  /** Row content and trigger summary, e.g. an EnumBadge. */
  label: ReactNode;
};

export type MultiSelectProps = {
  /**
   * Muted caption before the selection in the trigger, e.g. "Status"; the trigger adds the colon. Leave it out in a
   * form, where the field's own label already names it.
   */
  label?: ReactNode;
  options: MultiSelectOption[];
  value: string[];
  onValueChange: (value: string[]) => void;
  /** Trigger text while nothing is selected, i.e. the filter is off; «Все» / "All" by default. */
  placeholder?: ReactNode;
  /** Text of the menu row that clears the selection, shown only when something is selected; «Сбросить» / "Reset"
   *  by default, «Не задано» / "Not set" with `clearPosition="top"`. */
  clearLabel?: string;
  /**
   * Where the clear row goes: `"footer"` (default) pinned under the list, a filter's reset; `"top"` first in the list
   * and muted, a form field's empty choice, like a Select's.
   */
  clearPosition?: "footer" | "top";
  size?: "sm" | "md";
  className?: string;
  "aria-label"?: string;
};

/**
 * Filter picker for several values: an input-styled trigger "Label: first value +N" (without `label`, a form field's
 * "first value +N") and a menu of checkable rows that stays open while toggling. An empty selection means "no filter".
 */
export function MultiSelect({
  label,
  options,
  value,
  onValueChange,
  placeholder,
  clearLabel,
  clearPosition = "footer",
  size = "md",
  className,
  "aria-label": ariaLabel,
}: MultiSelectProps) {
  const t = useKitTexts();
  const selected = options.filter((o) => value.includes(o.value));
  const toggle = (option: string, checked: boolean) =>
    onValueChange(checked ? [...value, option] : value.filter((v) => v !== option));
  return (
    <DropdownPrimitive.Root>
      <DropdownPrimitive.Trigger
        data-size={size}
        data-placeholder={selected.length === 0 ? "" : undefined}
        aria-label={ariaLabel}
        className={cx("fui-input fui-select-trigger fui-multiselect", className)}
      >
        <span className="fui-select-trigger__value">
          {label != null && <span className="fui-multiselect__label">{label}:</span>}
          {selected.length === 0 ? (
            (placeholder ?? t.all)
          ) : (
            <>
              {selected[0].label}
              {selected.length > 1 && <span className="fui-multiselect__more">+{selected.length - 1}</span>}
            </>
          )}
        </span>
        <ChevronDown />
      </DropdownPrimitive.Trigger>
      <DropdownMenuContent
        // The reset row stays in view under a long list.
        footer={
          selected.length > 0 &&
          clearPosition === "footer" && (
            <>
              <DropdownPrimitive.Separator className="fui-menu-separator" />
              <DropdownPrimitive.Item className="fui-menu-item" onSelect={() => onValueChange([])}>
                <span className="fui-menu-item__text">{clearLabel ?? t.reset}</span>
              </DropdownPrimitive.Item>
            </>
          )
        }
      >
        {selected.length > 0 && clearPosition === "top" && (
          <DropdownPrimitive.Item className="fui-menu-item" data-clear="" onSelect={() => onValueChange([])}>
            <span className="fui-menu-item__text">{clearLabel ?? t.notSet}</span>
          </DropdownPrimitive.Item>
        )}
        {options.map((o) => (
          <DropdownPrimitive.CheckboxItem
            key={o.value}
            className="fui-menu-item"
            checked={value.includes(o.value)}
            onCheckedChange={(checked) => toggle(o.value, checked === true)}
            // Keep the menu open: a filter is usually several clicks.
            onSelect={(e) => e.preventDefault()}
          >
            <span className="fui-menu-item__text">{o.label}</span>
            <DropdownPrimitive.ItemIndicator className="fui-menu-item__check">
              <Check />
            </DropdownPrimitive.ItemIndicator>
          </DropdownPrimitive.CheckboxItem>
        ))}
      </DropdownMenuContent>
    </DropdownPrimitive.Root>
  );
}
