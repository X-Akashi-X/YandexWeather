import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode } from "swiper/modules";
import type { Swiper as SwiperInstance } from "swiper";
import styles from "./detailsContentSection.module.scss";
import {
  DEFAULT_STICKY_LEFT,
  DETAILS_TW_CHART_STEP,
} from "@constants/components/details";
import { useCallback, useEffect, useLayoutEffect, useRef } from "react";
import type { DetailsContentSectionProps } from "@ts/props";
import {
  DetailsDaysGroup,
  DetailsGeneralInfo,
  DetailsStickyHeaders,
  DetailsStickyLabels,
  DetailsWeatherAndFeelings,
} from "../indexComponents";
import { useSelector } from "react-redux";
import type { RootState } from "@store/store";
import { useSwiperStepScroll } from "@hooks/useSwiperStepScroll";
import Arrow from "@assets/icons/arrowMore.svg";

/**
 * Container layout for specialized hourly forecast tabs (`ride`, `runningSport`, `garden`, `fishing`, `waterSport`).
 *
 * Responsibilities:
 * - Renders the day selector bar (`DetailsDaysGroup`) and summary sections (`DetailsGeneralInfo`, `DetailsWeatherAndFeelings`).
 * - Hosts a horizontally scrollable `Swiper` timeline viewport with step navigation buttons (`До` / `После`).
 * - Automatically scrolls to the current hour when viewing today's forecast, or resets to index `0` for other days.
 * - Synchronizes horizontal `translate3d` offsets of sticky overlay labels and section headers with Swiper's scroll position.
 *
 * @param props - Component props defined by {@link DetailsContentSectionProps}.
 * @returns The rendered hourly forecast content section.
 */
const DetailsContentSection = ({
  children,
  dataHourly,
  activeHourlyDay,
  stickyOverlayRef,
  viewportRef,
  width,
  headerContainerRefs,
  showRoadLabels = false,
}: DetailsContentSectionProps) => {
  const { activeTab } = useSelector((state: RootState) => state.details);
  const activeHourlyData = dataHourly && activeHourlyDay;

  const swiperTranslateRef = useRef(0);

  const updateOverlayTranslate = useCallback(
    (translate: number) => {
      swiperTranslateRef.current = translate;

      const overlay = stickyOverlayRef.current;

      if (!overlay) return;

      const labels = overlay.querySelectorAll<HTMLElement>(
        "[data-sticky-label]",
      );

      labels.forEach((label) => {
        const startX = Number(label.dataset.startX ?? 0);
        const nextStartX = label.dataset.nextStartX;

        let x = Math.max(DEFAULT_STICKY_LEFT, startX + translate);

        if (nextStartX !== undefined) {
          const nextX = Number(nextStartX) + translate;

          x = Math.min(x, nextX - label.offsetWidth);
        }

        label.style.transform = `translate3d(${x}px, 0, 0)`;
      });
    },
    [stickyOverlayRef],
  );

  const handleSwiper = useCallback(
    (swiper: SwiperInstance) => {
      updateOverlayTranslate(swiper.translate);
    },
    [updateOverlayTranslate],
  );

  const handleSetTranslate = useCallback(
    (_swiper: SwiperInstance, translate: number) => {
      updateOverlayTranslate(translate);
    },
    [updateOverlayTranslate],
  );

  useLayoutEffect(() => {
    const viewport = viewportRef.current;

    if (!viewport) return;

    let frameId: number;

    const updatePosition = () => {
      if (!viewport.clientWidth || !viewport.clientHeight) return;
      cancelAnimationFrame(frameId);

      frameId = requestAnimationFrame(() => {
        updateOverlayTranslate(swiperTranslateRef.current);
      });
    };

    updatePosition();

    const observer = new ResizeObserver(updatePosition);

    observer.observe(viewport);

    return () => {
      cancelAnimationFrame(frameId);
      observer.disconnect();
    };
  }, [
    activeTab,
    activeHourlyDay.dateKey,
    updateOverlayTranslate,
    viewportRef,
    swiperTranslateRef,
  ]);

  const {
    swiper,
    setSwiper,
    scroll,
    isEnd,
    isStart,
    updateEdges,
    scrollToIndex,
  } = useSwiperStepScroll(DETAILS_TW_CHART_STEP, 4);

  const getCurrentIndex = useCallback(() => {
    const now = new Date();
    const todayKey = now.toLocaleDateString("sv-SE");

    return activeHourlyDay.dateKey === todayKey ? now.getHours() : 0;
  }, [activeHourlyDay.dateKey]);

  useEffect(() => {
    if (!swiper) return;

    const frame = requestAnimationFrame(() => {
      swiper.update();
      scrollToIndex(getCurrentIndex());
    });

    return () => cancelAnimationFrame(frame);
  }, [
    swiper,
    activeHourlyDay.dateKey,
    activeHourlyDay.fullHours.length,
    scrollToIndex,
    getCurrentIndex,
  ]);

  return (
    <section className={styles.section_wrapper}>
      {activeHourlyData && (
        <DetailsDaysGroup
          dataPeriod={dataHourly.dataPeriod}
          activeDay={activeHourlyDay}
        />
      )}

      <div className={styles.chart_viewport} ref={viewportRef}>
        <button
          className={styles.arrow_left}
          onClick={() => scroll(-1)}
          disabled={isStart}
        >
          <img src={Arrow} alt="arrow" style={{ rotate: "89deg" }} />
          <p>До</p>
        </button>

        <Swiper
          className={styles.charts_wrapper}
          modules={[FreeMode]}
          slidesPerView="auto"
          freeMode={true}
          touchRatio={1}
          key={`${activeHourlyDay?.dateKey}-${width}`}
          onSwiper={handleSwiper}
          onSetTranslate={(s, translate) => {
            handleSetTranslate(s, translate);
            setSwiper(s);
            updateEdges(s);
          }}
          onProgress={updateEdges}
          onResize={(s) => {
            updateEdges(s);

            requestAnimationFrame(() => {
              scrollToIndex(getCurrentIndex());
            });
          }}
        >
          <SwiperSlide className={styles.slide} style={{ width }}>
            {children}
          </SwiperSlide>
        </Swiper>

        <button
          className={styles.arrow_right}
          onClick={() => scroll(1)}
          disabled={isEnd}
        >
          <p>После</p>
          <img src={Arrow} alt="arrow" style={{ rotate: "269deg" }} />
        </button>

        {activeHourlyDay && (
          <div className={styles.sticky_overlay} ref={stickyOverlayRef}>
            <DetailsStickyLabels
              activeDay={activeHourlyDay}
              showRoadLabels={showRoadLabels}
            />

            <DetailsStickyHeaders
              containerRefs={headerContainerRefs}
              viewportRef={viewportRef}
              swiperTranslateRef={swiperTranslateRef}
              updateOverlayTranslate={updateOverlayTranslate}
              refreshKey={activeHourlyDay}
              layoutKey={activeTab}
            />
          </div>
        )}
      </div>

      <DetailsGeneralInfo activeDay={activeHourlyDay} />
      <DetailsWeatherAndFeelings activeDay={activeHourlyDay} />
    </section>
  );
};

export default DetailsContentSection;
