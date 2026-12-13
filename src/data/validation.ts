// Pure validators for the Content_Modules (design.md "Validation").
// An entry validator returns the names of the fields that break a rule.
// A list validator returns `${index}.${field}` for each broken field of an
// entry, and `${index}.${key}` for each entry whose key repeats an earlier one.

type Fields = Record<string, unknown>;

function asFields(entry: unknown): Fields {
  return typeof entry === "object" && entry !== null ? (entry as Fields) : {};
}

function isText(value: unknown): boolean {
  return typeof value === "string" && value.trim() !== "";
}

function isHttpsUrl(value: unknown): boolean {
  if (typeof value !== "string" || !value.startsWith("https://")) return false;
  try {
    return new URL(value).protocol === "https:";
  } catch {
    return false;
  }
}

function isPositive(value: unknown): boolean {
  return typeof value === "number" && Number.isFinite(value) && value > 0;
}

function isImage(value: unknown): boolean {
  const image = asFields(value);
  return (
    isText(image["src"]) &&
    isPositive(image["width"]) &&
    isPositive(image["height"])
  );
}

function isIcon(value: unknown): boolean {
  return (
    typeof value === "function" || (typeof value === "object" && value !== null)
  );
}

function collect(checks: Array<[string, boolean]>): string[] {
  return checks.filter(([, ok]) => !ok).map(([name]) => name);
}

export function validateNavigationEntry(entry: unknown): string[] {
  const e = asFields(entry);
  const hasTo = e["to"] !== undefined;
  const hasHref = e["href"] !== undefined;
  const failures = collect([
    ["label", isText(e["label"])],
    ["icon", isIcon(e["icon"])],
  ]);
  if (hasTo === hasHref) {
    failures.push("to", "href");
  } else if (hasTo && !isText(e["to"])) {
    failures.push("to");
  } else if (hasHref && !isHttpsUrl(e["href"])) {
    failures.push("href");
  }
  return failures;
}

export function validateProject(entry: unknown): string[] {
  const e = asFields(entry);
  return collect([
    ["title", isText(e["title"])],
    ["description", isText(e["description"])],
    ["image", isImage(e["image"])],
    ["imageAlt", isText(e["imageAlt"])],
    ["repoUrl", isHttpsUrl(e["repoUrl"])],
    ["demoUrl", e["demoUrl"] === undefined || isHttpsUrl(e["demoUrl"])],
  ]);
}

export function validateCertification(entry: unknown): string[] {
  const e = asFields(entry);
  return collect([
    ["title", isText(e["title"])],
    ["image", isImage(e["image"])],
    ["credentialUrl", isHttpsUrl(e["credentialUrl"])],
  ]);
}

export function validateTechEntry(entry: unknown): string[] {
  const e = asFields(entry);
  return collect([
    ["name", isText(e["name"])],
    ["icon", isIcon(e["icon"])],
  ]);
}

export function validateSocialLink(entry: unknown): string[] {
  const e = asFields(entry);
  return collect([
    ["name", isText(e["name"])],
    ["url", isHttpsUrl(e["url"])],
    ["icon", isIcon(e["icon"])],
  ]);
}

export function validateTitle(entry: unknown): string[] {
  return isText(entry) ? [] : ["title"];
}

function validateList(
  list: unknown,
  validateEntry: (entry: unknown) => string[],
  key: string | null,
): string[] {
  const entries: unknown[] = Array.isArray(list) ? list : [];
  const seen = new Set<unknown>();
  const failures: string[] = [];
  entries.forEach((entry, index) => {
    for (const field of validateEntry(entry))
      failures.push(`${index}.${field}`);
    const value = key === null ? entry : asFields(entry)[key];
    if (isText(value)) {
      if (seen.has(value)) failures.push(`${index}.${key ?? "title"}`);
      seen.add(value);
    }
  });
  return failures;
}

export const validateNavigation = (list: unknown): string[] =>
  validateList(list, validateNavigationEntry, "label");
export const validateTitles = (list: unknown): string[] =>
  validateList(list, validateTitle, null);
export const validateProjects = (list: unknown): string[] =>
  validateList(list, validateProject, "title");
export const validateCertifications = (list: unknown): string[] =>
  validateList(list, validateCertification, "title");
export const validateSkills = (list: unknown): string[] =>
  validateList(list, validateTechEntry, "name");
export const validateTools = (list: unknown): string[] =>
  validateList(list, validateTechEntry, "name");
export const validateSocialLinks = (list: unknown): string[] =>
  validateList(list, validateSocialLink, "name");
