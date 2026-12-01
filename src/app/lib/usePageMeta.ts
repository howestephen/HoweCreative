import { useEffect } from "react";

export const ORIGIN = "https://howecreative.co.uk";

export type PageMeta = {
  title: string;
  description: string;
  /** Path and query on the site, such as "/archive" or "/?study=quiver". */
  path: string;
  noIndex?: boolean;
};

type Slot = { selector: string; create: () => HTMLElement; attr: string };

function slot(tag: "meta" | "link", key: string, value: string, attr: string): Slot {
  return {
    selector: `${tag}[${key}="${value}"]`,
    attr,
    create: () => {
      const el = document.createElement(tag);
      el.setAttribute(key, value);
      return el;
    },
  };
}

/** Sets the title, description, canonical and Open Graph tags for the current
 *  route or study, and restores the previous metadata when it closes. The
 *  tags in index.html describe the home page and stay the fallback. */
export function usePageMeta(meta?: PageMeta) {
  const { title, description, path, noIndex } = meta ?? {};
  useEffect(() => {
    if (title === undefined || description === undefined || path === undefined) return;
    const url = ORIGIN + path;
    const updates: [Slot, string][] = [
      [slot("meta", "name", "description", "content"), description],
      [slot("link", "rel", "canonical", "href"), url],
      [slot("meta", "property", "og:url", "content"), url],
      [slot("meta", "property", "og:title", "content"), title],
      [slot("meta", "property", "og:description", "content"), description],
      [slot("meta", "name", "twitter:title", "content"), title],
      [slot("meta", "name", "twitter:description", "content"), description],
    ];

    if (noIndex) updates.push([slot("meta", "name", "robots", "content"), "noindex"]);

    const previousTitle = document.title;
    document.title = title;

    const undo = updates.map(([s, value]) => {
      let el = document.head.querySelector<HTMLElement>(s.selector);
      const created = !el;
      if (!el) {
        el = s.create();
        document.head.appendChild(el);
      }
      const before = el.getAttribute(s.attr);
      el.setAttribute(s.attr, value);
      return () => {
        if (created) el.remove();
        else if (before !== null) el.setAttribute(s.attr, before);
      };
    });

    return () => {
      document.title = previousTitle;
      for (const restore of undo.reverse()) restore();
    };
  }, [title, description, path, noIndex]);
}
