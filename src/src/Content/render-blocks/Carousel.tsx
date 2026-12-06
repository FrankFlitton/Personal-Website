import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

type Slide = { src: string; alt?: string };

type CarouselProps = {
  images: Slide[];
  /** Caption for the set as a whole, shown above the active slide's alt text. */
  caption?: string;
  /**
   * Slide height in px (default 420). Every slide shares one height and keeps
   * its own aspect ratio, so mixed shapes (squares, phone captures, photos)
   * sit on one line and the next slide peeks in from the right. On narrow
   * screens the height also caps at 70vw.
   */
  height?: number;
  /** Rounded corners + shadow, as on <Img framed>. */
  framed?: boolean | string;
};

const isSet = (v?: boolean | string) => v === true || v === "" || v === "true";

const Arrow = ({ dir }: { dir: "left" | "right" }) => (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
    <path
      d={dir === "left" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.25"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/**
 * Horizontal, swipeable image strip for MDX.
 *
 * Built on native scroll-snap, so touch swipe, trackpad scroll and keyboard
 * scrolling all work without a gesture library. The images stay in the DOM,
 * so MDRenderer's media collector still picks them up and a click opens the
 * shared fullscreen DialogSlider at the right image.
 *
 * Takes its images as a prop (not children) so MDX can't wrap them in <p>.
 *
 *   <Carousel caption="The five puzzle markers" images={[
 *     { src: "/img/…/a.png", alt: "Triceratops" },
 *     { src: "/img/…/b.png", alt: "Ammonite" },
 *   ]} />
 */
export const Carousel = ({
  images = [],
  caption,
  height = 420,
  framed,
}: CarouselProps) => {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(images.length <= 1);

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const slides = Array.from(el.children) as HTMLElement[];
    const start = el.scrollLeft <= 2;
    const end = el.scrollLeft + el.clientWidth >= el.scrollWidth - 2;

    // Snapped to the start or end, the slide under the viewport centre can
    // be one that isn't the first or last; pin those cases explicitly.
    let index = 0;
    if (end && !start) {
      index = slides.length - 1;
    } else if (!start) {
      const centre = el.scrollLeft + el.clientWidth / 2;
      let best = Infinity;
      slides.forEach((s, i) => {
        const d = Math.abs(s.offsetLeft + s.offsetWidth / 2 - centre);
        if (d < best) {
          best = d;
          index = i;
        }
      });
    }

    setActive(index);
    setAtStart(start);
    setAtEnd(end);
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    // Image widths aren't known until they load; re-measure when they do.
    const ro = new ResizeObserver(update);
    Array.from(el.children).forEach((c) => ro.observe(c));
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      ro.disconnect();
    };
  }, [update]);

  const goTo = (i: number) => {
    const el = track.current;
    const slide = el?.children[i] as HTMLElement | undefined;
    if (!el || !slide) return;
    el.scrollTo({ left: slide.offsetLeft, behavior: "smooth" });
  };

  if (!images.length) return null;

  const isFramed = isSet(framed);
  const activeAlt = images[active]?.alt;
  const buttonClasses = [
    "absolute top-1/2 -translate-y-1/2 z-10",
    "h-10 w-10 rounded-full flex items-center justify-center",
    "bg-white/90 text-slate-900 shadow-lg ring-1 ring-slate-900/10",
    "dark:bg-zinc-900/90 dark:text-white dark:ring-white/10",
    "transition-opacity duration-200",
    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2",
  ].join(" ");

  return (
    <figure
      className="not-prose my-10"
      aria-roledescription="carousel"
      aria-label={caption}
    >
      <div className="relative">
        <div
          ref={track}
          className="relative flex gap-4 overflow-x-auto snap-x snap-mandatory overscroll-x-contain pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") {
              e.preventDefault();
              goTo(Math.min(active + 1, images.length - 1));
            } else if (e.key === "ArrowLeft") {
              e.preventDefault();
              goTo(Math.max(active - 1, 0));
            }
          }}
        >
          {images.map((img, i) => (
            <div
              key={img.src}
              className="snap-start shrink-0"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${images.length}`}
            >
              <Image
                src={img.src}
                alt={img.alt ?? ""}
                width={1200}
                height={height}
                className={[
                  "w-auto max-w-[85vw] object-contain cursor-zoom-in",
                  isFramed
                    ? "rounded-xl shadow-lg shadow-slate-900/15 dark:shadow-black/50 ring-1 ring-slate-900/10 dark:ring-white/10"
                    : "rounded-lg",
                ].join(" ")}
                style={{ height: `min(${height}px, 70vw)` }}
              />
            </div>
          ))}
        </div>

        <button
          type="button"
          aria-label="Previous image"
          onClick={() => goTo(Math.max(active - 1, 0))}
          className={`${buttonClasses} left-2 ${atStart ? "opacity-0 pointer-events-none" : "opacity-100"}`}
        >
          <Arrow dir="left" />
        </button>
        <button
          type="button"
          aria-label="Next image"
          onClick={() => goTo(Math.min(active + 1, images.length - 1))}
          className={`${buttonClasses} right-2 ${atEnd ? "opacity-0 pointer-events-none" : "opacity-100"}`}
        >
          <Arrow dir="right" />
        </button>
      </div>

      <figcaption className="mt-3 flex items-start gap-4 text-sm text-slate-500 dark:text-zinc-400">
        <span className="flex-1">
          {caption && (
            <span className="font-medium text-slate-700 dark:text-zinc-200">
              {caption}
              {activeAlt ? " — " : ""}
            </span>
          )}
          {activeAlt}
        </span>
        <span className="flex items-center gap-1.5 pt-1.5 shrink-0" role="tablist">
          {images.map((img, i) => (
            <button
              key={img.src}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-label={`Show image ${i + 1}`}
              onClick={() => goTo(i)}
              className={`h-1.5 rounded-full transition-all ${
                i === active
                  ? "w-5 bg-slate-700 dark:bg-zinc-200"
                  : "w-1.5 bg-slate-300 dark:bg-zinc-600"
              }`}
            />
          ))}
        </span>
      </figcaption>
    </figure>
  );
};
