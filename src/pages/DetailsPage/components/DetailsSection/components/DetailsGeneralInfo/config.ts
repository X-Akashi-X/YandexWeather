import type { TwoWeekDayData } from "@ts/weather";

export const getGeneralConfig = ({
  twoWeekSunDay,
  twoWeekSunrise,
  twoWeekSunset,
  twoWeekMagneticFieldCatefory,
}: TwoWeekDayData) => [
  { title: "Восход", value: twoWeekSunrise },
  { title: "Закат", value: twoWeekSunset },
  { title: "Световой день", value: twoWeekSunDay },
  { title: "Магнитное поле", value: twoWeekMagneticFieldCatefory.text },
];
