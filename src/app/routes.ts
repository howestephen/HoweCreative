import { createElement } from "react";
import { createBrowserRouter } from "react-router";
import { reels } from "./data/site-content.json";
import { AppErrorBoundary } from "./components/AppErrorBoundary";
import { CVRoute } from "./cv-route";
import { Layout } from "./components/Layout";
import { Home } from "./pages/Home";
import { Archive } from "./pages/Archive";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    ErrorBoundary: AppErrorBoundary,
    children: [
      { index: true, Component: Home },
      { path: "archive", Component: Archive }
    ]
  },
  {
    // The CV is a standalone, print-ready page. Keeping it outside Layout also
    // lets the router load its career-history code only when /cv is requested.
    path: "/cv",
    Component: CVRoute,
    ErrorBoundary: AppErrorBoundary
  },
  // Unlisted showreel share pages, one per film, each loaded only when opened.
  // Any other /reel/ address falls through to the ordinary not-found page.
  ...reels.films.map((film) => ({
    path: `/reel/${film.slug}`,
    ErrorBoundary: AppErrorBoundary,
    lazy: async () => {
      const { Reel } = await import("./pages/Reel");
      return { Component: () => createElement(Reel, { film }) };
    }
  }))
]);
