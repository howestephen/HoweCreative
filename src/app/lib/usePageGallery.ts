import { useCallback, useEffect, useRef, useState } from "react";
import type { ProjectMediaItem } from "../data/portfolio";

type Viewer = { title: string; images: ProjectMediaItem[]; index: number } | null;

export function usePageGallery() {
  const [viewer, setViewer] = useState<Viewer>(null);
  // The thumbnail that opened the viewer, so focus returns to it on close.
  const opener = useRef<HTMLElement | null>(null);
  const open = useCallback((title: string, images: ProjectMediaItem[], index: number, trigger?: HTMLElement) => {
    opener.current = trigger ?? (document.activeElement instanceof HTMLElement ? document.activeElement : null);
    setViewer({ title, images, index });
  }, []);

  // The viewer covers the page, so hold the page still behind it. iOS Safari
  // ignores overflow on body alone, so the root element is locked as well.
  const isOpen = viewer !== null;
  useEffect(() => {
    if (!isOpen) return;
    const root = document.documentElement;
    const previous = [root.style.overflow, document.body.style.overflow];
    root.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    return () => {
      [root.style.overflow, document.body.style.overflow] = previous;
    };
  }, [isOpen]);

  const close = useCallback(() => {
    setViewer(null);
    opener.current?.focus({ preventScroll: true });
  }, []);
  const step = useCallback(
    (delta: number) =>
      setViewer((v) => (v ? { ...v, index: (v.index + delta + v.images.length) % v.images.length } : v)),
    [],
  );

  return { viewer, open, close, step };
}
