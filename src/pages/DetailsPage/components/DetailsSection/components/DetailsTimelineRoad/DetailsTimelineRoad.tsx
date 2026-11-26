import type { TwoWeekDayData } from "@ts/weather";
import styles from "./detailsTimelineRoad.module.scss";
import { useMemo } from "react";
import { getRoadSegments } from "@utils/formatters";
import { DETAILS_TW_CHART_STEP } from "@constants/components/details";

const DetailsTimelineRoad = ({ activeDay }: { activeDay: TwoWeekDayData }) => {
  const roadSegments = useMemo(
    () => getRoadSegments(activeDay.fullHours),
    [activeDay.fullHours],
  );

  return (
    <div className={styles.main_wrapper}>
      <h3>Состояние дороги</h3>
      <div className={styles.segments_wrapper}>
        {roadSegments.map((segment) => {
          const hoursCount = segment.endIndex - segment.startIndex + 1;

          return (
            <div
              className={styles.segment}
              key={`${segment.startIndex}-${segment.text}`}
              style={{
                width: hoursCount * DETAILS_TW_CHART_STEP,
                backgroundColor: segment.fill,
              }}
            />
          );
        })}
      </div>
    </div>
  );
};

export default DetailsTimelineRoad;
