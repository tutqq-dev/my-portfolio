# Business Analysis Documents: Portfolio Rebuild

This folder holds the business analysis documents for rebuilding the portfolio website from documents alone. It lives outside `src/` so that it survives when the legacy code is deleted.

Owner: Marcus Tự Trương. Version 2.1, 2026-12-13. Status: draft for Owner approval. All decisions D1 to D24 are decided (recommended defaults accepted).

## Reading order

| #  | File                                        | Annex | Read it to                                                         |
| -- | ------------------------------------------- | ----- | ------------------------------------------------------------------ |
| 0  | `00-readiness-review.md`                    |       | See the status of each document, the decisions taken, and the outstanding inputs |
| 1  | `01-business-requirements.md`               | A     | Understand the business case in five minutes                       |
| 2  | `../.kiro/specs/portfolio-rebuild/requirements.md` |  | Read the controlling requirements (24 requirements, NFRs, risks, decisions, traceability) |
| 3  | `02-content-and-copy-deck.md`               | B     | Get every visible string, link, label, alt text, and metadata value |
| 4  | `03-visual-and-ux-specification.md`         | C     | Get tokens, layout, breakpoints, interactions, and wireframes      |
| 5  | `04-password-tool-specification.md`         | D     | Get the password algorithm and 20 verified test vectors            |
| 6  | `05-acceptance-test-checklist.md`           | E     | Run user acceptance tests UAT-1 to UAT-24                          |
| 7  | `06-migration-and-backup-checklist.md`      | F     | Save everything before deleting code; see what is safe to delete   |

## Precedence

1. The requirements document controls scope and behavior.
2. For exact values, the annex prevails: text and links (B), visual values (C), password algorithm (D).
3. All decisions D1 to D24 are decided (recommended defaults accepted, 2026-12-13). D9 and D10 are assumptions the Owner can revise; if the Owner revises them, the documents change.

## Next steps

1. The Owner supplies the outstanding inputs (see `00-readiness-review.md`, section 5). They do not block the next steps.
2. The Owner approves the documents.
3. The Maintainer writes `design.md` and `tasks.md` under `.kiro/specs/portfolio-rebuild/`.
4. The site is built, accepted through `05`, and the legacy code is deleted through `06`.

## Back up this folder

This folder and `.kiro/specs/` are not yet committed to git. Save them with the other items in `06-migration-and-backup-checklist.md` (S17, S18).
