// A value pill that can be switched in place: the pill exactly as it reads elsewhere, then a round grey-ringed button
// with a chevron that opens a menu of other values (a status, a stage). The pill itself is not the trigger, so its
// hint "?" keeps working and the value looks the same for those who can and can't change it.
import type {ReactNode} from "react";
import {ChevronDown} from "lucide-react";
import {cx} from "../cx";
import {DropdownMenu, DropdownMenuContent, DropdownMenuTrigger} from "./Overlay";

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

/**
 * Pill + a 20px round button (24px in a card's field, the height of the pill there) with a grey ring and a chevron;
 * the button fills on hover and while the menu is open.
 */
export function PillMenu({children, label, menu, align = "start", disabled, className}: PillMenuProps) {
  return (
    <span className={cx("fui-pill-menu", className)}>
      {children}
      <DropdownMenu>
        <DropdownMenuTrigger asChild disabled={disabled}>
          <button type="button" className="fui-pill-menu__button" aria-label={label}>
            <ChevronDown aria-hidden />
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align={align}>{menu}</DropdownMenuContent>
      </DropdownMenu>
    </span>
  );
}
