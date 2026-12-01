"use client";

import { useCallback, useEffect, useState } from "react";

/**
 * Reports once when the element first enters the viewport.
 * Returns a callback ref (not a ref object) so reading `inView` during render is safe.
 */
export function useInView(threshold = 0.15) {
  const [node, setNode] = useState<Element | null>(null);
  const [inView, setInView] = useState(false);

  const ref = useCallback((el: Element | null) => setNode(el), []);

  useEffect(() => {
    if (!node) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold }
    );
    obs.observe(node);
    return () => obs.disconnect();
  }, [node, threshold]);

  return { ref, inView };
}
