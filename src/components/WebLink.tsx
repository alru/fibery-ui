// A link to a web page outside the app (a URL field's value): blue with a link icon before it, so it reads apart from
// RelationLink, which leads to another record inside the app. Opens in a new tab.
import {cloneElement, forwardRef, isValidElement, type AnchorHTMLAttributes, type ReactNode} from "react";
import {Link as LinkIcon} from "lucide-react";
import {cx} from "../cx";

export type WebLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  /** Icon instead of the link icon, e.g. an envelope for a `mailto:` address (pass `target={undefined}` there). */
  icon?: ReactNode;
  /** `"pill"`: in a capsule with a grey ring, like the other pill values of a card, blue on hover. Plain text by default. */
  shape?: "plain" | "pill";
};

/**
 * An external link: link icon, then the text in the accent blue; wraps anywhere (long URLs), underlined on hover (a pill
 * fills instead), opens in a new tab without the opener. Pass the shown text as children, e.g. the URL without its
 * scheme.
 */
export const WebLink = forwardRef<HTMLAnchorElement, WebLinkProps>(({shape = "plain", icon, className, children, ...props}, ref) => (
  <a
    ref={ref}
    target="_blank"
    rel="noopener noreferrer"
    data-shape={shape === "pill" ? "pill" : undefined}
    className={cx("fui-web-link", className)}
    {...props}
  >
    {isValidElement<{className?: string}>(icon) ? (
      cloneElement(icon, {className: cx("fui-web-link__icon", icon.props.className), "aria-hidden": true} as object)
    ) : (
      <LinkIcon className="fui-web-link__icon" aria-hidden />
    )}
    {/* The word joiner keeps the icon on the line of the text's first word. */}
    {"⁠"}
    <span className="fui-web-link__text">{children}</span>
  </a>
));
WebLink.displayName = "WebLink";
