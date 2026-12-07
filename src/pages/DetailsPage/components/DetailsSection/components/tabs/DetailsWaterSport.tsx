import { pressureHourlyToChartItems } from "@adapters/pressureChartAdapters";
import {
  DetailsContentSection,
  DetailsPressureChart,
  DetailsTimeline,
  DetailsTimelineFewType,
  DetailsTimelineTemperature,
  DetailsTimelineWind,
} from "../indexComponents";
import type { DetailsTabsProps } from "@ts/props";

const DetailsWaterSport = ({
  dataHourly,
  activeHourlyDay,
  width,
  refs,
}: DetailsTabsProps) => {
  const {
    stickyOverlayRef,
    viewportRef,
    headerContainerRefs,
    windRef,
    temperatureRowRef,
    UVRef,
    pressureRef,
    humidityRef,
  } = refs;

  return (
    <DetailsContentSection
      dataHourly={dataHourly}
      activeHourlyDay={activeHourlyDay}
      stickyOverlayRef={stickyOverlayRef}
      viewportRef={viewportRef}
      width={width}
      headerContainerRefs={headerContainerRefs}
    >
      <DetailsTimeline activeDay={activeHourlyDay} />
      <DetailsTimelineWind activeDay={activeHourlyDay} ref={windRef} />
      <DetailsTimelineTemperature
        activeDay={activeHourlyDay}
        ref={temperatureRowRef}
      />
      <DetailsTimelineFewType title="УФ-индекс" ref={UVRef}>
        {activeHourlyDay.fullHours.map(
          ({ twoWeekHourlyUV, twoWeekHourlyTime }) => (
            <p key={twoWeekHourlyTime}>{twoWeekHourlyUV}</p>
          ),
        )}
      </DetailsTimelineFewType>
      <DetailsPressureChart
        items={pressureHourlyToChartItems(activeHourlyDay.fullHours)}
        ref={pressureRef}
      />
      <DetailsTimelineFewType title="Влажность" ref={humidityRef}>
        {activeHourlyDay.fullHours.map(
          ({ twoWeekHourlyHumidity, twoWeekHourlyTime }) => (
            <p key={twoWeekHourlyTime}>{twoWeekHourlyHumidity}%</p>
          ),
        )}
      </DetailsTimelineFewType>
    </DetailsContentSection>
  );
};

export default DetailsWaterSport;
