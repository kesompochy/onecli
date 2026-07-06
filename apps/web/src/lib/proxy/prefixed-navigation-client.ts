"use client";

import {
  useRouter as useOriginalRouter,
  usePathname as useOriginalPathname,
} from "next/dist/client/components/navigation";
import { usePrefix } from "./prefix-context";

function prefixPath(prefix: string, path: string): string {
  if (!prefix) return path;
  if (path.startsWith("/")) return prefix + path;
  return path;
}

export function usePathname(): string {
  const pathname = useOriginalPathname();
  const prefix = usePrefix();
  if (prefix && pathname.startsWith(prefix)) {
    return pathname.slice(prefix.length) || "/";
  }
  return pathname;
}

export function useRouter() {
  const router = useOriginalRouter();
  const prefix = usePrefix();
  if (!prefix) return router;
  return {
    back: router.back.bind(router),
    forward: router.forward.bind(router),
    refresh: router.refresh.bind(router),
    push: (href: string, options?: Parameters<typeof router.push>[1]) =>
      router.push(prefixPath(prefix, href), options),
    replace: (href: string, options?: Parameters<typeof router.replace>[1]) =>
      router.replace(prefixPath(prefix, href), options),
    prefetch: (href: string, options?: Parameters<typeof router.prefetch>[1]) =>
      router.prefetch(prefixPath(prefix, href), options),
  };
}
