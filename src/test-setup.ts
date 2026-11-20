import "@testing-library/jest-dom";

// jsdom lacks the browser APIs the Embla carousel reads when it mounts. These
// stand-ins do nothing, so components render as they would before layout.
if (typeof window !== "undefined") {
  if (!window.matchMedia) {
    window.matchMedia = (query: string): MediaQueryList => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    });
  }
  class Inert {
    observe(): void {}
    unobserve(): void {}
    disconnect(): void {}
    takeRecords(): [] {
      return [];
    }
  }
  if (!("ResizeObserver" in window)) Object.assign(window, { ResizeObserver: Inert });
  if (!("IntersectionObserver" in window)) Object.assign(window, { IntersectionObserver: Inert });
}
