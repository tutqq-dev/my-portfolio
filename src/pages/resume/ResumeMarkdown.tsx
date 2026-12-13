import type { ReactNode } from "react";
import type { Token, Tokens } from "marked";
import { itemInlineTokens, parseBlocks, safeHref } from "./resumeSource";

function renderInline(tokens: Token[] | undefined): ReactNode[] {
  return (tokens ?? []).map((token, index) => {
    switch (token.type) {
      case "strong":
        return (
          <strong key={index}>
            {renderInline((token as Tokens.Strong).tokens)}
          </strong>
        );
      case "em":
        return <em key={index}>{renderInline((token as Tokens.Em).tokens)}</em>;
      case "codespan":
        return <code key={index}>{(token as Tokens.Codespan).text}</code>;
      case "br":
        return <br key={index} />;
      case "link": {
        const link = token as Tokens.Link;
        const href = safeHref(link.href);
        const label = renderInline(link.tokens);
        return href ? (
          <a key={index} href={href} target="_blank" rel="noopener noreferrer">
            {label}
          </a>
        ) : (
          <span key={index}>{label}</span>
        );
      }
      default: {
        const text = token as Tokens.Text;
        return text.tokens ? (
          <span key={index}>{renderInline(text.tokens)}</span>
        ) : (
          <span key={index}>{text.text}</span>
        );
      }
    }
  });
}

/** Style class of each markdown heading depth. Written out in full so the source check can find them. */
const HEADING_CLASS: Record<number, string> = {
  1: "resume-md-h1",
  2: "resume-md-h2",
  3: "resume-md-h3",
};

function renderBlock(token: Token, index: number): ReactNode {
  switch (token.type) {
    case "heading": {
      const { depth, tokens } = token as Tokens.Heading;
      // The page already has a hidden level 1 heading, so the name is an h2 and each level moves down by one.
      const Tag = `h${Math.min(depth + 1, 6)}` as "h2";
      return (
        <Tag key={index} className={HEADING_CLASS[depth]}>
          {renderInline(tokens)}
        </Tag>
      );
    }
    case "paragraph":
      return (
        <p key={index}>{renderInline((token as Tokens.Paragraph).tokens)}</p>
      );
    case "list":
      return (
        <ul key={index}>
          {(token as Tokens.List).items.map((item, itemIndex) => (
            <li key={itemIndex}>{renderInline(itemInlineTokens(item))}</li>
          ))}
        </ul>
      );
    case "hr":
      return <hr key={index} />;
    default:
      return null;
  }
}

export interface ResumeMarkdownProps {
  markdown: string;
}

/** The résumé markdown as a printable page. Tokens become elements, so no raw HTML is ever inserted. */
export function ResumeMarkdown({ markdown }: ResumeMarkdownProps) {
  return (
    <article className="resume-markdown" data-testid="resume-markdown">
      {parseBlocks(markdown).map(renderBlock)}
    </article>
  );
}
