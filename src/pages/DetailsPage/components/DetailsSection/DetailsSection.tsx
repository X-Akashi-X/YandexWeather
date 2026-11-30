import styles from "./detailsSection.module.scss";
import DetailedForecast from "@components/DetailedForecast/DetailedForecast";
import useServices from "@services/useServices";
import type { RootState } from "@store/store";
import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import { useSelector } from "react-redux";
import { Navigate, useLocation, useParams } from "react-router";
import DetailsDateAndTabs from "./components/DetailsDateAndTabs/DetailsDateAndTabs";
import { isDetailsPeriod } from "@ts/weather";
import DetailsContentSection from "./components/DetailsContentSection/DetailsContentSection";
import {
  selectActiveHourlyDay,
  selectVisibleAdvancedDays,
  selectVisibleHourlyDays,
} from "@store/selectors/detailsSelectors";
import {
  DETAILS_ROW_PADDING_X,
  DETAILS_TW_CHART_STEP,
} from "@constants/components/details";
import {
  DetailsTimeline,
  DetailsTimelineRoad,
  DetailsTimelineFewType,
  DetailsTimelineWind,
} from "./components/indexComponents";
import DetailsTimelineTemperature from "./components/DetailsTimelineTemperature/DetailsTimelineTemperature";

/**
 * Displays the detailed weather forecast section for a specific time period.
 *
 * Validates the `period` route parameter, selects filtered two-week forecast data,
 * handles smooth scrolling to a specific day passed via router navigation state,
 * and renders either the public forecast list or the ride forecast section based on `activeTab`.
 *
 * Redirects to the home page (`"/"`) if the route `period` parameter is invalid.
 *
 * @returns The rendered details section or a `<Navigate>` redirect on invalid period.
 */
const DetailsSection = () => {
  const { period } = useParams();
  const location = useLocation();
  const { activeTab } = useSelector((state: RootState) => state.details);
  const { getAdvancedTwoWeeksData, getTwoWeekHourlyData } = useServices();

  const validPeriod = isDetailsPeriod(period) ? period : null;

  const selectorParams = useMemo(
    () => ({
      data: getAdvancedTwoWeeksData,
      period: validPeriod,
    }),
    [getAdvancedTwoWeeksData, validPeriod],
  );

  const visibleAdvancedDays = useSelector((state: RootState) =>
    selectVisibleAdvancedDays(state, selectorParams),
  );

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
  const roadRef = useRef<HTMLDivElement>(null);
  const visibilityRef = useRef<HTMLDivElement>(null);
  const windRef = useRef<HTMLDivElement>(null);

  const headerContainerRefs = useMemo(
    () => [roadRef, visibilityRef, windRef],
    [],
  );

  const width =
    (activeHourlyDay?.fullHours.length ?? 1) * DETAILS_TW_CHART_STEP +
    DETAILS_ROW_PADDING_X * 2;

  useLayoutEffect(() => {
    const viewport = viewportRef.current;
    const temperatureRow = temperatureRowRef.current;
    const roadRow = roadRef.current;
    const windRow = windRef.current;
    const overlay = stickyOverlayRef.current;

    if (!viewport || !temperatureRow || !roadRow || !overlay || !windRow)
      return;

    const updatePosition = () => {
      const viewportTop = viewport.getBoundingClientRect().top;
      const temperatureRect = temperatureRow.getBoundingClientRect();
      const roadRect = roadRow.getBoundingClientRect();
      const windRect = windRow.getBoundingClientRect();

      overlay.style.setProperty(
        "--apparent-label-top",
        `${temperatureRect.bottom - viewportTop - 58}px`,
      );

      overlay.style.setProperty(
        "--road-label-top",
        `${roadRect.top - viewportTop + (roadRect.height - 5) / 2}px`,
      );

      overlay.style.setProperty(
        "--gusts-label-top",
        `${windRect.top - viewportTop + (windRect.height + 50) / 2}px`,
      );
    };

    updatePosition();

    const observer = new ResizeObserver(updatePosition);

    observer.observe(viewport);
    observer.observe(temperatureRow);
    observer.observe(roadRow);
    observer.observe(windRow);

    return () => observer.disconnect();
  }, [activeHourlyDay?.dateKey, width]);

  const navigationState = location.state as { scrollToDay?: string | null };

  const scrollToDay = navigationState?.scrollToDay;

  useEffect(() => {
    if (!scrollToDay) return;

    const targetExists = visibleAdvancedDays?.dataPeriod.some(
      (day) => day.advancedDateKey === scrollToDay,
    );

    if (!targetExists) return;

    const frame = requestAnimationFrame(() => {
      document
        .getElementById(`day-${scrollToDay}`)
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
    });

    return () => cancelAnimationFrame(frame);
  }, [location.key, scrollToDay, visibleAdvancedDays]);

  //404 написать
  if (!validPeriod) {
    return <Navigate to="/" replace />;
  }

  return (
    <section className={styles.section_wrapper}>
      <DetailsDateAndTabs activeTab={activeTab} validPeriod={validPeriod} />
      {activeTab === "public" && visibleAdvancedDays && (
        <DetailedForecast data={visibleAdvancedDays} />
      )}

      {activeTab === "ride" && activeHourlyDay && (
        <DetailsContentSection
          dataHourly={dataHourly}
          activeHourlyDay={activeHourlyDay}
          stickyOverlayRef={stickyOverlayRef}
          viewportRef={viewportRef}
          width={width}
          headerContainerRefs={headerContainerRefs}
        >
          <DetailsTimeline activeDay={activeHourlyDay} />

          <div ref={temperatureRowRef}>
            <DetailsTimelineTemperature activeDay={activeHourlyDay} />
          </div>

          <div ref={roadRef}>
            <DetailsTimelineRoad activeDay={activeHourlyDay} />
          </div>

          <div ref={visibilityRef}>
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
          </div>

          <div ref={windRef}>
            <DetailsTimelineWind activeDay={activeHourlyDay} />
          </div>
        </DetailsContentSection>
      )}
    </section>
  );
};

export default DetailsSection;
