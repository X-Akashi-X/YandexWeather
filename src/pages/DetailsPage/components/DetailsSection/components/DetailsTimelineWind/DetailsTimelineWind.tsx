import styles from "./detailsTimelineWind.module.scss";
import type { TwoWeekDayData } from "@ts/weather";
import Arrow from "@assets/icons/directionArrowIcon.svg";

const DetailsTimelineWind = ({
  activeDay,
  ref,
}: {
  activeDay: TwoWeekDayData;
  ref: React.RefObject<HTMLDivElement | null>;
}) => {
  return (
    <div className={styles.main_wrapper} ref={ref}>
      <h3>Ветер, м/с</h3>
      <div className={styles.winds_wrapper}>
        {activeDay.fullHours.map(
          ({
            twoWeekHourlyWindSpeed,
            twoWeekHourlyWindDirection,
            twoWeekHourlyWindDirectionText,
            twoWeekHourlyWindGusts,
            twoWeekHourlyTime,
          }) => (
            <div className={styles.item_wrapper} key={twoWeekHourlyTime}>
              <p className={styles.wind_speed}>{twoWeekHourlyWindSpeed}</p>
              <div className={styles.direction_wrapper}>
                <img
                  src={Arrow}
                  style={{
                    transform: `rotate(${twoWeekHourlyWindDirection}deg)`,
                  }}
                  alt="arrow"
                />
                <p>{twoWeekHourlyWindDirectionText}</p>
              </div>
              <p>до {twoWeekHourlyWindGusts}</p>
            </div>
          ),
        )}
      </div>
    </div>
  );
};

export default DetailsTimelineWind;
