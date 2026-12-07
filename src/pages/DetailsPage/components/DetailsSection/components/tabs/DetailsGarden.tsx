import type { DetailsTabsProps } from "@ts/props";
import {
  DetailsContentSection,
  DetailsPressureChart,
  DetailsTimeline,
  DetailsTimelineFewType,
  DetailsTimelineTemperature,
  DetailsTimelineWind,
} from "../indexComponents";
import { pressureHourlyToChartItems } from "@adapters/pressureChartAdapters";

const DetailsGarden = ({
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
    humidityRef,
    pressureRef,
    soilTemperatureRef,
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
      <DetailsTimelineFewType title="Почва" ref={soilTemperatureRef}>
        {activeHourlyDay.fullHours.map(
          ({ twoWeekHourlySoilTemperature, twoWeekHourlyTime }) => (
            <p key={twoWeekHourlyTime}>{twoWeekHourlySoilTemperature}°</p>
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

export default DetailsGarden;
