import type { TwoWeekDayData } from "@ts/weather";
import styles from "./detailsTimelineTemperature.module.scss";

const DetailsTimelineTemperature = ({
  activeDay,
  ref,
}: {
  activeDay: TwoWeekDayData;
  ref: React.RefObject<HTMLDivElement | null>;
}) => {
  return (
    <div className={styles.main_wrapper} ref={ref}>
      {activeDay.fullHours.map(
        ({
          twoWeekHourlyWeatherEffect,
          twoWeekHourlyTemperature,
          twoWeekHourlyApparentTemperature,
          twoWeekHourlyTime,
        }) => (
          <div className={styles.item_wrapper} key={twoWeekHourlyTime}>
            <div className={styles.effect_wrapper}>
              <img src={twoWeekHourlyWeatherEffect} alt="weatherEffect" />
              <p>{twoWeekHourlyTemperature}°</p>
            </div>
            <p className={styles.apparent}>
              {twoWeekHourlyApparentTemperature}°
            </p>
          </div>
        ),
      )}
    </div>
  );
};

export default DetailsTimelineTemperature;
