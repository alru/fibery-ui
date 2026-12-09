import { type AnchorHTMLAttributes, type ReactNode } from "react";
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
export declare const WebLink: import("react").ForwardRefExoticComponent<AnchorHTMLAttributes<HTMLAnchorElement> & {
    /** Icon instead of the link icon, e.g. an envelope for a `mailto:` address (pass `target={undefined}` there). */
    icon?: ReactNode;
    /** `"pill"`: in a capsule with a grey ring, like the other pill values of a card, blue on hover. Plain text by default. */
    shape?: "plain" | "pill";
} & import("react").RefAttributes<HTMLAnchorElement>>;
