import type {
  defaultCategoryType,
  getMoonPhase,
} from "@utils/categories/categories";
import type {
  AdvancedDayItem,
  DetailedForecastPeriod,
  MonthlyDailyData,
  MonthlyMoonPhaseGroup,
  PeriodAverages,
  TwoWeekDayData,
} from "./weather";
import type { Dispatch, ReactNode, SetStateAction } from "react";
import type { selectVisibleHourlyDays } from "@store/selectors/detailsSelectors";
import type { useDetailsRefs } from "@hooks/useDetailsRefs";
{
  /*DetailedForecast*/
}
export type DetailedForecastProps = {
  data: AdvancedDayItem[] | DetailedForecastPeriod;
  isTo?: boolean;
};

type TimeOfDayItems = {
  timeOfDay: string;
  temp: string;
  effect: string;
  info: string;
  apparentTemp: string;
  windSpeed: number;
  windDirection: number;
  windDirectionText: string;
  humidity: number;
  pressure: number;
};

export type TimeOfDayItemsObject = {
  data: TimeOfDayItems;
};
{
  /*LifestyleForecast*/
}
export type LifestyleLinkItems = {
  link: string;
  icon: string;
  title: string;
};
{
  /*CurrentWeather*/
}
export type CurrentWeatherEffectDetails = {
  currentWindSpeed: number;
  currentWindDirection: string;
  currentPressure: number;
  currentHumidity: number;
  currentWaterTemperature: string;
};

export type EffectDetailsItems = {
  icon: string;
  text: string;
  alt: string;
};
{
  /*WeatherAndFeelings*/
}
export type CurrentFeelingSlides = {
  currentPressure: number;
  currentPressureCategory: ReturnType<typeof defaultCategoryType>;
  currentPollenCategory: ReturnType<typeof defaultCategoryType>;
  currentUVCategory: ReturnType<typeof defaultCategoryType>;
  currentUVIndex: number;
};

export type TodayFeelingSlides = {
  todayMagneticField: number;
  todayMagneticFieldCategory: ReturnType<typeof defaultCategoryType>;
  todayMoonPhase: ReturnType<typeof getMoonPhase>;
};

type FeelingItems = {
  img?: string;
  category?: ReturnType<typeof defaultCategoryType>;
  title: string;
  text: string;
  classImg?: string;
  number?: number;
  link: string;
};

export type roadFeelingItemsObjectRef = {
  data: FeelingItems;
};
{
  /*WeekStatus*/
}
export type TodayWeekStatusSlides = {
  todayMaxTemperature: string;
  todayMinTemperature: string;
  todayWindGusts: number;
  todayMinMaxWindSpeed: string;
  todayWeatherEffect: string;
  todayWeatherInfo: string;
  todayWindCategory: string;
};

export type TomorrowWeekStatusSlides = {
  tomorrowWeatherEffect: string;
  tomorrowMinTemperature: string;
  tomorrowMaxTemperature: string;
  tomorrowMinMaxWindSpeed: string;
  tomorrowWindGusts: number;
  tomorrowWeatherInfo: string;
  tomorrowWindCategory: string;
};

export type WeeklyWeekStatusSlides = {
  weekAvgMinTemperature: string;
  weekAvgMaxTemperature: string;
  weekAvgMinMaxWindSpeed: string;
  weekAvgWindGusts: number;
  weekAvgWeatherEffect: string;
  weekAvgWeatherInfo: string;
  weekAvgWindCategory: string;
};

export type WeekendWeekStatusSlides = {
  weekendMinTemperature: string;
  weekendMaxTemperature: string;
  weekendMinMaxWindSpeed: string;
  weekendWindGusts: number;
  weekendWeatherEffect: string;
  weekendWeatherInfo: string;
  weekendWindCategory: string;
};

type WeekStatusItems = {
  attribute?: string;
  img: string;
  title: string;
  info: string;
  minTemp?: string;
  maxTemp?: string;
  windCategory?: string;
  minMaxWindSpeed?: string;
  windGusts?: number;
  linkRout?: string;
  staticText?: string;
};

export type WeekStatusItemsObject = {
  data: WeekStatusItems;
};
{
  /*WeatherOnMaps*/
}
export type MiniMapSlides = {
  link: string;
  bgURL: string;
  title: string;
};
{
  /*FAQ*/
}
export type FAQMainCurrentItems = {
  currentTemperature: string;
  currentApparentTemperature: string;
  currentWindSpeed: number;
  currentWindDirection: string;
  currentHumidity: number;
  currentPressure: number;
  currentWeatherInfo: string;
};

export type FAQMainTodayItems = {
  todayMinTemperature: string;
  todayMaxTemperature: string;
  todayPrecipitationProbability: string;
  todayMinMaxWindSpeed: string;
  todayWindGusts: number;
  todayMinHumidity: number;
  todayMaxHumidity: number;
  todayMinPressure: number;
  todayMaxPressure: number;
  todayWindCategory: string;
};

export type FAQMainAdvancedItems = {
  morning: PeriodAverages;
  day: PeriodAverages;
  evening: PeriodAverages;
  night: PeriodAverages;
};

export type FAQItemData = {
  text: string;
  title: string;
  id?: string;
};

export type FAQTodayPressureItems = {
  todayPressure: number;
};
export type FAQTomorrowPressureItems = {
  tomorrowPressure: number;
};

export type FAQItemProps = FAQItemData & {
  activeItem: number | null;
  i: number;
  toggle: (i: number) => void;
};
export type FAQMoonPhasesItem = {
  newMoon: MonthlyMoonPhaseGroup;
  waxingMoon: MonthlyMoonPhaseGroup;
  fullMoon: MonthlyMoonPhaseGroup;
  waningMoon: MonthlyMoonPhaseGroup;
  currentMonth: MonthlyDailyData;
};
{
  /*SettingsDropdown*/
}
export type NavigationItems = {
  imgTitle?: string;
  imgTextTitle?: string;
  title: string;
  link?: string;
};
{
  /*CurrentForecastData*/
}
export type DataLeftItems = {
  currentTemperature: string;
  currentWindSpeed: number;
};
export type DataRightItems = {
  currentHumidity: number;
  currentUVIndex: number;
};
export type DataItems = {
  title: string;
  forecastText: string;
};
{
  /*AllergiesGroups*/
}
export type AllergiesStateActive = {
  active: { name: string; value: number } | null;
  setActive?: Dispatch<SetStateAction<{ name: string; value: number } | null>>;
};
{
  /*MagneticForecastChart*/
}

export type MagneticChartItem = {
  label: string | number;
  value: number;
  isPast?: boolean;
};

export type MagneticForecastChartProps = {
  data: MagneticChartItem[];
  title: string;
  subTitle?: string;
};
{
  /*PressureDays*/
}
export type PressureStateActive = {
  active: string | null;
  setActive?: Dispatch<SetStateAction<string | null>>;
};
export type PressureChartItem = {
  label: string;
  value: number;
};
{
  /*MoonDetails*/
}
export type DefaultMoonDetailsItems = {
  moonrise: string;
  moonset: string;
  visibility: string;
  age: string;
};
{
  /*MoonCalendar*/
}
export type MoonCalendarStateActive = {
  month: MonthlyDailyData;
  activeDay: number;
  setSelectedDay: (day: number) => void;
};
{
  /*MoonSelectedInfo*/
}
export type MoonSelectedInfoItems = {
  moonPhase: ReturnType<typeof getMoonPhase>;
  formattedDate: string;
  formattedWeekend: string;
  details: DefaultMoonDetailsItems;
};
{
  /*UVIndexSection*/
}
export type UVIndexStateActive = {
  active?: TwoWeekDayData | null;
  setActive?: Dispatch<SetStateAction<string | null>>;
  activeDateKey?: string | null;
};
{
  /*DetailsContentSection*/
}
export type DetailsContentSectionProps = {
  children: ReactNode;
  dataHourly: ReturnType<typeof selectVisibleHourlyDays>;
  activeHourlyDay: TwoWeekDayData;
  stickyOverlayRef: React.RefObject<HTMLDivElement | null>;
  viewportRef: React.RefObject<HTMLDivElement | null>;
  width: number;
  headerContainerRefs: React.RefObject<HTMLDivElement | null>[];
  showRoadLabels?: boolean;
};
{
  /*DetailsTimelineFewType*/
}
export type DetailsTimelineFewTypeProps = {
  children: ReactNode;
  title: string;
  ref: React.RefObject<HTMLDivElement | null>;
};
{
  /*DetailsStickyHeaders*/
}
export type DetailsStickyHeadersProps = {
  containerRefs: React.RefObject<HTMLDivElement | null>[];
  viewportRef: React.RefObject<HTMLDivElement | null>;
  swiperTranslateRef: React.RefObject<number>;
  updateOverlayTranslate: (translate: number) => void;
  refreshKey: unknown;
  layoutKey: string | number;
};
{
  /*DetailsTabs*/
}
type DetailsGetDetailsDaysProps = {
  dataPeriod: TwoWeekDayData[];
  periodTitle: string;
};
export type DetailsTabsProps = {
  dataHourly: DetailsGetDetailsDaysProps | null;
  activeHourlyDay: TwoWeekDayData;
  width: number;
  refs: ReturnType<typeof useDetailsRefs>;
};
