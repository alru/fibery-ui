// Metric card of a stats page: a number with what it counts and how, and how it moved against the previous period.
import {useId, type ReactNode} from "react";
import {ArrowDown, ArrowUp, CircleHelp} from "lucide-react";
import {cx} from "../cx";
import {formatDelta} from "../metrics";
import {Skeleton} from "./States";
import {Tooltip} from "./Overlay";
import {useKitTexts} from "./KitLang";

export type MetricCompare = {
  /** The previous period's value, as shown: «было 11» / "was 11". */
  prev: ReactNode;
  /** Value minus `prev`; written with its sign and an arrow, never colored. */
  delta: number;
  /** Writes the change's size (never negative), e.g. hours with the app's digit grouping; default: the number as is. */
  format?: (size: number) => string;
  /** After the change: "pp" for a rate in percent → «было 40% · ↑ 3 pp». */
  unit?: string;
  /**
   * Which way is good: `"up"` (default; replies, deals signed) or `"down"` (deals lost). The arrow and the change are
   * green when the value moved the good way, red when the bad way; no change stays muted.
   */
  better?: "up" | "down";
};

export type MetricCardProps = {
  /** The number, e.g. 163 or "760 h". */
  value: ReactNode;
  /** What it counts: "Deals in progress". */
  label: ReactNode;
  /** How it is counted, in one line under the label: a number without its definition is a guess. */
  definition: ReactNode;
  /**
   * `"line"` (default): the definition stays in view under the label. `"hint"`: a "?" after the label shows it on
   * hover; screen readers still get it with the label.
   */
  definitionAs?: "line" | "hint";
  /**
   * The previous period: «было 11 · ↑ 7». `null` keeps the line's room empty (a period with nothing to compare,
   * e.g. "all time"), so cards don't change height when the period changes; leave it out for metrics that never
   * compare ("right now").
   */
  compare?: MetricCompare | null;
  /**
   * One more muted line under the definition, e.g. "3 more without a return date". In a clickable card a link or
   * button here stays its own control: a click on it doesn't open the card's target.
   */
  note?: ReactNode;
  /** Makes the whole card clickable, e.g. to open the list behind the number. */
  onClick?: () => void;
  /** A grey block in place of the number while data loads; the rest of the card keeps its place. */
  loading?: boolean;
  className?: string;
};

/**
 * A flat sheet (like `Card variant="flat"`): the number in 24px monospace digits, the label, its definition, and the
 * comparison line pinned to the bottom, so cards in a row line up. The change follows its arrow without a sign, both
 * green or red by `better` — by whether the move is good, not by its sign: growth of lost deals is bad.
 */
export function MetricCard({
  value,
  label,
  definition,
  definitionAs = "line",
  compare,
  note,
  onClick,
  loading,
  className,
}: MetricCardProps) {
  const t = useKitTexts();
  const id = useId();
  const Arrow = compare && compare.delta > 0 ? ArrowUp : compare && compare.delta < 0 ? ArrowDown : null;
  const good = compare && compare.delta !== 0 && Number.isFinite(compare.delta) ? (compare.delta > 0) === ((compare.better ?? "up") === "up") : null;
  return (
    <div className={cx("fui-metric", className)} data-interactive={onClick ? "" : undefined}>
      {/* The click target lies under the content (see the CSS), so a link in the note stays its own control; its name
          and description come from the card's text. */}
      {onClick && (
        <button
          type="button"
          className="fui-metric__hit"
          aria-labelledby={`${id}-value ${id}-label`}
          aria-describedby={[definitionAs === "line" && `${id}-definition`, compare && `${id}-compare`].filter(Boolean).join(" ") || undefined}
          onClick={onClick}
        />
      )}
      <span id={`${id}-value`} className="fui-metric__value">
        {loading ? <Skeleton className="fui-metric__skeleton" /> : value}
      </span>
      {definitionAs === "hint" ? (
        <span id={`${id}-label`} className="fui-metric__label">
          {label}
          <span className="fui-visually-hidden">{definition}</span>
          {/* Hover only: the hidden text above is what screen readers get. */}
          <Tooltip content={definition}>
            <span className="fui-metric__hint" aria-hidden>
              <CircleHelp />
            </span>
          </Tooltip>
        </span>
      ) : (
        <>
          <span id={`${id}-label`} className="fui-metric__label">
            {label}
          </span>
          <span id={`${id}-definition`} className="fui-metric__definition">
            {definition}
          </span>
        </>
      )}
      {note != null && <span className="fui-metric__note">{note}</span>}
      {compare !== undefined && (
        <span id={`${id}-compare`} className="fui-metric__compare">
          {compare && !loading && (
            <>
              {t.was} {compare.prev} ·
              <span className="fui-metric__delta" data-trend={good === null ? undefined : good ? "good" : "bad"}>
                {Arrow && <Arrow aria-hidden />}
                {/* Screen readers don't get the arrow: the sign stays in the text they read. */}
                <span aria-hidden>{formatDelta(compare.delta, compare.format, compare.unit, false)}</span>
                <span className="fui-visually-hidden">{formatDelta(compare.delta, compare.format, compare.unit)}</span>
              </span>
            </>
          )}
        </span>
      )}
    </div>
  );
}
