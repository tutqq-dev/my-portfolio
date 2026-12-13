import type { Token, Tokens } from "marked";
import type {
  Content,
  TDocumentDefinitions,
  TVirtualFileSystem,
} from "pdfmake/interfaces";
import {
  itemInlineTokens,
  parseBlocks,
  RESUME_PDF_FILE_NAME,
  safeHref,
} from "./resumeSource";

interface Run {
  text: string;
  bold?: boolean;
  italics?: boolean;
  link?: string;
  color?: string;
  decoration?: "underline";
}

/** A4 is 595 pt wide. The margin is 0.5 inch, the usual size for a one-page résumé. */
const PAGE_MARGIN_PT = 36;
const PAGE_WIDTH_PT = 595 - 2 * PAGE_MARGIN_PT;
const LINK_COLOR = "#1a5fb4";

/** Inline tokens as pdfmake text runs, carrying bold, italic and link style down. */
function inlineRuns(
  tokens: Token[] | undefined,
  style: { bold?: boolean; italics?: boolean } = {},
): Run[] {
  return (tokens ?? []).flatMap((token): Run[] => {
    switch (token.type) {
      case "strong":
        return inlineRuns((token as Tokens.Strong).tokens, {
          ...style,
          bold: true,
        });
      case "em":
        return inlineRuns((token as Tokens.Em).tokens, {
          ...style,
          italics: true,
        });
      case "br":
        return [{ text: "\n", ...style }];
      case "link": {
        const link = token as Tokens.Link;
        const href = safeHref(link.href);
        const runs = inlineRuns(link.tokens, style);
        return href
          ? runs.map((run) => ({
              ...run,
              link: href,
              color: LINK_COLOR,
              decoration: "underline" as const,
            }))
          : runs;
      }
      default: {
        const text = token as Tokens.Text;
        return text.tokens
          ? inlineRuns(text.tokens, style)
          : [{ text: text.text, ...style }];
      }
    }
  });
}

function blockContent(token: Token): Content[] {
  switch (token.type) {
    case "heading": {
      const { depth, tokens } = token as Tokens.Heading;
      const heading: Content = {
        text: inlineRuns(tokens),
        style: `h${depth}`,
      };
      return depth === 2
        ? [
            heading,
            {
              canvas: [
                {
                  type: "line",
                  x1: 0,
                  y1: 0,
                  x2: PAGE_WIDTH_PT,
                  y2: 0,
                  lineWidth: 0.7,
                  lineColor: "#444444",
                },
              ],
              margin: [0, 2, 0, 3],
            },
          ]
        : [heading];
    }
    case "paragraph":
      return [
        {
          text: inlineRuns((token as Tokens.Paragraph).tokens),
          style: "body",
        },
      ];
    case "list":
      return [
        {
          ul: (token as Tokens.List).items.map((item) => ({
            text: inlineRuns(itemInlineTokens(item)),
            style: "body",
          })),
          margin: [0, 0, 0, 2],
        },
      ];
    default:
      return [];
  }
}

/** Builds the pdfmake document for a résumé markdown text. Pure, so tests need no PDF engine. */
export function buildResumeDocument(markdown: string): TDocumentDefinitions {
  return {
    info: { title: "Resume" },
    pageSize: "A4",
    pageMargins: [
      PAGE_MARGIN_PT,
      PAGE_MARGIN_PT,
      PAGE_MARGIN_PT,
      PAGE_MARGIN_PT,
    ],
    defaultStyle: { font: "Roboto", fontSize: 10, lineHeight: 1.1 },
    styles: {
      h1: { fontSize: 18, bold: true, margin: [0, 0, 0, 2] },
      h2: { fontSize: 11.5, bold: true, margin: [0, 6, 0, 0] },
      h3: { fontSize: 10.5, bold: true, margin: [0, 3, 0, 0] },
      body: { margin: [0, 0, 0, 1.5] },
    },
    content: parseBlocks(markdown).flatMap(blockContent),
  };
}

/** Converts the markdown to a PDF in the browser and saves it. The PDF engine loads only now. */
export async function downloadResumePdf(markdown: string): Promise<void> {
  // The bundles are CommonJS: the API sits on the module or on its default export.
  const load = async <T>(promise: Promise<T>): Promise<T> => {
    const loaded = (await promise) as T & { default?: T };
    return loaded.default ?? loaded;
  };
  const [pdfMake, vfs] = await Promise.all([
    load(import("pdfmake/build/pdfmake")),
    load(import("pdfmake/build/vfs_fonts")),
  ]);
  pdfMake.addVirtualFileSystem(vfs as unknown as TVirtualFileSystem);
  await pdfMake
    .createPdf(buildResumeDocument(markdown))
    .download(RESUME_PDF_FILE_NAME);
}
