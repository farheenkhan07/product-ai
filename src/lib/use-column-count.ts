"use client";

import { useEffect, useLayoutEffect, useState } from "react";

/** Desktop width used for the server render, then corrected before paint. */
export const DESKTOP_COLUMNS = 4;

const useIsomorphicLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/**
 * Column count is shared by CSS grid and the row composer, so a slot configured
 * as "after row 2" stays after the second visual row when the layout reflows.
 */
export function useColumnCount(): number {
  const [columns, setColumns] = useState(DESKTOP_COLUMNS);

  useIsomorphicLayoutEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const tablet = window.matchMedia("(min-width: 768px)");

    const read = () => {
      if (desktop.matches) return 4;
      if (tablet.matches) return 3;
      return 2;
    };

    const update = () => setColumns(read());
    update();
    desktop.addEventListener("change", update);
    tablet.addEventListener("change", update);

    return () => {
      desktop.removeEventListener("change", update);
      tablet.removeEventListener("change", update);
    };
  }, []);

  return columns;
}
