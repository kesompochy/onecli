"use client";

import OriginalLink from "next/dist/client/link";
import { useLinkStatus } from "next/dist/client/link";
import type { ComponentProps } from "react";
import { forwardRef } from "react";
import { usePrefix } from "./prefix-context";

type LinkProps = ComponentProps<typeof OriginalLink>;

function prefixHref(prefix: string, href: LinkProps["href"]): LinkProps["href"] {
  if (!prefix) return href;
  if (typeof href === "string") {
    if (href.startsWith("/")) return prefix + href;
    return href;
  }
  if (href.pathname?.startsWith("/")) {
    return { ...href, pathname: prefix + href.pathname };
  }
  return href;
}

const PrefixedLink = forwardRef<HTMLAnchorElement, LinkProps>(
  function PrefixedLink({ href, ...props }, ref) {
    const prefix = usePrefix();
    return <OriginalLink ref={ref} href={prefixHref(prefix, href)} {...props} />;
  },
);

export default PrefixedLink;
export { useLinkStatus };
export type { LinkProps };
