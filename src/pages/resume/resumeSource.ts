import { marked, type Token, type Tokens } from "marked";
import resumeSource from "../../assets/resume.md?raw";

/** The résumé source text. Replacing src/assets/resume.md updates the page and the PDF. */
export const resumeMarkdown: string = resumeSource;

/** The block tokens of a markdown text, without blank-line tokens. */
export function parseBlocks(markdown: string): Token[] {
  return marked.lexer(markdown).filter((token) => token.type !== "space");
}

/** The inline tokens of a list item, whether the item is tight or loose. */
export function itemInlineTokens(item: Tokens.ListItem): Token[] {
  return item.tokens.flatMap((child) =>
    child.type === "text" && "tokens" in child && child.tokens
      ? child.tokens
      : [child],
  );
}

const SAFE_LINK = /^(https?:|mailto:)/i;

/** A link target is kept only when it is http, https or mailto. */
export function safeHref(href: string): string | undefined {
  return SAFE_LINK.test(href) ? href : undefined;
}

/** The download file name of the generated PDF. */
export const RESUME_PDF_FILE_NAME = "CV_TruongQuangQuocTu.pdf";
