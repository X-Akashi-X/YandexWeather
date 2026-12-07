import type { DetailsStickyHeadersProps } from "@ts/props";
import styles from "./detailsStickyHeaders.module.scss";
import { useCallback, useLayoutEffect, useState } from "react";
import type { StickyHeader } from "@ts/weather";

/**
 * Renders and positions floating sticky row headers over the horizontally scrollable timeline viewport.
 *
 * Responsibilities:
 * - Queries `<h3>` elements inside the provided `containerRefs` and computes their initial `startX` and `top` coordinates relative to `viewportRef`.
 * - Marks source `<h3>` headings with `data-sticky-source="true"` (typically to visually hide originals while overlay clones are active) and cleans up the attribute on unmount.
 * - Watches for layout and DOM text changes via `ResizeObserver` and `MutationObserver` to keep header coordinates synchronized.
 * - Triggers `updateOverlayTranslate` whenever measured headers update so horizontal sticky transforms stay aligned with Swiper's scroll position.
 *
 * @param props - Component props defined by {@link DetailsStickyHeadersProps}.
 * @returns A fragment of positioned sticky header label elements.
 */
const DetailsStickyHeaders = ({
  containerRefs,
  viewportRef,
  swiperTranslateRef,
  updateOverlayTranslate,
  refreshKey,
  layoutKey,
}: DetailsStickyHeadersProps) => {
  const [headers, setHeaders] = useState<StickyHeader[]>([]);

  const measureHeaders = useCallback(() => {
    const viewport = viewportRef.current;

    if (!viewport) return;

    const viewportRect = viewport.getBoundingClientRect();
    const translate = swiperTranslateRef.current;

    const nextHeaders = containerRefs.flatMap((container, index) => {
      const heading = container.current?.querySelector("h3");
      const text = heading?.textContent?.trim();

      if (!heading || !text) return [];

      heading.dataset.stickySource = "true";

      const rect = heading.getBoundingClientRect();

      const headerOffsetX = index === 0 ? 19 : 10;

      return [
        {
          id: index,
          text,
          startX: rect.left - viewportRect.left - translate + headerOffsetX,
          top: rect.top - viewportRect.top,
        },
      ];
    });

    setHeaders((current) => {
      const isEqual =
        current.length === nextHeaders.length &&
        current.every((header, i) => {
          const next = nextHeaders[i];

          return (
            header.top === next.top &&
            header.startX === next.startX &&
            header.text === next.text
          );
        });

      return isEqual ? current : nextHeaders;
    });
  }, [containerRefs, viewportRef, swiperTranslateRef]);

  useLayoutEffect(() => {
    let animationFrameId: number | null = null;

    const scheduleMeasure = () => {
      if (animationFrameId !== null) {
        cancelAnimationFrame(animationFrameId);
      }

      animationFrameId = requestAnimationFrame(() => {
        animationFrameId = null;
        measureHeaders();
      });
    };

    scheduleMeasure();

    const viewport = viewportRef.current;

    if (!viewport) return;

    const resizeObserver = new ResizeObserver(measureHeaders);

    resizeObserver.observe(viewport);

    const mutationObservers: MutationObserver[] = [];

    containerRefs.forEach((container) => {
      if (!container.current) return;

      resizeObserver.observe(container.current);

      const observer = new MutationObserver(measureHeaders);

      observer.observe(container.current, {
        childList: true,
        subtree: true,
        characterData: true,
      });

      mutationObservers.push(observer);
    });

    return () => {
      resizeObserver.disconnect();

      mutationObservers.forEach((observer) => observer.disconnect());

      containerRefs.forEach((container) => {
        container.current
          ?.querySelectorAll<HTMLElement>('[data-sticky-source="true"]')
          .forEach((heading) => {
            delete heading.dataset.stickySource;
          });
      });
    };
  }, [measureHeaders, layoutKey, refreshKey, containerRefs, viewportRef]);

  useLayoutEffect(
    () => updateOverlayTranslate(swiperTranslateRef.current),
    [headers, swiperTranslateRef, updateOverlayTranslate],
  );

  return (
    <>
      {headers.map(({ id, text, startX, top }) => (
        <div
          className={styles.heading_label}
          data-sticky-label
          data-start-x={startX}
          style={{ top }}
          key={id}
        >
          {text}
        </div>
      ))}
    </>
  );
};

export default DetailsStickyHeaders;
