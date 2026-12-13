import { describe, expect, it } from "vitest";
import { buildResumeDocument } from "../../../src/pages/resume/resumePdf";
import { resumeMarkdown } from "../../../src/pages/resume/resumeSource";

describe("buildResumeDocument", () => {
  it("turns headings, paragraphs and lists into pdf content", () => {
    const doc = buildResumeDocument(
      "# Name\n\n## Skills\n\nSome **bold** text.\n\n- one\n- two\n",
    );
    const content = doc.content as unknown as Array<Record<string, unknown>>;
    expect(content[0]).toMatchObject({ style: "h1" });
    expect(content[1]).toMatchObject({ style: "h2" });
    expect(content[2]).toHaveProperty("canvas");
    expect(content[3]).toMatchObject({ style: "body" });
    expect(JSON.stringify(content[3])).toContain('"bold":true');
    expect((content[4] as { ul: unknown[] }).ul).toHaveLength(2);
  });

  it("keeps safe links and drops unsafe ones", () => {
    const doc = buildResumeDocument(
      "[ok](https://example.com) [bad](javascript:alert(1))",
    );
    const json = JSON.stringify(doc.content);
    expect(json).toContain('"link":"https://example.com"');
    expect(json).not.toContain("javascript:");
  });

  it("builds a document from the real resume", () => {
    const doc = buildResumeDocument(resumeMarkdown);
    expect((doc.content as unknown[]).length).toBeGreaterThan(15);
    expect(JSON.stringify(doc.content)).toContain("Backbase");
  });
});
