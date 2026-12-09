// A link to another record (a company, a person, a deal): one arrow after the name, the same for every relation,
// says "this leads to another record" (owner's rule). Router-agnostic: `asChild` dresses the app's router link (e.g.
// TanStack's <Link>) instead of rendering an <a>.
import {cloneElement, forwardRef, isValidElement, type AnchorHTMLAttributes, type ReactElement, type ReactNode} from "react";
import {Slot} from "@radix-ui/react-slot";
import {ArrowUpRight, ChevronRight} from "lucide-react";
import {cx} from "../cx";

export type RelationLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  /** Arrow size to match the text: `"md"` (default) 14px after 14px text, `"sm"` 12px after 13px text and smaller. */
  size?: "sm" | "md";
  /**
   * `"pill"`: inside an outline capsule, like a pill Badge next to it in a card's value, with a chevron instead of the
   * arrow. Plain text by default.
   */
  shape?: "plain" | "pill";
  /** Muted Lucide icon before the name, saying what kind of record it leads to (a company, a deal, a person). */
  icon?: ReactNode;
  /**
   * Renders the single child (a router's link element) with the name wrapper, the arrow and the styles merged in,
   * instead of an `<a>`. The child's own children are the name.
   */
  asChild?: boolean;
};

// The word joiner (U+2060) forbids a line break between the name and the arrow, so the arrow wraps with the last word
// and never stands alone on a new line.
// A pill ends with a chevron instead of the arrow (owner, 2026-12-09): inside a capsule it reads as "open".
const content = (name: ReactNode, pill: boolean, icon: ReactNode) => {
  const Arrow = pill ? ChevronRight : ArrowUpRight;
  return (
    <>
      {icon && (
        <span className="fui-relation-link__icon" aria-hidden>
          {icon}
        </span>
      )}
      <span className="fui-relation-link__name">{name}</span>
      {"⁠"}
      <Arrow className="fui-relation-link__arrow" aria-hidden />
    </>
  );
};

/**
 * A link to a related record: the name, then a muted arrow on the line of its last word. The name wraps (never "…")
 * and alone gets the hover underline; the color is inherited, so it reads in a muted line too. Anything that stands
 * before the name (a person's avatar) goes outside the link.
 */
export const RelationLink = forwardRef<HTMLAnchorElement, RelationLinkProps>(
  ({size = "md", shape = "plain", icon, asChild = false, className, children, ...props}, ref) => {
    const dataShape = shape === "pill" ? "pill" : undefined;
    if (asChild && isValidElement(children)) {
      const child = children as ReactElement<{children?: ReactNode}>;
      return (
        <Slot ref={ref} data-size={size} data-shape={dataShape} className={cx("fui-relation-link", className)} {...props}>
          {cloneElement(child, undefined, content(child.props.children, shape === "pill", icon))}
        </Slot>
      );
    }
    return (
      <a ref={ref} data-size={size} data-shape={dataShape} className={cx("fui-relation-link", className)} {...props}>
        {content(children, shape === "pill", icon)}
      </a>
    );
  },
);
RelationLink.displayName = "RelationLink";
