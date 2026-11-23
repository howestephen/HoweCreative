import {
  Suspense,
  createElement,
  lazy,
  type ComponentType,
} from "react";
import { shared } from "./data/site-content.json";

type CVModule = { CV: ComponentType };
type CVImporter = () => Promise<CVModule>;

function CVRouteFallback() {
  return createElement(
    "main",
    {
      className:
        "flex min-h-screen items-center justify-center bg-[#f6f3ec] px-6 text-[#191714]",
    },
    createElement(
      "p",
      { className: "label-mono", role: "status" },
      shared.loadingCv,
    ),
  );
}

export function createCVRoute(
  importCV: CVImporter = () => import("./pages/CV"),
) {
  const LazyCV = lazy(async () => {
    const { CV } = await importCV();
    return { default: CV };
  });

  return function CVRoute() {
    return createElement(
      Suspense,
      { fallback: createElement(CVRouteFallback) },
      createElement(LazyCV),
    );
  };
}

export const CVRoute = createCVRoute();
