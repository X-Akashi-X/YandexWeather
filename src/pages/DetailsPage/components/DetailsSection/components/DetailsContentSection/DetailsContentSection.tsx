import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode } from "swiper/modules";
import type { Swiper as SwiperInstance } from "swiper";
import styles from "./detailsContentSection.module.scss";
import { DEFAULT_STICKY_LEFT } from "@constants/components/details";
import { useCallback, useLayoutEffect, useRef } from "react";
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

  return (
    <section className={styles.section_wrapper}>
      {activeHourlyData && (
        <DetailsDaysGroup
          dataPeriod={dataHourly.dataPeriod}
          activeDay={activeHourlyDay}
        />
      )}

      <div className={styles.chart_viewport} ref={viewportRef}>
        <Swiper
          className={styles.charts_wrapper}
          modules={[FreeMode]}
          slidesPerView="auto"
          freeMode={true}
          touchRatio={1}
          key={`${activeHourlyDay?.dateKey}-${width}`}
          onSwiper={handleSwiper}
          onSetTranslate={handleSetTranslate}
        >
          <SwiperSlide className={styles.slide} style={{ width }}>
            {children}
          </SwiperSlide>
        </Swiper>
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
