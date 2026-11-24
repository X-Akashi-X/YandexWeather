import type { TwoWeekDayData } from "@ts/weather";
import styles from "./detailsTimeline.module.scss";

const DetailsTimeline = ({ activeDay }: { activeDay: TwoWeekDayData }) => {
  return (
    <div className={styles.main_wrapper}>
      {activeDay?.fullHours.map(({ twoWeekHourlyTime }) => (
        <p key={twoWeekHourlyTime}>{twoWeekHourlyTime}</p>
      ))}
    </div>
  );
};

export default DetailsTimeline;
