// The parts of a dialog that changes an existing record (a stage, a company, an owner, a date), so every such dialog
// reads the same: the record line under the title (DialogContent `record`), "field: was → becomes" rows, a short list
// of what else happens, and ChangeDialog — the frame that puts them together with the usual size, anchor and keys.
import type {KeyboardEvent, ReactNode} from "react";
import {ArrowRight} from "lucide-react";
import {cx} from "../cx";
import {Button} from "./Button";
import {Field} from "./Form";
import {useKitTexts} from "./KitLang";
import {Dialog, DialogContent, DialogFooter, type DialogContentProps, type DialogRecord} from "./Overlay";

export type ChangeRowProps = {
  /** The field's name, as in the label column of the form's other fields. */
  label: ReactNode;
  /** The current value, read-only: a badge, a name, a date. `null` shows "—". */
  from: ReactNode;
  /** The new value: a control (select, segmented control), or the value itself when the target is known in advance. */
  children: ReactNode;
  required?: boolean;
  error?: ReactNode;
  hint?: ReactNode;
  htmlFor?: string;
  className?: string;
};

/** One field of a change dialog as "label: was → becomes", aligned with the dialog's `layout="side"` fields. */
export function ChangeRow({label, from, children, className, ...field}: ChangeRowProps) {
  const t = useKitTexts();
  return (
    <Field layout="side" label={label} className={className} {...field}>
      <div className="fui-change-row">
        <span className="fui-change-row__from">{from ?? "—"}</span>
        <span className="fui-visually-hidden">{t.changesTo}</span>
        <ArrowRight className="fui-change-row__arrow" aria-hidden />
        <div className="fui-change-row__to">{children}</div>
      </div>
    </Field>
  );
}

/** One thing that happens besides the change itself. */
export type Consequence = {
  /** One short line: "2 planned activities are cancelled". */
  text: ReactNode;
  /** `"warning"`: something the user may not want (a deal left without a return), with a yellow mark. */
  tone?: "default" | "warning";
  /** A control at the end of the line that undoes it, e.g. a "keep them" checkbox. */
  action?: ReactNode;
};

export type ConsequencesProps = {
  /** Falsy entries are skipped, so a list can be written with conditions inline. Nothing to show: nothing renders. */
  items: readonly (Consequence | false | null | undefined)[];
  /** «Последствия» / "What happens" by default. */
  title?: ReactNode;
  className?: string;
};

/** What else a change does, one short line each, right before the dialog's buttons. */
export function Consequences({items, title, className}: ConsequencesProps) {
  const t = useKitTexts();
  const shown = items.filter((item): item is Consequence => !!item);
  if (shown.length === 0) return null;
  return (
    <section className={cx("fui-consequences", className)}>
      <p className="fui-consequences__title">{title ?? t.consequences}</p>
      <ul className="fui-consequences__list">
        {shown.map((item, i) => (
          <li key={i} className="fui-consequences__item" data-tone={item.tone === "warning" ? "warning" : undefined}>
            <span className="fui-consequences__mark" aria-hidden />
            <span className="fui-consequences__text">{item.text}</span>
            {item.action && <span className="fui-consequences__action">{item.action}</span>}
          </li>
        ))}
      </ul>
    </section>
  );
}

export type ChangeDialogProps = Pick<DialogContentProps, "onInteractOutside" | "onOpenAutoFocus"> & {
  /** The action, worded as the menu item that opened it, without the "…": "Change stage", "Put on hold". */
  title: ReactNode;
  /** The record being changed (DialogContent `record`). */
  record?: DialogRecord;
  /** ChangeRow(s), required fields, optional ones, then Consequences. */
  children: ReactNode;
  /** The primary button: verb and target, "Move to On Hold". */
  submitLabel: ReactNode;
  /** Every label the primary button may show as the form changes: it keeps the widest one's width. */
  submitLabels?: ReactNode[];
  onSubmit: () => void;
  submitDisabled?: boolean;
  /** Red primary for a change that destroys data. */
  destructive?: boolean;
  /** «Отмена» / "Cancel" by default; e.g. «Пропустить» / "Skip" for a dialog that follows an action already done. */
  cancelLabel?: ReactNode;
  /** The secondary button, Esc and × all call it (never while `busy`). */
  onClose: () => void;
  /** A write runs: a spinner on the primary, the fields disabled, nothing closes the dialog. */
  busy?: boolean;
  /** 520px (default) or 720px. */
  size?: "md" | "lg";
};

/**
 * A dialog that changes a record, always open while mounted: anchored at the top (a block opening below never moves
 * the title), the record line, the body, and the footer — the secondary button, then the primary of a steady width.
 * Ctrl+Enter (⌘+Enter) presses the primary from anywhere in it.
 */
export function ChangeDialog({
  title,
  record,
  children,
  submitLabel,
  submitLabels,
  onSubmit,
  submitDisabled,
  destructive,
  cancelLabel,
  onClose,
  busy,
  size = "md",
  ...content
}: ChangeDialogProps) {
  const t = useKitTexts();
  const submit = () => {
    if (!busy && !submitDisabled) onSubmit();
  };
  // A key a control handled itself (a picker choosing a row) is left to it.
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key !== "Enter" || !(event.ctrlKey || event.metaKey) || event.defaultPrevented) return;
    event.preventDefault();
    submit();
  };
  return (
    <Dialog open onOpenChange={(open) => !open && !busy && onClose()}>
      <DialogContent title={title} record={record} size={size} anchor="top" closeButton={!busy} onKeyDown={onKeyDown} {...content}>
        <fieldset disabled={busy} className="fui-change-dialog__body">
          {children}
        </fieldset>
        <DialogFooter>
          <Button variant="ghost" onClick={onClose} disabled={busy}>
            {cancelLabel ?? t.cancel}
          </Button>
          <Button
            variant={destructive ? "destructive" : "primary"}
            onClick={submit}
            loading={busy}
            disabled={submitDisabled}
            widthOf={submitLabels}
            title="Ctrl+Enter"
          >
            {submitLabel}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
