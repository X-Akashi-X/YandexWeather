import { getGeneralConfig } from "./config";
import styles from "./detailsGeneralInfo.module.scss";
import type { TwoWeekDayData } from "@ts/weather";

const DetailsGeneralInfo = ({ activeDay }: { activeDay: TwoWeekDayData }) => {
  const config = getGeneralConfig(activeDay);

  return (
    <div className={styles.main_wrapper}>
      <h3>Общие</h3>
      <div className={styles.generals_wrapper}>
        {config.map(({ title, value }) => (
          <div className={styles.generals_item} key={title}>
            <p className={styles.title}>{title}</p>
            <p className={styles.value}>{value}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DetailsGeneralInfo;
