import styles from "./detailsDaysGroup.module.scss";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, Navigation } from "swiper/modules";
import { getDayItemDayLabel, isFirstOnMonthDay } from "@utils/formatters";
import { type TwoWeekDayData } from "@ts/weather";
import { useDispatch } from "react-redux";
import { setActiveHourlyData } from "@store/slices/detailsSlice";

const DetailsDaysGroup = ({
  dataPeriod,
  activeDay,
}: {
  dataPeriod: TwoWeekDayData[];
  activeDay: TwoWeekDayData;
}) => {
  const dispatch = useDispatch();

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
      {dataPeriod.map(({ dateKey, date, formatedDate }, i) => {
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
