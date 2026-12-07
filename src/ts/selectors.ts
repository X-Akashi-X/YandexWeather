import type { AdvancedDayItem, DetailsPeriod, TwoWeekDayData } from "./weather";

export type SelectAdvancedDaysParams = {
  data: AdvancedDayItem[];
  period: DetailsPeriod | null;
};

export type SelectHourlyDaysParams = {
  data: TwoWeekDayData[];
  period: DetailsPeriod | null;
};
