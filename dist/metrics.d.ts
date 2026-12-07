/**
 * Signed change for a metric card: "+7", "−6" (a true minus, as wide as the plus in tabular digits), "0". Whether
 * growth is good depends on the metric, so the color is the card's business (`MetricCompare.better`).
 *
 * @param delta - the value minus the previous one
 * @param format - writes the change's size (never negative), e.g. with the app's digit grouping; default: as is
 * @param unit - written after the number with a non-breaking space: "pp" → "+3 pp"
 * @param sign - `false` leaves the sign out, where an arrow already says the direction: "7", "6"
 */
export declare function formatDelta(delta: number, format?: (size: number) => string, unit?: string, sign?: boolean): string;
