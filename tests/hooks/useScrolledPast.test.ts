import { act, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { useScrolledPast } from "../../src/hooks/useScrolledPast";

describe("useScrolledPast", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    Object.defineProperty(window, "scrollY", {
      value: 0,
      configurable: true,
      writable: true,
    });
  });

  it("adds exactly one passive scroll listener and removes the same one", () => {
    const add = vi.spyOn(window, "addEventListener");
    const remove = vi.spyOn(window, "removeEventListener");

    const { unmount } = renderHook(() => useScrolledPast(20));

    const added = add.mock.calls.filter(([type]) => type === "scroll");
    expect(added).toHaveLength(1);
    expect(added[0]?.[2]).toEqual({ passive: true });

    unmount();

    const removed = remove.mock.calls.filter(([type]) => type === "scroll");
    expect(removed).toHaveLength(1);
    expect(removed[0]?.[1]).toBe(added[0]?.[1]);
  });

  it("follows the scroll offset against the threshold", () => {
    Object.defineProperty(window, "scrollY", {
      value: 0,
      configurable: true,
      writable: true,
    });
    const { result } = renderHook(() => useScrolledPast(20));
    expect(result.current).toBe(false);

    for (const [offset, expected] of [
      [19, false],
      [20, true],
      [21, true],
      [0, false],
    ] as const) {
      act(() => {
        Object.defineProperty(window, "scrollY", {
          value: offset,
          configurable: true,
          writable: true,
        });
        window.dispatchEvent(new Event("scroll"));
      });
      expect(result.current).toBe(expected);
    }
  });

  it("reads the offset on mount", () => {
    Object.defineProperty(window, "scrollY", {
      value: 50,
      configurable: true,
      writable: true,
    });
    const { result } = renderHook(() => useScrolledPast(20));
    expect(result.current).toBe(true);
  });
});
