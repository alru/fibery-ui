// How a metric's change against the previous period is written on a MetricCard. Pure, without imports: Node tests
// use it as is.

/**
 * Signed change for a metric card: "+7", "−6" (a true minus, as wide as the plus in tabular digits), "0". No color
 * goes with it: whether growth is good depends on the metric.
 *
 * @param delta - the value minus the previous one
 * @param format - writes the change's size (never negative), e.g. with the app's digit grouping; default: as is
 * @param unit - written after the number with a non-breaking space: "pp" → "+3 pp"
 */
export function formatDelta(delta: number, format?: (size: number) => string, unit?: string): string {
  const size = Math.abs(delta);
  const number = !Number.isFinite(delta) || delta === 0 ? "0" : `${delta > 0 ? "+" : "−"}${format ? format(size) : size}`;
  return unit ? `${number}\u00a0${unit}` : number;
}
