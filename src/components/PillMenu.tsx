// A value pill that can be switched in place: the pill exactly as it reads elsewhere, then a round grey-ringed button
// with a chevron that opens a menu of other values (a status, a stage). The pill itself is not the trigger, so its
// hint "?" keeps working and the value looks the same for those who can and can't change it.
// The round button is also exported alone (CircleButton) for other actions on a pill, e.g. "move to another company".
import {forwardRef, type ButtonHTMLAttributes, type ReactNode} from "react";
import {ChevronDown} from "lucide-react";
import {cx} from "../cx";
import {DropdownMenu, DropdownMenuContent, DropdownMenuTrigger} from "./Overlay";

export type CircleButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  /** The icon inside, e.g. `<ArrowRightLeft />`. */
  children: ReactNode;
  /** Accessible name; the button has no text. */
  "aria-label": string;
};

/**
 * The round grey-ringed icon button that follows a pill: 20px (24px in a card's field, the height of the pill there),
 * fills on hover and while its menu is open. Forwards its ref, so it works inside Tooltip and as an `asChild` trigger.
 */
export const CircleButton = forwardRef<HTMLButtonElement, CircleButtonProps>(({type = "button", className, ...props}, ref) => (
  <button ref={ref} type={type} className={cx("fui-circle-button", className)} {...props} />
));
CircleButton.displayName = "CircleButton";

export type PillMenuProps = {
  /** The value as a pill (a Badge / OptionBadge), unchanged. */
  children: ReactNode;
  /** Accessible name of the round button, e.g. "Change status". */
  label: string;
  /** The menu's rows: DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator. */
  menu: ReactNode;
  /** Menu alignment to the button; `"start"` by default. */
  align?: "start" | "center" | "end";
  disabled?: boolean;
  className?: string;
};

/** Pill + a CircleButton with a chevron that opens the menu. */
export function PillMenu({children, label, menu, align = "start", disabled, className}: PillMenuProps) {
  return (
    <span className={cx("fui-pill-menu", className)}>
      {children}
      <DropdownMenu>
        <DropdownMenuTrigger asChild disabled={disabled}>
          <CircleButton aria-label={label}>
            <ChevronDown aria-hidden />
          </CircleButton>
        </DropdownMenuTrigger>
        <DropdownMenuContent align={align}>{menu}</DropdownMenuContent>
      </DropdownMenu>
    </span>
  );
}
