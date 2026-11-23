import styles from "./detailsDaysGroup.module.scss";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, Navigation } from "swiper/modules";
import { getDayItemDayLabel, isFirstOnMonthDay } from "@utils/formatters";
import {
  selectActiveHourlyDay,
  selectVisibleHourlyDays,
} from "@store/selectors/detailsSelectors";
import useServices from "@services/useServices";
import { useParams } from "react-router";
import { isDetailsPeriod } from "@ts/weather";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "@store/store";
import { setActiveHourlyData } from "@store/slices/detailsSlice";

const DetailsDaysGroup = () => {
  const { period } = useParams();
  const dispatch = useDispatch();
  const { getTwoWeekHourlyData } = useServices();

  const validPeriod = isDetailsPeriod(period) ? period : null;

  const data = useSelector((state: RootState) =>
    selectVisibleHourlyDays(state, {
      data: getTwoWeekHourlyData.twoWeeks,
      period: validPeriod,
    }),
  );
  const activeDay = useSelector((state: RootState) =>
    selectActiveHourlyDay(state, {
      data: getTwoWeekHourlyData.twoWeeks,
      period: validPeriod,
    }),
  );

  return (
    <Swiper
      className={styles.main_wrapper}
      modules={[Navigation, FreeMode]}
      slidesPerView="auto"
      spaceBetween={6}
      freeMode={true}
      touchRatio={1}
      navigation
    >
      {data?.dataPeriod.map(({ dateKey, date, formatedDate }, i) => {
        const isActive = activeDay?.dateKey === dateKey;

        return (
          <SwiperSlide
            className={styles.slide}
            key={dateKey}
            onClick={() => dispatch(setActiveHourlyData(dateKey))}
            style={isActive ? { backgroundColor: "rgba(38, 38, 51, 1)" } : {}}
          >
            <p
              className={styles.name}
              style={isActive ? { color: "white" } : {}}
            >
              {isFirstOnMonthDay({
                i,
                date,
                dateKey,
                localDateData: {
                  weekday: "short",
                  day: "numeric",
                  month: "long",
                },
                fallback: getDayItemDayLabel(formatedDate),
              })}
            </p>
          </SwiperSlide>
        );
      })}
    </Swiper>
  );
};

export default DetailsDaysGroup;
