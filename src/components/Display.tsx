// Content building blocks modeled on Fibery entity pages: avatar, card, list rows (Fibery relation rows or divided
// worklist rows with an actions column), property list, the assistant bar under a details panel's header.
import {
  createContext,
  forwardRef,
  useContext,
  useEffect,
  useId,
  useState,
  type CSSProperties,
  type HTMLAttributes,
  type KeyboardEvent,
  type LiHTMLAttributes,
  type ReactNode,
} from "react";
import {ChevronDown, CircleHelp, Plus, Zap} from "lucide-react";
import {cx} from "../cx";
import type {Hue} from "../colors";
import {Button, IconButton, type ButtonVariant, type IconButtonProps} from "./Button";
import {DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, Tooltip} from "./Overlay";
import {Spinner} from "./States";
import {useKitTexts} from "./KitLang";

export type AvatarProps = {
  /** Used for initials and as the image alt text. */
  name: string;
  /** Image URL, e.g. `makeFileUrl(secret)` of a Fibery avatar. */
  src?: string;
  size?: "sm" | "md" | "lg";
  /** Initials on a highlight hue, e.g. `hueFor(user.id)`, so people are told apart at a glance; neutral by default. */
  hue?: Hue;
  className?: string;
};

const initials = (name: string) =>
  name.trim().split(/\s+/).slice(0, 2).map((w) => w[0]?.toUpperCase() ?? "").join("");

/** Round avatar, 20 / 24 / 32px; falls back to initials. */
export function Avatar({name, src, size = "md", hue, className}: AvatarProps) {
  return (
    <span data-size={size} data-hue={hue} className={cx("fui-avatar", className)} title={name}>
      {src ? <img src={src} alt={name} /> : initials(name)}
    </span>
  );
}

export type CardProps = HTMLAttributes<HTMLDivElement> & {
  /** Adds a hover state and pointer cursor; pair with `onClick`. */
  interactive?: boolean;
  /**
   * `"raised"` (default) — Fibery's card ring and soft shadow. `"flat"` — the ring alone: a sheet on a grey page
   * (`bg-muted`), for columns, board cards and metric cards; when interactive, hover tints the background and the
   * ring stays.
   */
  variant?: "raised" | "flat";
};

/** Surface with Fibery's card ring (and soft shadow unless flat), radius 8px. */
export const Card = forwardRef<HTMLDivElement, CardProps>(({interactive, variant = "raised", className, ...props}, ref) => (
  <div
    ref={ref}
    data-interactive={interactive ? "" : undefined}
    data-variant={variant === "flat" ? "flat" : undefined}
    className={cx("fui-card", className)}
    {...props}
  />
));
Card.displayName = "Card";

export type CardHeaderProps = Omit<HTMLAttributes<HTMLDivElement>, "title"> & {
  title: ReactNode;
  /** Number after the title in muted monospace digits, e.g. the rows of a worklist column. */
  count?: number;
  description?: ReactNode;
  /** Right-aligned controls, e.g. an IconButton with a menu. */
  actions?: ReactNode;
};

/** Card title row with optional description and actions. */
export function CardHeader({title, count, description, actions, className, ...props}: CardHeaderProps) {
  return (
    <div className={cx("fui-card__header", className)} {...props}>
      <div className="fui-card__heading">
        <h3 className="fui-card__title">
          {title}
          {count != null && <span className="fui-card__count">{count}</span>}
        </h3>
        {description && <p className="fui-card__description">{description}</p>}
      </div>
      {actions && <div className="fui-card__actions">{actions}</div>}
    </div>
  );
}

/** Padded card body. */
export function CardContent({className, ...props}: HTMLAttributes<HTMLDivElement>) {
  return <div className={cx("fui-card__content", className)} {...props} />;
}

export type ListProps = HTMLAttributes<HTMLUListElement> & {
  /**
   * `"default"` — Fibery relation rows: ringed boxes with a 4px gap. `"divided"` — a worklist: rows edge to edge
   * with a hairline between them, no rings, 13px text; for long lists that are scanned and worked through.
   */
  variant?: "default" | "divided";
};

/** Vertical stack of ListItem rows. */
export const List = forwardRef<HTMLUListElement, ListProps>(({variant = "default", className, ...props}, ref) => (
  <ul ref={ref} data-variant={variant} className={cx("fui-list", className)} {...props} />
));
List.displayName = "List";

export type ListItemProps = Omit<LiHTMLAttributes<HTMLLIElement>, "onClick"> & {
  /** Icon, avatar or badge before the text. */
  leading?: ReactNode;
  /** Muted content at the right edge: counts, dates, badges. */
  trailing?: ReactNode;
  /** Makes the row focusable and clickable (Enter / Space too), e.g. to `openEntity`. */
  onClick?: () => void;
  /** Lets the content wrap onto several lines and top-aligns leading/trailing, for rows with nested lists. */
  multiline?: boolean;
  /** Accent-tinted state for the row whose details are open, e.g. in a SidePanel. */
  selected?: boolean;
  /**
   * Row verbs at the right edge, usually RowActions and a "⋯" menu. The first is the main verb and always shows;
   * the others show on hover, focus inside the row, while selected and on touch screens, and keep their place
   * otherwise. Clicks and keys inside never reach the row's `onClick`.
   */
  actions?: ReactNode[];
  /** Slots (28px each) the actions column reserves, so rows with fewer verbs keep the column at one width. */
  actionSlots?: number;
  /** Shows every action all the time, e.g. in a short list where each row matters. */
  actionsVisible?: boolean;
  /** The row's action is being saved: a spinner in place of the first action, the others disabled. */
  busy?: boolean;
};

const stopEvent = (e: {stopPropagation: () => void}) => e.stopPropagation();

/**
 * Row in the style of Fibery relation lists: ringed, radius 6px, single-line text with ellipsis; inside
 * `<List variant="divided">`, a flat worklist row.
 */
export const ListItem = forwardRef<HTMLLIElement, ListItemProps>(
  (
    {leading, trailing, onClick, multiline, selected, actions, actionSlots, actionsVisible, busy, className, children, ...props},
    ref,
  ) => {
    const onKeyDown = (e: KeyboardEvent<HTMLLIElement>) => {
      // Enter on a control inside the row belongs to that control.
      if (e.target !== e.currentTarget) return;
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        onClick?.();
      }
    };
    return (
      <li
        ref={ref}
        data-multiline={multiline ? "" : undefined}
        data-selected={selected ? "" : undefined}
        aria-busy={busy || undefined}
        className={cx("fui-list-item", className)}
        {...(onClick && {role: "button", tabIndex: 0, onClick, onKeyDown, "aria-pressed": selected, "data-interactive": ""})}
        {...props}
      >
        {leading}
        <span className="fui-list-item__main">{children}</span>
        {trailing && <span className="fui-list-item__trailing">{trailing}</span>}
        {actions && <ListItemActions actions={actions} slots={actionSlots} visible={actionsVisible} busy={busy} />}
      </li>
    );
  },
);
ListItem.displayName = "ListItem";

export type ListItemActionsProps = {
  /** The verbs; the first is the main one and always shows. */
  actions: ReactNode[];
  /** Slots (28px each) to reserve, as ListItem's `actionSlots`. */
  slots?: number;
  /** Shows every action all the time. */
  visible?: boolean;
  /** A spinner in place of the first action, the others disabled. */
  busy?: boolean;
  className?: string;
};

/**
 * ListItem's actions column on its own, to place inside a multi-line row's content, e.g. at the right of its last
 * line instead of a column along the whole row. Shows and hides like ListItem `actions`: secondary verbs on hover,
 * focus inside, a selected row, an open menu and touch screens. Clicks and keys inside never reach the row.
 */
export function ListItemActions({actions, slots, visible, busy, className}: ListItemActionsProps) {
  return (
    <span
      className={cx("fui-list-item__actions", className)}
      data-visible={visible ? "" : undefined}
      style={{"--fui-action-slots": Math.max(slots ?? 0, actions.length)} as CSSProperties}
      onClick={stopEvent}
      onKeyDown={stopEvent}
    >
      {/* A disabled fieldset disables every button inside, whatever the app put there. */}
      <fieldset className="fui-list-item__action-set" disabled={busy}>
        {actions.map((action, i) => (
          <span key={i} className="fui-list-item__action" data-main={i === 0 ? "" : undefined}>
            {i === 0 && busy ? <Spinner size="sm" /> : action}
          </span>
        ))}
      </fieldset>
    </span>
  );
}

export type RowActionProps = Omit<IconButtonProps, "aria-label" | "size" | "variant"> & {
  /** The verb, e.g. "Done": the tooltip and the accessible name. */
  label: string;
};

/**
 * Icon-only verb for a ListItem's `actions`: a small ghost IconButton with a tooltip. Also works as a menu trigger
 * (`<DropdownMenuTrigger asChild><RowAction … /></DropdownMenuTrigger>`).
 */
export const RowAction = forwardRef<HTMLButtonElement, RowActionProps>(({label, ...props}, ref) => (
  <Tooltip content={label}>
    <IconButton ref={ref} aria-label={label} size="sm" {...props} />
  </Tooltip>
));
RowAction.displayName = "RowAction";

const HideEmptyContext = createContext(false);

export type PropertyListProps = HTMLAttributes<HTMLDListElement> & {
  /** Leaves out the properties without a value (see Property `empty`); pair with PropertyAdd to fill one in. */
  hideEmpty?: boolean;
};

/** Two-column label/value grid, like the field list on a Fibery entity page. */
export const PropertyList = forwardRef<HTMLDListElement, PropertyListProps>(({hideEmpty = false, className, ...props}, ref) => (
  <HideEmptyContext.Provider value={hideEmpty}>
    <dl ref={ref} className={cx("fui-properties", className)} {...props} />
  </HideEmptyContext.Provider>
));
PropertyList.displayName = "PropertyList";

export type PropertyProps = {
  label: ReactNode;
  /** Lucide icon shown before the label, e.g. `<Mail />` for an email field. */
  icon?: ReactNode;
  /**
   * The value is empty, so a `hideEmpty` list leaves the row out. By default: children are null, false or "".
   * Set it when the value is a component, e.g. `empty={deal.closeDate == null}` around an InlineDate.
   */
  empty?: boolean;
  children: ReactNode;
};

const isBlank = (node: ReactNode): boolean =>
  node == null || node === false || node === "" || (Array.isArray(node) && node.every(isBlank));

/** One row of a PropertyList. */
export function Property({label, icon, empty, children}: PropertyProps) {
  const hideEmpty = useContext(HideEmptyContext);
  if (hideEmpty && (empty ?? isBlank(children))) return null;
  return (
    <>
      <dt className="fui-property__label">
        {icon}
        {label}
      </dt>
      <dd className="fui-property__value">{children}</dd>
    </>
  );
}

export type PropertyAddProps = {
  /** The empty fields a `hideEmpty` list left out. Nothing renders while there are none. */
  fields: {id: string; label: ReactNode; icon?: ReactNode}[];
  /** The user picked a field: show its row, usually with its editor open (`startEditing` of an Inline* control). */
  onAdd: (id: string) => void;
  /** Button text after the plus; «Поле» / "Field" by default. */
  label?: ReactNode;
  className?: string;
};

/** «+ Поле» / "+ Field" button with a menu of the empty fields, e.g. in a PropertyGroup's `actions`. */
export function PropertyAdd({fields, onAdd, label, className}: PropertyAddProps) {
  const t = useKitTexts();
  if (fields.length === 0) return null;
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm" icon={<Plus />} className={className}>
          {label ?? t.addField}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {fields.map((f) => (
          <DropdownMenuItem key={f.id} icon={f.icon} onSelect={() => onAdd(f.id)}>
            {f.label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export type PropertyGroupProps = {
  /** Omit for a group without a header, e.g. the first block of a card whose title already names it. */
  title?: ReactNode;
  /** Lucide icon before the title: the anchor the eye finds when scanning a long card. */
  icon?: ReactNode;
  /**
   * What the group holds, behind a "?" right after the title (on hover; screen readers get it as the title's
   * description), e.g. that a list runs across several records. A click on it doesn't fold the group.
   */
  hint?: ReactNode;
  actions?: ReactNode;
  /** A PropertyList (rows get denser inside a group), form fields or any other content. */
  children: ReactNode;
  /** The title toggles the content; a chevron after the actions, at the header's right end, does too. */
  collapsible?: boolean;
  /** Controlled open state of a collapsible group, e.g. from `usePersistentState` to keep it across cards. */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Initial state when uncontrolled. Default true. */
  defaultOpen?: boolean;
  className?: string;
};

/**
 * Titled block of a details card ("Работа", "Контакты"): a bold title with an icon, a hairline above every group but
 * the first, and denser property rows with smaller muted labels, so groups read apart at a glance. With
 * `collapsible`, the header becomes a toggle with a chevron on the right.
 */
export function PropertyGroup({
  title,
  icon,
  hint,
  actions,
  children,
  collapsible,
  open: openProp,
  onOpenChange,
  defaultOpen = true,
  className,
}: PropertyGroupProps) {
  const [ownOpen, setOwnOpen] = useState(defaultOpen);
  const hintId = useId();
  const open = !collapsible || (openProp ?? ownOpen);
  const toggle = () => {
    setOwnOpen(!open);
    onOpenChange?.(!open);
  };
  const hasHint = hint != null && hint !== "";
  const heading = (
    <>
      {icon}
      {title}
      {/* Inside the toggle a second focusable control would be invalid, so the mark is for the mouse only and the
          text below reaches screen readers as the title's description. */}
      {hasHint && (
        <Tooltip content={hint}>
          <span className="fui-property-group__hint" aria-hidden onClick={(e) => e.stopPropagation()}>
            <CircleHelp />
          </span>
        </Tooltip>
      )}
    </>
  );
  return (
    <section className={cx("fui-property-group", className)} data-collapsed={open ? undefined : ""}>
      {title != null && (
        <div className="fui-property-group__header">
          <h3 className="fui-property-group__title">
            {collapsible ? (
              <button
                type="button"
                className="fui-property-group__toggle"
                aria-expanded={open}
                aria-describedby={hasHint ? hintId : undefined}
                onClick={toggle}
              >
                <span className="fui-property-group__heading">{heading}</span>
              </button>
            ) : (
              heading
            )}
            {hasHint && (
              <span id={hintId} className="fui-visually-hidden">
                {hint}
              </span>
            )}
          </h3>
          {actions && <div className="fui-property-group__actions">{actions}</div>}
          {/* The chevron closes the row, after the actions (owner, 2026-12-09); the title is the toggle for keyboards
              and screen readers, so this second one stays out of the tab order. */}
          {collapsible && (
            <button type="button" className="fui-property-group__chevron-button" tabIndex={-1} aria-hidden onClick={toggle}>
              <ChevronDown className="fui-property-group__chevron" />
            </button>
          )}
        </div>
      )}
      {open && children}
    </section>
  );
}

/** A button of an AssistantBar: exactly one of `onClick` / `menu`. */
export type AssistantBarAction = {
  label: ReactNode;
  icon?: ReactNode;
  onClick?: () => void;
  /** DropdownMenuContent children: the button opens this menu and gets a chevron (e.g. "Reschedule ▾"). */
  menu?: ReactNode;
  disabled?: boolean;
  loading?: boolean;
  /** Default `"outline"`. */
  variant?: ButtonVariant;
};

// The most buttons an AssistantBar's actions row shows; more is a mistake (warned in the console, the rest dropped).
const ASSISTANT_MAX_ACTIONS = 3;

export type AssistantBarProps = {
  /** `"hint"` — a grey block with the normal dividers; `"attention"` — a yellow block with yellow dividers. */
  tone: "hint" | "attention";
  title: ReactNode;
  description?: ReactNode;
  /** Up to 3 quick actions in a row under the description, left to right by importance; visible while collapsed too. */
  actions?: AssistantBarAction[];
  /** More content (rows, buttons): its presence makes the bar expandable, with a chevron at the title line's end. */
  children?: ReactNode;
  /** Initial state; default true (nothing starts folded). No memory across records: a new record starts open again. */
  defaultOpen?: boolean;
  className?: string;
};

/**
 * One button of an AssistantBar (outline unless the action says otherwise), a menu trigger when the action has a menu.
 * `menuAlign`: the menu's edge under the button — `"end"` (default) for buttons at a row's right end.
 */
export function AssistantBarButton({action, menuAlign = "end"}: {action: AssistantBarAction; menuAlign?: "start" | "end"}) {
  const button = (
    <Button variant={action.variant ?? "outline"} size="sm" icon={action.icon} disabled={action.disabled} loading={action.loading} onClick={action.onClick}>
      {/* A span, so the chevron after it never counts as a leading icon (less padding on the left). */}
      <span>{action.label}</span>
      {action.menu && <ChevronDown className="fui-assistant__menu-chevron" aria-hidden />}
    </Button>
  );
  if (!action.menu) return button;
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>{button}</DropdownMenuTrigger>
      <DropdownMenuContent align={menuAlign}>{action.menu}</DropdownMenuContent>
    </DropdownMenu>
  );
}

/**
 * The record's assistant: a full-width block right under a SidePanel's header (its `assistant` prop) that says what
 * needs doing — a fixed lightning icon, the title, a description and a row of up to 3 quick actions under it; with
 * `children`, a chevron at the end of the title line folds more content (rows, secondary buttons). The block draws both
 * dividers itself, covering the header's bottom line, so a yellow block gets yellow lines on both sides. Not a live
 * region: it is there when the card opens.
 */
export function AssistantBar({tone, title, description, actions = [], children, defaultOpen = true, className}: AssistantBarProps) {
  const [open, setOpen] = useState(defaultOpen);
  const titleId = useId();
  const contentId = useId();
  const expandable = children != null && children !== false;
  const toggle = () => setOpen(!open);
  const tooMany = actions.length > ASSISTANT_MAX_ACTIONS;
  useEffect(() => {
    if (tooMany) console.warn(`AssistantBar: at most ${ASSISTANT_MAX_ACTIONS} actions, the rest are not shown`);
  }, [tooMany]);
  const shown = actions.slice(0, ASSISTANT_MAX_ACTIONS);
  return (
    <section
      className={cx("fui-assistant", className)}
      data-tone={tone}
      data-open={expandable && open ? "" : undefined}
      aria-labelledby={titleId}
    >
      <span className="fui-assistant__icon" aria-hidden>
        <Zap />
      </span>
      <h3 className="fui-assistant__title" id={titleId}>
        {expandable ? (
          <button type="button" className="fui-assistant__toggle" aria-expanded={open} aria-controls={contentId} onClick={toggle}>
            {title}
          </button>
        ) : (
          title
        )}
      </h3>
      {/* The title is the toggle for keyboards and screen readers; this second one is for the mouse only. */}
      {expandable && (
        <button type="button" className="fui-assistant__chevron-button" tabIndex={-1} aria-hidden onClick={toggle}>
          <ChevronDown className="fui-assistant__chevron" />
        </button>
      )}
      {description != null && description !== false && <div className="fui-assistant__description">{description}</div>}
      {shown.length > 0 && (
        <div className="fui-assistant__actions">
          {shown.map((action, i) => (
            <AssistantBarButton key={i} action={action} menuAlign="start" />
          ))}
        </div>
      )}
      {expandable && (
        <div id={contentId} className="fui-assistant__content" hidden={!open}>
          {children}
        </div>
      )}
    </section>
  );
}
