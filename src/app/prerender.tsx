import { renderToString } from "react-dom/server";
import { createStaticHandler, createStaticRouter, StaticRouterProvider } from "react-router";

import { archive, cv } from "./data/site-content.json";
import { withMarkup, withPageMeta } from "./lib/page-html";
import { ORIGIN } from "./lib/usePageMeta";
import { routes } from "./routes";

const render = async (path: string): Promise<string> => {
  const handler = createStaticHandler(routes);
  const context = await handler.query(new Request(ORIGIN + path));
  if (context instanceof Response || context.statusCode !== 200) throw new Error(`Prerender: ${path} did not render`);
  // hydrate={false}: the routes load no data, and the site's security policy
  // blocks the inline script that would carry it.
  return renderToString(
    <StaticRouterProvider router={createStaticRouter(handler.dataRoutes, context)} context={context} hydrate={false} />,
  );
};

/** Every HTML file the build publishes, made from the built index.html.
 *  vercel.json maps the addresses to them. */
export const prerenderPages = async (template: string): Promise<Record<string, string>> => ({
  // No canonical tag here: /?study= addresses serve this same file. The home
  // page's canonical is the Link header in vercel.json.
  "index.html": withMarkup(template, "/", await render("/")),
  "archive.html": withMarkup(
    withPageMeta(template, { title: archive.title, description: archive.description, path: "/archive" }),
    "/archive",
    await render("/archive"),
  ),
  // Details only. The CV carries an email address, so its text stays out of
  // the static HTML that address harvesters read.
  "cv.html": withPageMeta(template, { title: cv.title, description: cv.description, path: "/cv" }),
  // The showreel pages, which render in the browser.
  "shell.html": template,
  // Vercel sends this with a 404 status for any address that does not exist.
  "404.html": template,
});
