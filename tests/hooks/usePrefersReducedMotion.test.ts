import { act, renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { setReducedMotion } from "../support/setup";
import { usePrefersReducedMotion } from "../../src/hooks/usePrefersReducedMotion";

describe("usePrefersReducedMotion", () => {
  it("is false when the setting is off", () => {
    setReducedMotion(false);
    const { result } = renderHook(() => usePrefersReducedMotion());
    expect(result.current).toBe(false);
  });

  it("is true when the setting is on", () => {
    setReducedMotion(true);
    const { result } = renderHook(() => usePrefersReducedMotion());
    expect(result.current).toBe(true);
  });

  it("follows the change event", () => {
    setReducedMotion(false);
    const { result } = renderHook(() => usePrefersReducedMotion());
    act(() => setReducedMotion(true));
    expect(result.current).toBe(true);
    act(() => setReducedMotion(false));
    expect(result.current).toBe(false);
  });
});
