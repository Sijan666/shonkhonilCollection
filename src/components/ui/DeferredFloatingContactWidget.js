"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const FloatingContactWidget = dynamic(
  () => import("./FloatingContactWidget"),
  { ssr: false },
);

export default function DeferredFloatingContactWidget() {
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    if ("requestIdleCallback" in window) {
      const idleCallbackId = window.requestIdleCallback(
        () => setShouldLoad(true),
        { timeout: 1500 },
      );

      return () => window.cancelIdleCallback(idleCallbackId);
    }

    const timeoutId = window.setTimeout(() => setShouldLoad(true), 800);
    return () => window.clearTimeout(timeoutId);
  }, []);

  if (!shouldLoad) {
    return null;
  }

  return <FloatingContactWidget />;
}
