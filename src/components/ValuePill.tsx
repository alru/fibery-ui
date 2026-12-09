// A field's value in a card as a pill of its kind (owner, 2026-12-09): an outline capsule with a muted icon that says
// what the value is (a briefcase for a job title, a phone), and a copy button inside at the end. A link goes inside as
// a WebLink (its own icon then): a link can't hold the copy button, so the capsule holds both.
import type {ReactNode} from "react";
import {cx} from "../cx";
import {CopyButton} from "./CopyButton";

export type ValuePillProps = {
  /** Lucide icon before the value, muted; leave it out when the child brings its own (a WebLink). */
  icon?: ReactNode;
  /** The value: text, or a WebLink. */
  children: ReactNode;
  /** Text the copy button at the end puts on the clipboard; no button without it. */
  copy?: string;
  /** Toast after copying; «Скопировано» / "Copied" by default. */
  copyMessage?: ReactNode;
  className?: string;
};

/**
 * Outline capsule for a card's value, the size of the other pills there (24px, 14px text): icon, value (wraps
 * anywhere), copy button (always shown, muted; its round fill and full color on hover).
 */
export function ValuePill({icon, children, copy, copyMessage, className}: ValuePillProps) {
  return (
    <span data-copy={copy ? "" : undefined} className={cx("fui-value-pill", className)}>
      {icon && (
        <span className="fui-value-pill__icon" aria-hidden>
          {icon}
        </span>
      )}
      <span className="fui-value-pill__value">{children}</span>
      {copy && <CopyButton value={copy} message={copyMessage} />}
    </span>
  );
}
