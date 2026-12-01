import type { DetailsTabsProps } from "@ts/props";
import {
  DetailsTimeline,
  DetailsTimelineRoad,
  DetailsTimelineWind,
  DetailsTimelineFewType,
  DetailsContentSection,
  DetailsTimelineTemperature,
} from "../indexComponents";

const DetailsRide = ({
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
    roadRef,
    visibilityRef,
    windRef,
  } = refs;

  return (
    <DetailsContentSection
      dataHourly={dataHourly}
      activeHourlyDay={activeHourlyDay}
      stickyOverlayRef={stickyOverlayRef}
      viewportRef={viewportRef}
      width={width}
      headerContainerRefs={headerContainerRefs}
      showRoadLabels={true}
    >
      <DetailsTimeline activeDay={activeHourlyDay} />
      <DetailsTimelineTemperature
        activeDay={activeHourlyDay}
        ref={temperatureRowRef}
      />
      <DetailsTimelineRoad activeDay={activeHourlyDay} ref={roadRef} />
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
      <DetailsTimelineWind activeDay={activeHourlyDay} ref={windRef} />
    </DetailsContentSection>
  );
};

export default DetailsRide;
