import { act, renderHook } from "@testing-library/react";
import fc from "fast-check";
import { afterEach, describe, it, expect } from "vitest";
import { useScrolledPast } from "../../src/hooks/useScrolledPast";

function setScrollY(value: number): void {
  Object.defineProperty(window, "scrollY", {
    value,
    configurable: true,
    writable: true,
  });
}

describe("useScrolledPast properties", () => {
  afterEach(() => setScrollY(0));

  // Feature: portfolio-rebuild, Property 10: The sticky appearance follows the 20 px threshold
  // **Validates: Requirements 3.7, 3.8**
  it("returns true after a scroll event exactly when the offset is 20 or more", () => {
    const offsets = fc.oneof(
      fc.integer({ min: 0, max: 10000 }),
      fc.double({ min: 0, max: 10000, noNaN: true, noDefaultInfinity: true }),
      fc.constantFrom(19, 20, 21),
    );

    fc.assert(
      fc.property(offsets, (offset) => {
        setScrollY(0);
        const { result, unmount } = renderHook(() => useScrolledPast(20));
        act(() => {
          setScrollY(offset);
          window.dispatchEvent(new Event("scroll"));
        });
        const actual = result.current;
        unmount();
        expect(actual).toBe(offset >= 20);
      }),
      { numRuns: 150 },
    );
  });
});
