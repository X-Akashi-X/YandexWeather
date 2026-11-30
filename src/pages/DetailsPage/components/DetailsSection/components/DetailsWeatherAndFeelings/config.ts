import type { TwoWeekDayData } from "@ts/weather";

export const getDetailsFeelingsConfig = (
  {
    twoWeekMagneticFieldCatefory,
    twoWeekMagneticField,
    twoWeekMoonPhase,
  }: TwoWeekDayData,
  cityUrl: string,
) => [
  {
    link: `/${cityUrl}/magnetic-field`,
    number: twoWeekMagneticField,
    category: twoWeekMagneticFieldCatefory,
    title: "Магнитное поле",
    text: twoWeekMagneticFieldCatefory.text,
    id: "Магнитное поле",
  },
  {
    link: `/${cityUrl}/moon`,
    img: twoWeekMoonPhase.icon,
    title: "Луна",
    text: twoWeekMoonPhase.text,
    id: "Луна",
  },
];
