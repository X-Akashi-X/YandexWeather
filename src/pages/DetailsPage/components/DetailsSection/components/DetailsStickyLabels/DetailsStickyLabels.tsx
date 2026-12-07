import type { TwoWeekDayData } from "@ts/weather";
import styles from "./detailsStickyLabels.module.scss";
import { useMemo } from "react";
import { getRoadSegments } from "@utils/formatters";
import {
  DETAILS_APPARENT_LABEL_START_X,
  DETAILS_ROW_PADDING_X,
  DETAILS_SEGMENT_OFFSET,
  DETAILS_TW_CHART_STEP,
} from "@constants/components/details";

const DetailsStickyLabels = ({
  activeDay,
  showRoadLabels,
}: {
  activeDay: TwoWeekDayData;
  showRoadLabels: boolean;
}) => {
  const roadSegments = useMemo(
    () => getRoadSegments(activeDay.fullHours),
    [activeDay.fullHours],
  );

  return (
    <>
      <div
        className={`${styles.between_label} ${styles.apparent_label}`}
        data-sticky-label
        data-start-x={DETAILS_ROW_PADDING_X + DETAILS_APPARENT_LABEL_START_X}
      >
        Ощущается
      </div>

      {showRoadLabels &&
        roadSegments.map((segment, index) => {
          const nextSegment = roadSegments[index + 1];

          const startX =
            segment.startIndex * DETAILS_TW_CHART_STEP +
            index * DETAILS_SEGMENT_OFFSET;

          const nextStartX = nextSegment
            ? nextSegment.startIndex * DETAILS_TW_CHART_STEP +
              (index + 1) * DETAILS_SEGMENT_OFFSET
            : undefined;

          return (
            <div
              className={styles.road_label}
              key={`${segment.startIndex}-${segment.text}`}
              data-first-segment={index === 0}
              data-sticky-label
              data-start-x={startX}
              data-next-start-x={nextSegment ? nextStartX : undefined}
            >
              {segment.text}
            </div>
          );
        })}

      <div
        className={`${styles.between_label} ${styles.gusts_label}`}
        data-sticky-label
        data-start-x={DETAILS_ROW_PADDING_X + DETAILS_APPARENT_LABEL_START_X}
      >
        Порывы
      </div>
    </>
  );
};

export default DetailsStickyLabels;
