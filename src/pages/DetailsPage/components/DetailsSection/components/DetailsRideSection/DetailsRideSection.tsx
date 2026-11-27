import { useParams } from "react-router";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode } from "swiper/modules";
import type { Swiper as SwiperInstance } from "swiper";
import DetailsDaysGroup from "../DetailsDaysGroup/DetailsDaysGroup";
import DetailsTimeline from "../DetailsTimeline/DetailsTimeline";
import styles from "./detailsRideSection.module.scss";
import useServices from "@services/useServices";
import { isDetailsPeriod } from "@ts/weather";
import { useSelector } from "react-redux";
import type { RootState } from "@store/store";
import {
  selectActiveHourlyDay,
  selectVisibleHourlyDays,
} from "@store/selectors/detailsSelectors";
import {
  DETAILS_TW_CHART_STEP,
  DEFAULT_STICKY_LEFT,
} from "@constants/components/details";
import DetailsTimelineTemperature from "../DetailsTimelineTemperature/DetailsTimelineTemperature";
import DetailsTimelineFewType from "../DetailsTimelineFewType/DetailsTimelineFewType";
import DetailsTimelineRoad from "../DetailsTimelineRoad/DetailsTimelineRoad";
import { useCallback, useLayoutEffect, useRef } from "react";
import DetailsStickyLabels from "../DetailsStickyLabels/DetailsStickyLabels";

const DetailsRideSection = () => {
  const { period } = useParams();
  const { getTwoWeekHourlyData } = useServices();

  const validPeriod = isDetailsPeriod(period) ? period : null;

  const dataHourly = useSelector((state: RootState) =>
    selectVisibleHourlyDays(state, {
      data: getTwoWeekHourlyData.twoWeeks,
      period: validPeriod,
    }),
  );
  const activeHourlyDay = useSelector((state: RootState) =>
    selectActiveHourlyDay(state, {
      data: getTwoWeekHourlyData.twoWeeks,
      period: validPeriod,
    }),
  );

  const stickyOverlayRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const temperatureRowRef = useRef<HTMLDivElement>(null);
  const roadRowRef = useRef<HTMLDivElement>(null);

  const activeHourlyData = dataHourly && activeHourlyDay;

  const width =
    (activeHourlyDay?.fullHours.length ?? 1) * DETAILS_TW_CHART_STEP;

  const updateOverlayTranslate = useCallback((translate: number) => {
    const overlay = stickyOverlayRef.current;

    if (!overlay) return;

    const labels = overlay.querySelectorAll<HTMLElement>("[data-sticky-label]");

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
  }, []);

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
    const temperatureRow = temperatureRowRef.current;
    const roadRow = roadRowRef.current;
    const overlay = stickyOverlayRef.current;

    if (!viewport || !temperatureRow || !roadRow || !overlay) return;

    const updatePosition = () => {
      const viewportTop = viewport.getBoundingClientRect().top;
      const temperatureRect = temperatureRow.getBoundingClientRect();
      const roadRect = roadRow.getBoundingClientRect();

      overlay.style.setProperty(
        "--apparent-label-top",
        `${temperatureRect.bottom - viewportTop - 58}px`,
      );

      overlay.style.setProperty(
        "--road-label-top",
        `${roadRect.top - viewportTop + (roadRect.height - 5) / 2}px`,
      );
    };

    updatePosition();

    const observer = new ResizeObserver(updatePosition);

    observer.observe(viewport);
    observer.observe(temperatureRow);
    observer.observe(roadRow);

    return () => observer.disconnect();
  }, [activeHourlyDay?.dateKey, width]);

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
            {activeHourlyDay && <DetailsTimeline activeDay={activeHourlyDay} />}
            {activeHourlyDay && (
              <div ref={temperatureRowRef}>
                <DetailsTimelineTemperature activeDay={activeHourlyDay} />
              </div>
            )}
            {activeHourlyDay && (
              <div ref={roadRowRef}>
                <DetailsTimelineRoad activeDay={activeHourlyDay} />
              </div>
            )}
            {activeHourlyDay && (
              <DetailsTimelineFewType title="Видимость">
                {activeHourlyDay.fullHours.map(
                  ({ twoWeekHourlyVisibility, twoWeekHourlyTime }) => (
                    <p key={twoWeekHourlyTime}>
                      {twoWeekHourlyVisibility >= 10
                        ? ">10"
                        : twoWeekHourlyVisibility}
                      км
                    </p>
                  ),
                )}
              </DetailsTimelineFewType>
            )}
          </SwiperSlide>
        </Swiper>

        {activeHourlyDay && (
          <div className={styles.sticky_overlay} ref={stickyOverlayRef}>
            <DetailsStickyLabels activeDay={activeHourlyDay} />
          </div>
        )}
      </div>
    </section>
  );
};

export default DetailsRideSection;
