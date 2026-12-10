// Overlays on Radix: dropdown menu, popover, tooltip and dialog, styled like Fibery's popups, plus ConfirmDialog —
// the ask-before-acting dialog every app needs.
import {
  forwardRef,
  useState,
  type ComponentPropsWithoutRef,
  type ElementRef,
  type HTMLAttributes,
  type ReactNode,
} from "react";
import * as DropdownPrimitive from "@radix-ui/react-dropdown-menu";
import * as PopoverPrimitive from "@radix-ui/react-popover";
import * as TooltipPrimitive from "@radix-ui/react-tooltip";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import {Check, ChevronDown, ChevronRight, X} from "lucide-react";
import {cx} from "../cx";
import {Button, IconButton} from "./Button";
import {useKitTexts} from "./KitLang";
import {useScrollThumb} from "./ScrollThumb";

// ─── Dropdown menu ───────────────────────────────────────────────────────────

export const DropdownMenu = DropdownPrimitive.Root;
export const DropdownMenuTrigger = DropdownPrimitive.Trigger;
export const DropdownMenuGroup = DropdownPrimitive.Group;

export type DropdownMenuContentProps = ComponentPropsWithoutRef<typeof DropdownPrimitive.Content> & {
  /**
   * Rows pinned under the scrolling list, always in view, e.g. a separator and a «Сбросить» / "Reset" item. Still part
   * of the menu: arrow keys reach them after the last row.
   */
  footer?: ReactNode;
};

// The thumb runs this far inside the list's top and bottom edges.
const MENU_THUMB_INSET = 2;

/**
 * Menu popup, aligned to the trigger's start edge by default. A list taller than the window scrolls inside it with the
 * kit's thin scrollbar; `footer` stays under the list.
 */
export const DropdownMenuContent = forwardRef<ElementRef<typeof DropdownPrimitive.Content>, DropdownMenuContentProps>(
  ({className, sideOffset = 4, align = "start", footer, children, ...props}, ref) => {
    const scroll = useScrollThumb<HTMLDivElement>(MENU_THUMB_INSET);
    return (
      <DropdownPrimitive.Portal>
        <DropdownPrimitive.Content
          ref={ref}
          sideOffset={sideOffset}
          align={align}
          className={cx("fui-popup fui-menu", className)}
          {...props}
        >
          {/* The rows scroll in a box of their own: the menu itself is the frame the thumb and the footer sit in.
              Radix finds the rows anywhere inside the menu, and focusing one scrolls this box. */}
          <div ref={scroll.ref} className="fui-menu__scroll fui-scroll" onScroll={scroll.onScroll}>
            {children}
          </div>
          {scroll.thumb}
          {footer != null && footer !== false && <div className="fui-popup__footer">{footer}</div>}
        </DropdownPrimitive.Content>
      </DropdownPrimitive.Portal>
    );
  },
);
DropdownMenuContent.displayName = "DropdownMenuContent";

export type DropdownMenuItemProps = ComponentPropsWithoutRef<typeof DropdownPrimitive.Item> & {
  icon?: ReactNode;
  /** Keyboard hint at the right edge, e.g. `"⌘D"`. Display only. */
  shortcut?: string;
  destructive?: boolean;
  /** Muted line under the label, wrapping; the row grows to fit it (like `SelectItem`'s `description`). */
  description?: ReactNode;
  /**
   * The current value of a menu that picks one (a status, a stage): a check mark at the right, as `SelectItem` has,
   * so a menu of options reads like a select's list.
   */
  selected?: boolean;
};

/** 32px menu row with optional icon and shortcut hint; taller with a `description`. */
export const DropdownMenuItem = forwardRef<ElementRef<typeof DropdownPrimitive.Item>, DropdownMenuItemProps>(
  ({icon, shortcut, destructive, description, selected, className, children, ...props}, ref) => (
    <DropdownPrimitive.Item
      ref={ref}
      data-variant={destructive ? "destructive" : undefined}
      data-description={description ? "" : undefined}
      aria-current={selected || undefined}
      className={cx("fui-menu-item", className)}
      {...props}
    >
      {icon}
      {description ? (
        <span className="fui-menu-item__text fui-menu-item__body">
          <span>{children}</span>
          <span className="fui-menu-item__description">{description}</span>
        </span>
      ) : (
        <span className="fui-menu-item__text">{children}</span>
      )}
      {shortcut && <span className="fui-menu-item__shortcut">{shortcut}</span>}
      {selected && (
        <span className="fui-menu-item__check">
          <Check />
        </span>
      )}
    </DropdownPrimitive.Item>
  ),
);
DropdownMenuItem.displayName = "DropdownMenuItem";

export const DropdownMenuLabel = forwardRef<
  ElementRef<typeof DropdownPrimitive.Label>,
  ComponentPropsWithoutRef<typeof DropdownPrimitive.Label>
>(({className, ...props}, ref) => <DropdownPrimitive.Label ref={ref} className={cx("fui-menu-label", className)} {...props} />);
DropdownMenuLabel.displayName = "DropdownMenuLabel";

export const DropdownMenuSeparator = forwardRef<
  ElementRef<typeof DropdownPrimitive.Separator>,
  ComponentPropsWithoutRef<typeof DropdownPrimitive.Separator>
>(({className, ...props}, ref) => (
  <DropdownPrimitive.Separator ref={ref} className={cx("fui-menu-separator", className)} {...props} />
));
DropdownMenuSeparator.displayName = "DropdownMenuSeparator";

export const DropdownMenuSub = DropdownPrimitive.Sub;

export type DropdownMenuSubTriggerProps = ComponentPropsWithoutRef<typeof DropdownPrimitive.SubTrigger> & {
  icon?: ReactNode;
};

/** A menu row that opens a submenu (hover, click, →): icon, label and a chevron at the right; stays tinted while open. */
export const DropdownMenuSubTrigger = forwardRef<ElementRef<typeof DropdownPrimitive.SubTrigger>, DropdownMenuSubTriggerProps>(
  ({icon, className, children, ...props}, ref) => (
    <DropdownPrimitive.SubTrigger ref={ref} className={cx("fui-menu-item", className)} {...props}>
      {icon}
      <span className="fui-menu-item__text">{children}</span>
      <ChevronRight className="fui-menu-item__chevron" />
    </DropdownPrimitive.SubTrigger>
  ),
);
DropdownMenuSubTrigger.displayName = "DropdownMenuSubTrigger";

/**
 * The submenu's popup, looking and scrolling like `DropdownMenuContent`; its first row lines up with the trigger row.
 */
export const DropdownMenuSubContent = forwardRef<
  ElementRef<typeof DropdownPrimitive.SubContent>,
  ComponentPropsWithoutRef<typeof DropdownPrimitive.SubContent>
>(({className, sideOffset = 4, alignOffset = -4, children, ...props}, ref) => {
  const scroll = useScrollThumb<HTMLDivElement>(MENU_THUMB_INSET);
  return (
    <DropdownPrimitive.Portal>
      <DropdownPrimitive.SubContent
        ref={ref}
        sideOffset={sideOffset}
        alignOffset={alignOffset}
        className={cx("fui-popup fui-menu", className)}
        {...props}
      >
        <div ref={scroll.ref} className="fui-menu__scroll fui-scroll" onScroll={scroll.onScroll}>
          {children}
        </div>
        {scroll.thumb}
      </DropdownPrimitive.SubContent>
    </DropdownPrimitive.Portal>
  );
});
DropdownMenuSubContent.displayName = "DropdownMenuSubContent";

// ─── Popover ─────────────────────────────────────────────────────────────────

export const Popover = PopoverPrimitive.Root;
export const PopoverTrigger = PopoverPrimitive.Trigger;
export const PopoverAnchor = PopoverPrimitive.Anchor;
export const PopoverClose = PopoverPrimitive.Close;

/** Floating panel, 280px wide by default (override with `className`). */
export const PopoverContent = forwardRef<
  ElementRef<typeof PopoverPrimitive.Content>,
  ComponentPropsWithoutRef<typeof PopoverPrimitive.Content>
>(({className, sideOffset = 4, align = "center", ...props}, ref) => (
  <PopoverPrimitive.Portal>
    <PopoverPrimitive.Content
      ref={ref}
      sideOffset={sideOffset}
      align={align}
      className={cx("fui-popup fui-popover", className)}
      {...props}
    />
  </PopoverPrimitive.Portal>
));
PopoverContent.displayName = "PopoverContent";

// ─── Tooltip ─────────────────────────────────────────────────────────────────

export type TooltipProps = {
  content: ReactNode;
  /** Trigger element; must accept a ref (any kit control or DOM element does). */
  children: ReactNode;
  side?: "top" | "right" | "bottom" | "left";
  delayDuration?: number;
};

/** Hover/focus hint. Self-contained: carries its own provider, no app-level setup needed. */
export function Tooltip({content, children, side = "top", delayDuration = 300}: TooltipProps) {
  return (
    <TooltipPrimitive.Provider delayDuration={delayDuration}>
      <TooltipPrimitive.Root>
        <TooltipPrimitive.Trigger asChild>{children}</TooltipPrimitive.Trigger>
        <TooltipPrimitive.Portal>
          <TooltipPrimitive.Content side={side} sideOffset={4} className="fui-tooltip">
            {content}
          </TooltipPrimitive.Content>
        </TooltipPrimitive.Portal>
      </TooltipPrimitive.Root>
    </TooltipPrimitive.Provider>
  );
}

// ─── Dialog ──────────────────────────────────────────────────────────────────

export const Dialog = DialogPrimitive.Root;
export const DialogTrigger = DialogPrimitive.Trigger;
export const DialogClose = DialogPrimitive.Close;

/** The record a dialog changes, named in a line under its title. */
export type DialogRecord = {
  /** The record kind's icon, e.g. a handshake for a deal (Lucide, muted). */
  icon?: ReactNode;
  /** Its name; a long one is cut with "…". */
  name: ReactNode;
  /** Its current state after a "·": a stage badge, a company, a status. */
  state?: ReactNode;
  /**
   * Several records (a bulk action): `name` says how many ("3 deals"), these names follow it in one muted line, and
   * a click on the line lists them all under it.
   */
  items?: string[];
};

export type DialogContentProps = Omit<ComponentPropsWithoutRef<typeof DialogPrimitive.Content>, "title"> & {
  /** Required by Radix for screen readers. */
  title: ReactNode;
  description?: ReactNode;
  /**
   * The record the dialog changes (a change dialog): icon, name and current state in a line under the title, set off
   * from the body by a hairline, as the footer is. It is the dialog's description for screen readers.
   */
  record?: DialogRecord;
  /** 400 / 520 / 720px. */
  size?: "sm" | "md" | "lg";
  /** Close (×) button in the corner; on by default. */
  closeButton?: boolean;
  /**
   * `"center"` (default): centered on the screen. `"top"`: the top edge is fixed near the top of the screen, so a
   * dialog whose content grows or shrinks with a choice (a block opening below) never moves its title or what's above.
   */
  anchor?: "center" | "top";
};

function RecordLine({icon, name, state, items}: DialogRecord) {
  const [open, setOpen] = useState(false);
  const many = !!items?.length;
  const line = (
    <>
      {icon && <span className="fui-dialog__record-icon">{icon}</span>}
      <span className="fui-dialog__record-name">{name}</span>
      {state != null && state !== false && <span className="fui-dialog__record-state">{state}</span>}
      {many && <span className="fui-dialog__record-items">{items.join(", ")}</span>}
      {many && <ChevronDown className="fui-dialog__record-chevron" aria-hidden />}
    </>
  );
  return (
    <>
      <DialogPrimitive.Description asChild>
        {many ? (
          <button type="button" className="fui-dialog__record" aria-expanded={open} onClick={() => setOpen(!open)}>
            {line}
          </button>
        ) : (
          <div className="fui-dialog__record">{line}</div>
        )}
      </DialogPrimitive.Description>
      {many && open && (
        <ul className="fui-dialog__record-list">
          {items.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      )}
    </>
  );
}

/** Modal window with overlay, title and optional description or record line. Put actions in a DialogFooter. */
export const DialogContent = forwardRef<ElementRef<typeof DialogPrimitive.Content>, DialogContentProps>(
  ({title, description, record, size = "md", closeButton = true, anchor = "center", className, children, ...props}, ref) => {
    const t = useKitTexts();
    return (
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fui-dialog-overlay" />
        <DialogPrimitive.Content
          ref={ref}
          data-size={size}
          data-anchor={anchor === "top" ? "top" : undefined}
          data-record={record ? "" : undefined}
          // Radix links the description itself; without one, an explicit undefined silences its a11y warning.
          {...(!description && !record && {"aria-describedby": undefined})}
          className={cx("fui-dialog", className)}
          {...props}
        >
          <div className="fui-dialog__header">
            <DialogPrimitive.Title className="fui-dialog__title">{title}</DialogPrimitive.Title>
            {/* One element carries the description id: with a record line, that is the line. */}
            {description &&
              (record ? (
                <p className="fui-dialog__description">{description}</p>
              ) : (
                <DialogPrimitive.Description className="fui-dialog__description">{description}</DialogPrimitive.Description>
              ))}
            {record && <RecordLine {...record} />}
          </div>
          {children}
          {closeButton && (
            <DialogPrimitive.Close asChild>
              <IconButton icon={<X />} aria-label={t.close} size="sm" className="fui-dialog__close" />
            </DialogPrimitive.Close>
          )}
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    );
  },
);
DialogContent.displayName = "DialogContent";

/** Right-aligned action row at the bottom of a dialog. */
export function DialogFooter({className, ...props}: HTMLAttributes<HTMLDivElement>) {
  return <div className={cx("fui-dialog__footer", className)} {...props} />;
}

export type ConfirmDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** The question, naming the action: "Delete Jane Doe?". */
  title: ReactNode;
  /** What happens, e.g. what else goes with it. */
  description?: ReactNode;
  /** Anything more between the description and the buttons, e.g. a list of affected records. */
  children?: ReactNode;
  /** The action's verb, e.g. "Delete"; never "OK". */
  confirmLabel: ReactNode;
  /** «Отмена» / "Cancel" by default. */
  cancelLabel?: ReactNode;
  /** Red confirm button for actions that destroy data. */
  destructive?: boolean;
  /** The action is running: spinner on the confirm button, and the dialog can't be closed. */
  busy?: boolean;
  /** Called on confirm; the dialog stays open, so the caller closes it (at once, or after `busy`). */
  onConfirm: () => void;
};

/**
 * Small dialog that asks before an action: title, optional description, Cancel and the confirm button. Cancel comes
 * first, so focus starts on it (unless `children` has a control) and Enter right after opening doesn't confirm.
 */
export function ConfirmDialog({
  open,
  onOpenChange,
  title,
  description,
  children,
  confirmLabel,
  cancelLabel,
  destructive,
  busy,
  onConfirm,
}: ConfirmDialogProps) {
  const t = useKitTexts();
  // While the action runs, closing would hide its outcome; Radix asks to close on Escape and outside clicks.
  const change = (next: boolean) => !busy && onOpenChange(next);
  return (
    <Dialog open={open} onOpenChange={change}>
      <DialogContent title={title} description={description} size="sm" closeButton={!busy}>
        {children}
        <DialogFooter>
          <Button variant="ghost" disabled={busy} onClick={() => change(false)}>
            {cancelLabel ?? t.cancel}
          </Button>
          <Button variant={destructive ? "destructive" : "primary"} loading={busy} onClick={onConfirm}>
            {confirmLabel}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
