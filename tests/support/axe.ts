import axe from "axe-core";

/**
 * Runs axe-core on `container` and throws if any rule is violated.
 * The color contrast rule is off because jsdom cannot compute colors (contrast is checked in UAT-15.5).
 */
export async function expectNoAxeViolations(container: Element): Promise<void> {
  const results = await axe.run(container, {
    rules: { "color-contrast": { enabled: false } },
  });
  if (results.violations.length > 0) {
    const report = results.violations
      .map(
        (violation) =>
          `${violation.id}: ${violation.help}\n` +
          violation.nodes.map((node) => `  ${node.html}`).join("\n"),
      )
      .join("\n");
    throw new Error(
      `axe-core found ${results.violations.length} violation(s):\n${report}`,
    );
  }
}
