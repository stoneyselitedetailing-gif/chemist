"use client";

import { useEffect, useState } from "react";
import { openStatus, type OpenStatus } from "./hours";

/**
 * Live open/closed status in Perth time. Returns null until mounted so the
 * server-rendered HTML never disagrees with the visitor's clock.
 */
export function useOpenStatus(): OpenStatus | null {
  const [status, setStatus] = useState<OpenStatus | null>(null);
  useEffect(() => {
    const update = () => setStatus(openStatus());
    update();
    const id = setInterval(update, 60_000);
    return () => clearInterval(id);
  }, []);
  return status;
}
