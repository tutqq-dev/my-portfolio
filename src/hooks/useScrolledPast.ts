import { useEffect, useState } from "react";

/** Returns true while the vertical scroll offset is `offset` or more. */
export function useScrolledPast(offset: number): boolean {
  const [scrolledPast, setScrolledPast] = useState<boolean>(
    () => window.scrollY >= offset,
  );

  useEffect(() => {
    const update = (): void => setScrolledPast(window.scrollY >= offset);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [offset]);

  return scrolledPast;
}
