import type { DetailsTabsProps } from "@ts/props";
import {
  DetailsContentSection,
  DetailsTimeline,
  DetailsTimelineFewType,
  DetailsTimelineTemperature,
  DetailsTimelineWind,
} from "../indexComponents";
import DetailsPressureChart from "../DetailsPressureChart/DetailsPressureChart";
import { pressureHourlyToChartItems } from "@adapters/pressureChartAdapters";

const DetailsRunningSport = ({
  dataHourly,
  activeHourlyDay,
  width,
  refs,
}: DetailsTabsProps) => {
  const {
    stickyOverlayRef,
    viewportRef,
    headerContainerRefs,
    temperatureRowRef,
    windRef,
    visibilityRef,
    humidityRef,
    UVRef,
    pressureRef,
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
      <DetailsTimelineTemperature
        activeDay={activeHourlyDay}
        ref={temperatureRowRef}
      />
      <DetailsTimelineWind activeDay={activeHourlyDay} ref={windRef} />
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
      <DetailsTimelineFewType title="УФ-индекс" ref={UVRef}>
        {activeHourlyDay.fullHours.map(
          ({ twoWeekHourlyUV, twoWeekHourlyTime }) => (
            <p key={twoWeekHourlyTime}>{twoWeekHourlyUV}</p>
          ),
        )}
      </DetailsTimelineFewType>
      <DetailsTimelineFewType title="Видимость" ref={visibilityRef}>
        {activeHourlyDay.fullHours.map(
          ({ twoWeekHourlyVisibility, twoWeekHourlyTime }) => (
            <p key={twoWeekHourlyTime}>
              {twoWeekHourlyVisibility >= 10 ? ">10" : twoWeekHourlyVisibility}
              км
            </p>
          ),
        )}
      </DetailsTimelineFewType>
    </DetailsContentSection>
  );
};

export default DetailsRunningSport;
