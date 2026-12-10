import { type ReactElement } from "react";
export declare const PINNED_ATTR = "data-fui-pinned";
/**
 * Custom scrollbar for one scroll box. Put `ref` and `onScroll` on the box (plus the `fui-scroll` class), and render
 * `thumb` as a sibling inside a positioned ancestor: it is placed against the box's `offsetTop`. `inset` keeps the
 * thumb this far inside the box's top and bottom edges (clear of rounded corners); a fixed number per call site.
 * While the thumb is shown the box carries `data-scrolls`, so CSS can make room for the thumb only then.
 */
export declare function useScrollThumb<T extends HTMLElement>(inset: number, thumbClassName?: string): {
    ref: (box: T | null) => void;
    onScroll: () => void;
    thumb: ReactElement<any, string | import("react").JSXElementConstructor<any>>;
};
