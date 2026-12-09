import { type AnchorHTMLAttributes } from "react";
export type WebLinkProps = AnchorHTMLAttributes<HTMLAnchorElement>;
/**
 * An external link: link icon, then the text in the accent blue; wraps anywhere (long URLs), underlined on hover, opens
 * in a new tab without the opener. Pass the shown text as children, e.g. the URL without its scheme.
 */
export declare const WebLink: import("react").ForwardRefExoticComponent<WebLinkProps & import("react").RefAttributes<HTMLAnchorElement>>;
