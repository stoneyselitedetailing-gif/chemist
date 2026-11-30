"use client";

import { useLinkStatus } from "next/link";

/**
 * Small dot shown inside a nav link while its page is loading, so a tap on a
 * slow connection never feels dead. Must be rendered inside the <Link>.
 */
export function LinkPending() {
  const { pending } = useLinkStatus();
  return (
    <span
      aria-hidden
      className={`ml-1.5 inline-block size-1.5 rounded-full bg-amber align-middle transition-opacity duration-150 ${
        pending ? "animate-pulse opacity-100" : "opacity-0"
      }`}
    />
  );
}
