import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { ProjectMediaItem } from "../data/portfolio";
import { gallery } from "../data/site-content.json";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const FOCUSABLE =
  'a[href], button:not([disabled]), video[controls], [tabindex]:not([tabindex="-1"])';

/** Keep Tab and Shift+Tab cycling inside `container`. */
function trapTab(e: KeyboardEvent, container: HTMLElement | null) {
  if (e.key !== "Tab" || !container) return;
  const focusable = Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE));
  if (focusable.length === 0) return;
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  const active = document.activeElement;
  if (e.shiftKey && (active === first || !container.contains(active))) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && (active === last || !container.contains(active))) {
    e.preventDefault();
    first.focus();
  }
}

const MAX_ZOOM = 4;

/** An image the viewer can pinch to zoom (up to 4x), pan while zoomed and
 *  double-tap to toggle, using a CSS transform instead of page zoom. */
function ZoomableImage({ src, alt, onBackdrop }: { src: string; alt: string; onBackdrop: () => void }) {
  const [view, setView] = useState({ scale: 1, x: 0, y: 0 });
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const pinch = useRef<{ distance: number; scale: number } | null>(null);
  const lastTap = useRef(0);

  // iOS Safari fires its own gesture events for pinch; cancel them so the page
  // never zooms while the viewer is open.
  useEffect(() => {
    const block = (e: Event) => e.preventDefault();
    document.addEventListener("gesturestart", block);
    document.addEventListener("gesturechange", block);
    return () => {
      document.removeEventListener("gesturestart", block);
      document.removeEventListener("gesturechange", block);
    };
  }, []);

  const distance = () => {
    const [a, b] = [...pointers.current.values()];
    return Math.hypot(a.x - b.x, a.y - b.y);
  };

  return (
    <ImageWithFallback
      src={src}
      alt={alt}
      draggable={false}
      zoom={view.scale}
      style={{
        transform: `translate(${view.x}px, ${view.y}px) scale(${view.scale})`,
        touchAction: "none",
      }}
      // The image fills the padded stage and letterboxes inside it, so its
      // box never depends on which responsive copy has loaded.
      className="h-full w-full select-none object-contain"
      onClick={(e) => {
        // A click on the letterbox beside the picture still closes the viewer.
        const img = e.currentTarget;
        if (view.scale !== 1 || !img.naturalWidth) return;
        const box = img.getBoundingClientRect();
        const scale = Math.min(box.width / img.naturalWidth, box.height / img.naturalHeight);
        const w = img.naturalWidth * scale;
        const h = img.naturalHeight * scale;
        const x = e.clientX - box.left - (box.width - w) / 2;
        const y = e.clientY - box.top - (box.height - h) / 2;
        if (x < 0 || y < 0 || x > w || y > h) onBackdrop();
      }}
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture?.(e.pointerId);
        pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (pointers.current.size === 2) pinch.current = { distance: distance(), scale: view.scale };
      }}
      onPointerMove={(e) => {
        const previous = pointers.current.get(e.pointerId);
        if (!previous) return;
        pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (pointers.current.size === 2 && pinch.current) {
          const scale = Math.min(MAX_ZOOM, Math.max(1, (pinch.current.scale * distance()) / pinch.current.distance));
          setView((v) => (scale === 1 ? { scale: 1, x: 0, y: 0 } : { ...v, scale }));
        } else if (pointers.current.size === 1 && view.scale > 1) {
          setView((v) => ({ ...v, x: v.x + e.clientX - previous.x, y: v.y + e.clientY - previous.y }));
        }
      }}
      onPointerUp={(e) => {
        pointers.current.delete(e.pointerId);
        if (pointers.current.size < 2) pinch.current = null;
        if (e.pointerType === "touch" && pointers.current.size === 0) {
          const now = Date.now();
          if (now - lastTap.current < 300) setView((v) => (v.scale > 1 ? { scale: 1, x: 0, y: 0 } : { scale: 2.5, x: 0, y: 0 }));
          lastTap.current = now;
        }
      }}
      onPointerCancel={(e) => {
        pointers.current.delete(e.pointerId);
        pinch.current = null;
      }}
    />
  );
}

/** Full-screen image viewer for a titled set of images. Shared by the study
 *  overlay, process examples and archive. */
export function Lightbox({
  title,
  images,
  index,
  onClose,
  onStep,
  container,
}: {
  title: string;
  images: ProjectMediaItem[];
  index: number;
  onClose: () => void;
  onStep: (delta: number) => void;
  /** Where to portal the viewer. A study's lightbox renders inside the study
   *  dialog, so the dialog's focus trap and outside-press handling treat it
   *  as part of the study; elsewhere it goes to <body>. */
  container?: HTMLElement | null;
}) {
  const current = images[index];
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        // Closing the viewer can re-enable the study's Escape handler before
        // this same event reaches it. Consume the key on the top layer.
        e.preventDefault();
        e.stopImmediatePropagation();
        onClose();
        return;
      }
      if (e.key === "ArrowRight") onStep(1);
      if (e.key === "ArrowLeft") onStep(-1);
      // The study overlay stays mounted underneath; keep focus up here.
      trapTab(e, containerRef.current);
    };
    // Scroll locking belongs to whatever opened the lightbox (the study
    // overlay or page), so the lightbox never touches it.
    // Capture phase: the study dialog underneath consumes Escape on its way
    // up, so the lightbox has to hear it first.
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [onClose, onStep]);

  if (!current) return null;

  // Rendered through a portal to <body> so it escapes the `main` element's
  // stacking context (z-10). Nested inside main, even z-[200] sat below the
  // fixed site header (z-50), which hid the close button under the menu.
  return createPortal(
    <div
      ref={containerRef}
      // The browser's own pinch-zoom is disabled here: zooming the whole page
      // over a full-screen image exhausted memory on iPhones and crashed the
      // tab. ZoomableImage handles pinch and pan on the image alone.
      style={{ touchAction: "none" }}
      className="gallery-entrance fixed inset-0 z-[200] bg-background"
      role="dialog"
      aria-modal="true"
      aria-label={`${title} ${gallery.label}`}
    >
      {/* Full-viewport centering box with padding that reserves room for the
          floating controls: because this box has a definite height (inset-0),
          `max-h-full` on the image resolves correctly and nothing is clipped.
          Clicking the empty area closes. */}
      <div
        className="gallery-stage absolute inset-0 flex items-center justify-center px-4 py-16 sm:px-20"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <ZoomableImage
          key={current.src}
          src={current.src}
          alt={current.alt ?? title}
          onBackdrop={onClose}
        />
      </div>

      {/* Controls float above the image and never affect its layout. */}
      <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between gap-4 p-3 sm:p-4">
        <span className="pointer-events-auto bg-background/80 px-2.5 py-1.5 meta-mono text-muted-foreground">
          {title} / {index + 1} {gallery.of} {images.length}
        </span>
        <button
          type="button"
          onClick={onClose}
          autoFocus
          className="action-secondary pointer-events-auto shrink-0"
        >
          <X className="h-4 w-4" />
          {gallery.close}
        </button>
      </div>

      {images.length > 1 && (
        <>
          <button
            type="button"
            onClick={() => onStep(-1)}
            aria-label={gallery.previous}
            className="absolute left-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-control border border-border bg-card/90 text-foreground shadow-md transition-colors hover:border-accent hover:text-accent sm:left-4"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => onStep(1)}
            aria-label={gallery.next}
            className="absolute right-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-control border border-border bg-card/90 text-foreground shadow-md transition-colors hover:border-accent hover:text-accent sm:right-4"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </>
      )}

      {current.alt && (
        <p className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-background/90 to-transparent px-5 pb-4 pt-8 text-center text-sm text-muted-foreground">
          {current.alt}
        </p>
      )}
    </div>,
    container ?? document.body,
  );
}
