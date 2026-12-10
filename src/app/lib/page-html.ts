import { ORIGIN, type PageMeta } from "./usePageMeta";

export const escapeHtml = (text: string): string => text
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;");

const replaceOnce = (html: string, pattern: RegExp | string, next: (start: string) => string): string => {
  let found = false;
  const result = html.replace(pattern, (_match: string, start: string) => {
    found = true;
    return next(start);
  });
  // A silent miss would publish a page under the home page's details.
  if (!found) throw new Error(`Prerender: index.html has nothing matching ${String(pattern)}`);
  return result;
};

const setContent = (html: string, attribute: "name" | "property", key: string, value: string): string =>
  replaceOnce(
    html,
    new RegExp(`(<meta\\s+${attribute}="${key}"\\s+content=")[^"]*`),
    (start) => start + escapeHtml(value),
  );

/** The built index.html with another page's title, description, canonical and
 *  share tags, so crawlers read the right ones before any script runs. */
export const withPageMeta = (html: string, meta: PageMeta): string => {
  const url = ORIGIN + meta.path;
  let page = replaceOnce(html, /(<title>)[^<]*<\/title>/, (start) =>
    `${start}${escapeHtml(meta.title)}</title>\n    <link rel="canonical" href="${escapeHtml(url)}" />`);
  page = setContent(page, "name", "description", meta.description);
  page = setContent(page, "property", "og:url", url);
  for (const [attribute, prefix] of [["property", "og"], ["name", "twitter"]] as const) {
    page = setContent(page, attribute, `${prefix}:title`, meta.title);
    page = setContent(page, attribute, `${prefix}:description`, meta.description);
  }
  return page;
};

/** The page with its rendered markup in place. The path lets main.tsx tell
 *  whether the markup belongs to the address being opened. */
export const withMarkup = (html: string, path: string, markup: string): string =>
  replaceOnce(html, '<div id="root"></div>', () =>
    `<div id="root" data-prerendered="${escapeHtml(path)}">${markup}</div>`);
