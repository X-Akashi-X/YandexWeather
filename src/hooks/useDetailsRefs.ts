import { useMemo, useRef } from "react";

export const useDetailsRefs = () => {
  const stickyOverlayRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const temperatureRowRef = useRef<HTMLDivElement>(null);
  const roadRef = useRef<HTMLDivElement>(null);
  const visibilityRef = useRef<HTMLDivElement>(null);
  const windRef = useRef<HTMLDivElement>(null);
  const humidityRef = useRef<HTMLDivElement>(null);
  const UVRef = useRef<HTMLDivElement>(null);
  const pressureRef = useRef<HTMLDivElement>(null);
  const soilTemperatureRef = useRef<HTMLDivElement>(null);
  const headerContainerRefs = useMemo(
    () => [
      roadRef,
      visibilityRef,
      windRef,
      humidityRef,
      UVRef,
      pressureRef,
      soilTemperatureRef,
    ],
    [],
  );

  return {
    stickyOverlayRef,
    viewportRef,
    temperatureRowRef,
    roadRef,
    visibilityRef,
    windRef,
    humidityRef,
    UVRef,
    pressureRef,
    soilTemperatureRef,
    headerContainerRefs,
  };
};
