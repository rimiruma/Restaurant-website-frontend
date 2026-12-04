"use client";

import { useState } from "react";
import Image from "next/image";

const FALLBACK_IMAGE = "/Images/Italian-Pizza.png";

function isValidImageSrc(src) {
  if (typeof src !== "string") return false;
  const trimmed = src.trim();
  return (
    trimmed.startsWith("/") ||
    trimmed.startsWith("https://") ||
    trimmed.startsWith("http://")
  );
}

/**
 * Renders a menu item image with URL validation and an automatic local fallback
 * so invalid or broken external URLs do not crash Next.js Image rendering.
 */
export default function MenuImage({ src, alt, fallback = FALLBACK_IMAGE, ...props }) {
  const [failedSrc, setFailedSrc] = useState(null);
  const valid = isValidImageSrc(src);
  const resolvedSrc = valid && failedSrc !== src ? src.trim() : fallback;
  const isExternal = resolvedSrc.startsWith("http://") || resolvedSrc.startsWith("https://");

  return (
    <Image
      {...props}
      src={resolvedSrc}
      alt={alt || "Menu item"}
      unoptimized={isExternal}
      onError={() => {
        if (resolvedSrc !== fallback) {
          setFailedSrc(src);
        }
      }}
    />
  );
}
