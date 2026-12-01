import styles from "./detailsSection.module.scss";
import DetailedForecast from "@components/DetailedForecast/DetailedForecast";
import useServices from "@services/useServices";
import type { RootState } from "@store/store";
import { useEffect, useLayoutEffect, useMemo } from "react";
import { useSelector } from "react-redux";
import { Navigate, useLocation, useParams } from "react-router";
import DetailsDateAndTabs from "./components/DetailsDateAndTabs/DetailsDateAndTabs";
import { isDetailsPeriod } from "@ts/weather";
import {
  selectActiveHourlyDay,
  selectVisibleAdvancedDays,
  selectVisibleHourlyDays,
} from "@store/selectors/detailsSelectors";
import {
  DETAILS_ROW_PADDING_X,
  DETAILS_TW_CHART_STEP,
} from "@constants/components/details";
import { useDetailsRefs } from "@hooks/useDetailsRefs";
import {
  DetailsFishing,
  DetailsGarden,
  DetailsRide,
  DetailsRunningSport,
  DetailsWaterSport,
} from "./indexTabs";

/**
 * Main detailed weather forecast section for a specific route period.
 *
 * Responsibilities:
 * - Validates the `period` route parameter and redirects to `"/"` if invalid.
 * - Selects filtered daily (`visibleAdvancedDays`) and hourly (`dataHourly`, `activeHourlyDay`) forecast data from Redux.
 * - Dynamically measures timeline row positions via `ResizeObserver` and updates CSS custom properties
 *   (`--apparent-label-top`, `--road-label-top`, `--gusts-label-top`) on the sticky overlay container.
 * - Handles smooth scrolling to a target day card when `scrollToDay` is passed in router navigation state.
 * - Renders period navigation tabs alongside the active category view (`public`, `ride`, `runningSport`, `garden`, `fishing`, or `waterSport`).
 *
 * @returns The rendered details section or a `<Navigate>` redirect when `period` is invalid.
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

  const width =
    (activeHourlyDay?.fullHours.length ?? 1) * DETAILS_TW_CHART_STEP +
    DETAILS_ROW_PADDING_X * 2;

  const detailsRefs = useDetailsRefs();

  const { viewportRef, temperatureRowRef, roadRef, windRef, stickyOverlayRef } =
    detailsRefs;

  useLayoutEffect(() => {
    const viewport = viewportRef.current;
    const overlay = stickyOverlayRef.current;

    if (!viewport || !overlay) return;

    let frameId = 0;

    const updatePosition = () => {
      const viewportTop = viewport.getBoundingClientRect().top;

      const temperatureRect =
        temperatureRowRef.current?.getBoundingClientRect();
      const roadRect = roadRef.current?.getBoundingClientRect();
      const windRect = windRef.current?.getBoundingClientRect();

      if (temperatureRect) {
        overlay.style.setProperty(
          "--apparent-label-top",
          `${temperatureRect.bottom - viewportTop - 58}px`,
        );
      }

      if (roadRect) {
        overlay.style.setProperty(
          "--road-label-top",
          `${roadRect.top - viewportTop + (roadRect.height - 5) / 2}px`,
        );
      }

      if (windRect) {
        overlay.style.setProperty(
          "--gusts-label-top",
          `${windRect.top - viewportTop + (windRect.height + 50) / 2}px`,
        );
      }
    };

    const scheduleUpdate = () => {
      cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(updatePosition);
    };

    const observer = new ResizeObserver(updatePosition);

    [
      viewport,
      temperatureRowRef.current,
      roadRef.current,
      windRef.current,
    ].forEach((element) => {
      if (element) observer.observe(element);
    });

    scheduleUpdate();

    return () => (cancelAnimationFrame(frameId), observer.disconnect());
  }, [
    activeHourlyDay?.dateKey,
    width,
    activeTab,
    roadRef,
    stickyOverlayRef,
    temperatureRowRef,
    viewportRef,
    windRef,
  ]);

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

      {activeHourlyDay && (
        <>
          {activeTab === "ride" && (
            <DetailsRide
              dataHourly={dataHourly}
              activeHourlyDay={activeHourlyDay}
              width={width}
              refs={detailsRefs}
            />
          )}
          {activeTab === "runningSport" && (
            <DetailsRunningSport
              dataHourly={dataHourly}
              activeHourlyDay={activeHourlyDay}
              width={width}
              refs={detailsRefs}
            />
          )}
          {activeTab === "garden" && (
            <DetailsGarden
              dataHourly={dataHourly}
              activeHourlyDay={activeHourlyDay}
              width={width}
              refs={detailsRefs}
            />
          )}
          {activeTab === "fishing" && (
            <DetailsFishing
              dataHourly={dataHourly}
              activeHourlyDay={activeHourlyDay}
              width={width}
              refs={detailsRefs}
            />
          )}
          {activeTab === "waterSport" && (
            <DetailsWaterSport
              dataHourly={dataHourly}
              activeHourlyDay={activeHourlyDay}
              width={width}
              refs={detailsRefs}
            />
          )}
        </>
      )}
    </section>
  );
};

export default DetailsSection;
