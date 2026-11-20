import styles from "./detailsSection.module.scss";
import DetailedForecast from "@components/DetailedForecast/DetailedForecast";
import useServices from "@services/useServices";
import type { RootState } from "@store/store";
import { useEffect, useMemo } from "react";
import { useSelector } from "react-redux";
import { Navigate, useLocation, useParams } from "react-router";
import DetailsDateAndTabs from "./components/DetailsDateAndTabs/DetailsDateAndTabs";
import { isDetailsPeriod } from "@ts/weather";
import { getDetailsDays } from "@utils/formatters";

/**
 * Displays the detailed weather forecast section for a specific time period.
 *
 * Validates the `period` route parameter, filters two-week forecast data accordingly,
 * handles smooth scrolling to a specific day passed via router navigation state,
 * and renders period tabs alongside the forecast list.
 *
 * Redirects to the home page (`"/"`) if the route `period` parameter is invalid.
 *
 * @returns The rendered details section or a `<Navigate>` redirect on invalid period.
 */
const DetailsSection = () => {
  const { period } = useParams();
  const location = useLocation();
  const { activeTab } = useSelector((state: RootState) => state.details);
  const { getAdvancedTwoWeeksData } = useServices();

  const validPeriod = isDetailsPeriod(period) ? period : null;

  const visibleDays = useMemo(() => {
    if (!validPeriod) return null;

    return getDetailsDays(getAdvancedTwoWeeksData, validPeriod);
  }, [getAdvancedTwoWeeksData, validPeriod]);

  const navigationState = location.state as { scrollToDay?: string | null };

  const scrollToDay = navigationState?.scrollToDay;

  useEffect(() => {
    if (!scrollToDay) return;

    const targetExists = visibleDays?.dataPeriod.some(
      (day) => day.advancedDateKey === scrollToDay,
    );

    if (!targetExists) return;

    const frame = requestAnimationFrame(() => {
      document
        .getElementById(`day-${scrollToDay}`)
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
    });

    return () => cancelAnimationFrame(frame);
  }, [location.key, scrollToDay, visibleDays]);

  //404 написать
  if (!validPeriod) {
    return <Navigate to="/" replace />;
  }

  return (
    <section className={styles.section_wrapper}>
      {visibleDays && (
        <DetailsDateAndTabs
          activeTab={activeTab}
          periodTitle={visibleDays.periodTitle}
        />
      )}
      {activeTab === "public" && visibleDays && (
        <DetailedForecast data={visibleDays} />
      )}
    </section>
  );
};

export default DetailsSection;
