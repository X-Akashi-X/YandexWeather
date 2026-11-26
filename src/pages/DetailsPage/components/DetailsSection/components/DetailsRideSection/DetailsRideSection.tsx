import { useParams } from "react-router";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode } from "swiper/modules";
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
import DetailsTimeLineTemperature from "../DetailsTimeLineTemperature/DetailsTimeLineTemperature";
import { DETAILS_TW_CHART_STEP } from "@constants/components/details";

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

  const activeHourlyData = dataHourly && activeHourlyDay;

  const width =
    (activeHourlyDay?.fullHours.length ?? 1) * DETAILS_TW_CHART_STEP;

  return (
    <section className={styles.section_wrapper}>
      {activeHourlyData && (
        <DetailsDaysGroup
          dataPeriod={dataHourly.dataPeriod}
          activeDay={activeHourlyDay}
        />
      )}
      <Swiper
        className={styles.charts_wrapper}
        modules={[FreeMode]}
        slidesPerView="auto"
        freeMode={true}
        touchRatio={1}
        key={width}
      >
        <SwiperSlide className={styles.slide} style={{ width }}>
          {activeHourlyDay && <DetailsTimeline activeDay={activeHourlyDay} />}
          {activeHourlyDay && (
            <DetailsTimeLineTemperature activeDay={activeHourlyDay} />
          )}
        </SwiperSlide>
      </Swiper>
    </section>
  );
};

export default DetailsRideSection;
