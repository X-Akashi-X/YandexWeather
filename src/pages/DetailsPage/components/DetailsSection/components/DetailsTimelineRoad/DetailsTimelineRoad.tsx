import type { TwoWeekDayData } from "@ts/weather";
import styles from "./detailsTimelineRoad.module.scss";
import { useMemo } from "react";
import { getRoadSegments } from "@utils/formatters";
import { DETAILS_TW_CHART_STEP } from "@constants/components/details";

const DetailsTimelineRoad = ({
  activeDay,
  ref,
}: {
  activeDay: TwoWeekDayData;
  ref: React.RefObject<HTMLDivElement | null>;
}) => {
  const roadSegments = useMemo(
    () => getRoadSegments(activeDay.fullHours),
    [activeDay.fullHours],
  );

  return (
    <div className={styles.main_wrapper} ref={ref}>
      <h3>Состояние дороги</h3>
      <div className={styles.segments_wrapper}>
        {roadSegments.map((segment, i) => {
          const hoursCount = segment.endIndex - segment.startIndex + 1;
          const isLastSegment = i === roadSegments.length - 1;

          const segmentWitdh =
            hoursCount * DETAILS_TW_CHART_STEP + (isLastSegment ? 0 : 6);

          return (
            <div
              className={styles.segment}
              key={`${segment.startIndex}-${segment.text}`}
              style={{
                width: segmentWitdh,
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
