"use client";

import OriginalImage from "next/dist/shared/lib/image-external";
import type { ComponentProps } from "react";
import { forwardRef } from "react";
import { usePrefix } from "./prefix-context";

type ImageProps = ComponentProps<typeof OriginalImage>;

const PrefixedImage = forwardRef<HTMLImageElement, ImageProps>(
  function PrefixedImage({ src, ...props }, ref) {
    const prefix = usePrefix();
    let prefixedSrc = src;
    if (prefix && typeof src === "string" && src.startsWith("/") && !src.startsWith("//")) {
      prefixedSrc = prefix + src;
    }
    return <OriginalImage ref={ref} src={prefixedSrc} {...props} />;
  },
);

export default PrefixedImage;
