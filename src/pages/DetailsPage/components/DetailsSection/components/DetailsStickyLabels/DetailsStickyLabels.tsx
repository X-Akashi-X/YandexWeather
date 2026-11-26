import type { TwoWeekDayData } from "@ts/weather";
import styles from "./detailsStickyLabels.module.scss";
import { useMemo } from "react";
import { getRoadSegments } from "@utils/formatters";
import {
  DETAILS_APPARENT_LABEL_START_X,
  DETAILS_TW_CHART_STEP,
} from "@constants/components/details";

const DetailsStickyLabels = ({ activeDay }: { activeDay: TwoWeekDayData }) => {
  const roadSegments = useMemo(
    () => getRoadSegments(activeDay.fullHours),
    [activeDay.fullHours],
  );

  return (
    <>
      <div
        className={styles.apparent_label}
        data-sticky-label
        data-start-x={DETAILS_APPARENT_LABEL_START_X}
      >
        Ощущается
      </div>
      {roadSegments.map((segment, index) => {
        const nextSegment = roadSegments[index + 1];

        const startX = segment.startIndex * DETAILS_TW_CHART_STEP;

        const nextStartX = nextSegment
          ? nextSegment.startIndex * DETAILS_TW_CHART_STEP
          : 1_000_000;

        return (
          <div
            className={styles.road_label}
            key={`${segment.startIndex}-${segment.text}`}
            data-sticky-label
            data-start-x={startX}
            data-next-start-x={nextSegment ? nextStartX : undefined}
          >
            {segment.text}
          </div>
        );
      })}
    </>
  );
};

export default DetailsStickyLabels;
