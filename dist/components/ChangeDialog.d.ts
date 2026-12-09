import type { ReactNode } from "react";
import { type DialogContentProps, type DialogRecord } from "./Overlay";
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
export declare function ChangeRow({ label, from, children, className, ...field }: ChangeRowProps): import("react").JSX.Element;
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
export declare function Consequences({ items, title, className }: ConsequencesProps): import("react").JSX.Element | null;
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
export declare function ChangeDialog({ title, record, children, submitLabel, submitLabels, onSubmit, submitDisabled, destructive, cancelLabel, onClose, busy, size, ...content }: ChangeDialogProps): import("react").JSX.Element;
