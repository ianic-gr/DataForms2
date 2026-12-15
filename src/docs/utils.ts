/** Helpers of the docs site. Not part of the library. */

/** JSON.stringify that survives Files, functions, Dates and circular references. */
export const prettyJson = (value: unknown, space = 2): string => {
  const seen = new WeakSet<object>();

  return (
    JSON.stringify(
      value,
      (_key, val: unknown) => {
        if (typeof File !== "undefined" && val instanceof File) {
          return `File(${val.name}, ${val.type || "unknown"}, ${val.size} bytes)`;
        }
        if (typeof val === "function") return `ƒ ${val.name || "anonymous"}()`;
        if (val === undefined) return "undefined";
        if (val && typeof val === "object") {
          if (seen.has(val)) return "[Circular]";
          seen.add(val);
        }
        return val;
      },
      space
    ) ?? "undefined"
  );
};

/** "my-heading Title" → "my-heading-title" */
export const slugify = (text: string): string =>
  text
    .toLowerCase()
    .trim()
    .replace(/<[^>]*>/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .split(/\s+/)
    .filter(Boolean)
    .join("-");

/** Escapes HTML, then renders `code`, **bold** and [links](url). For short trusted docs strings. */
export const inlineMarkdown = (text: string): string =>
  text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_match, label: string, href: string) =>
      href.startsWith("/")
        ? `<a href="${import.meta.env.BASE_URL.replace(/\/$/, "")}${href}" data-internal="${href}">${label}</a>`
        : `<a href="${href}" target="_blank" rel="noopener">${label}</a>`
    );

export const copyText = async (text: string): Promise<boolean> => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
};
