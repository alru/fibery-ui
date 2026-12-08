// Copy-to-clipboard icon button: copies a value and confirms with a short toast. Compact (20px) like InlineEdit's
// button, so it fits a text line; where hover exists it shows only on hover of its row or parent, so long lists
// don't fill up with icons. ValueChip: a value behind a pill with its name ("Phone", "LinkedIn"); a click copies the
// value, or opens it when it is a link.
import type {KeyboardEvent, MouseEvent, ReactNode} from "react";
import {Copy} from "lucide-react";
import {cx} from "../cx";
import {IconButton} from "./Button";
import {useKitTexts} from "./KitLang";
import {useToast} from "./Toast";

export type CopyButtonProps = {
  /** Text put on the clipboard. */
  value: string;
  /** Toast after copying, e.g. "Phone copied"; «Скопировано» / "Copied" by default. */
  message?: ReactNode;
  "aria-label"?: string;
  className?: string;
};

/** Icon button that copies `value` and shows `message` in a toast; clicks don't reach a clickable row around it. */
export function CopyButton({value, message, "aria-label": ariaLabel, className}: CopyButtonProps) {
  const toast = useToast();
  const t = useKitTexts();
  const copy = (e: MouseEvent) => {
    // Rows around it usually open a panel on click; copying must not.
    e.stopPropagation();
    navigator.clipboard.writeText(value).then(
      () => toast({message: message ?? t.copied, duration: 2500}),
      () => toast({message: t.copyFailed}),
    );
  };
  return (
    <IconButton
      icon={<Copy />}
      aria-label={ariaLabel ?? t.copy}
      className={cx("fui-copy-button", className)}
      onClick={copy}
      // A row's Enter / Space handler would otherwise swallow the key and open the row instead.
      onKeyDown={(e: KeyboardEvent) => e.stopPropagation()}
    />
  );
}

export type ValueChipProps = {
  /** What the value is, e.g. "Phone"; the value itself shows on hover. */
  label: ReactNode;
  /** Text copied on click (and the hover text). */
  value: string;
  /** Opens this address in a new tab instead of copying, for values that are links. */
  href?: string;
  /** Mark before the label, e.g. a channel's emoji or a 12px icon. */
  icon?: ReactNode;
  /** Toast after copying; «Скопировано» / "Copied" by default. */
  message?: ReactNode;
  className?: string;
};

/**
 * A value behind a neutral pill with its name: a click copies the value with a toast, or, with `href`, opens the link
 * in a new tab. The value shows on hover. Clicks and keys don't reach a clickable row around it.
 */
export function ValueChip({label, value, href, icon, message, className}: ValueChipProps) {
  const toast = useToast();
  const t = useKitTexts();
  const common = {
    className: cx("fui-badge fui-value-chip", className),
    "data-variant": "outline",
    "data-shape": "pill",
    title: value,
    onKeyDown: (e: KeyboardEvent) => e.stopPropagation(),
  };
  if (href) {
    return (
      <a {...common} href={href} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()}>
        {icon}
        {label}
      </a>
    );
  }
  const copy = (e: MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(value).then(
      () => toast({message: message ?? t.copied, duration: 2500}),
      () => toast({message: t.copyFailed}),
    );
  };
  return (
    <button {...common} type="button" aria-label={`${t.copy}: ${value}`} onClick={copy}>
      {icon}
      {label}
    </button>
  );
}
