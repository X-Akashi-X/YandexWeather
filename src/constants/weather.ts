import type {
  DefaultCategoryPollen,
  DefaultCategoryUV,
  TwoWeekDayData,
} from "@ts/weather";

export const DEFAULT_CATEGORY = {
  fill: 0,
  color: "grey",
  text: "данные отсутствуют",
};

export const DEFAULT_CATEGORY_POLLEN: DefaultCategoryPollen = {
  ...DEFAULT_CATEGORY,
  minAllergicsCount: 0,
  maxAllergicsCount: 0,
  colorAllergies: "",
  imgAllergies: {
    img: "",
    x: "",
    y: "",
  },
};

export const DEFAULT_CATEGORY_UV: DefaultCategoryUV = {
  ...DEFAULT_CATEGORY,
  advancedText: "",
  imgUV: "",
  bgGradient: "",
  attributeImgs: [],
};

export const DEFAULT_MOON_PHASE = { text: "данные отсутствуют", icon: "-" };

export const DEFAULT_ALLERGIES = {
  allAllergies: [],
  topAllergies: "-",
};

export const DEFAULT_PERIOD_AVERAGES = {
  advancedTemperature: "-",
  advancedApparentTemperature: "-",
  advancedWindSpeed: 0,
  advancedWindDirection: 0,
  advancedWindDirectionText: "-",
  advancedHumidity: 0,
  advancedPressure: 0,
  advancedWeatherEffect: "-",
  advancedWeatherInfo: "",
};

export const DEFAULT_ONE_DAY = {
  advancedDateKey: "-",
  advancedDate: "-",
  advancedWeekday: "-",
  advancedWeekdayCode: 0,
  morning: DEFAULT_PERIOD_AVERAGES,
  day: DEFAULT_PERIOD_AVERAGES,
  evening: DEFAULT_PERIOD_AVERAGES,
  night: DEFAULT_PERIOD_AVERAGES,
  advancedAvgWaterTemp: "",
  advancedAvgUV: 0,
  advancedUVCategory: DEFAULT_CATEGORY_UV,
  advancedAvgHumidity: "-",
  advancedAvgPressure: "-",
  advancedMagnteticField: 0,
  advancedMagnteticFieldCategory: DEFAULT_CATEGORY,
  advancedSunrise: "",
  advancedSunset: "",
  advancedSunDay: "-",
  advancedMoonPhase: DEFAULT_MOON_PHASE,
};

export const DEFAULT_CURRENT_DAY = {
  currentTemperature: "",
  currentApparentTemperature: "",
  currentWaterTemperature: "",
  currentWindSpeed: 0,
  currentWindGusts: 0,
  currentPressure: 0,
  currentHumidity: 0,
  currentUVIndex: 0,
  currentWeatherEffect: "-",
  currentWeatherInfo: "-",
  currentWindCategory: "-",
  currentWindDirection: "-",
  currentPollenCategory: DEFAULT_CATEGORY_POLLEN,
  currentAllergies: DEFAULT_ALLERGIES,
  currentPressureCategory: DEFAULT_CATEGORY,
  currentUVCategory: DEFAULT_CATEGORY_UV,
};

export const DEFAULT_TODAY = {
  todayDate: "",
  todayMinTemperature: "",
  todayMaxTemperature: "",
  todayMinMaxWindSpeed: "",
  todayWindGusts: 0,
  todayMinHumidity: 0,
  todayMaxHumidity: 0,
  todayMinPressure: 0,
  todayMaxPressure: 0,
  todayPrecipitationProbability: "",
  todayWindCategory: "",
  todayWeatherEffect: "",
  todayWeatherInfo: "",
  todayMagneticField: 0,
  todayMagneticFieldCategory: DEFAULT_CATEGORY,
  todayMoonPhase: DEFAULT_MOON_PHASE,
  todayPressure: 0,
  todayMoonrise: "",
  todayMoonset: "",
  todayMoonVisibility: "",
  todayMoonAge: "",
};

export const DEFAULT_YESTERDAY = {
  yesterdayCurrentTemp: "",
};

export const DEFAULT_TWO_WEEK_HOURLY: {
  threeDays: TwoWeekDayData[];
  sixDays: TwoWeekDayData[];
  tenDays: TwoWeekDayData[];
  twoWeeks: TwoWeekDayData[];
} = {
  threeDays: [],
  sixDays: [],
  tenDays: [],
  twoWeeks: [],
};

export const DEFAULT_WEEK = {
  weekAvgMinTemperature: "",
  weekAvgMaxTemperature: "",
  weekAvgMinMaxWindSpeed: "",
  weekAvgWindGusts: 0,
  weekAvgWeatherEffect: "",
  weekAvgWeatherInfo: "",
  weekAvgWindCategory: "",
  weekAQData: [],
};

export const DEFAULT_WEEKEND = {
  weekendMinTemperature: "",
  weekendMaxTemperature: "",
  weekendMinMaxWindSpeed: "",
  weekendWindGusts: 0,
  weekendWeatherEffect: "",
  weekendWeatherInfo: "",
  weekendWindCategory: "",
};

export const DEFAULT_TOMORROW = {
  tomorrowMinTemperature: "",
  tomorrowMaxTemperature: "",
  tomorrowMinMaxWindSpeed: "",
  tomorrowWindGusts: 0,
  tomorrowWeatherEffect: "",
  tomorrowWeatherInfo: "",
  tomorrowWindCategory: "",
  tomorrowPressure: 0,
};

export const MONTH_NAMES = [
  "Январь",
  "Февраль",
  "Март",
  "Апрель",
  "Май",
  "Июнь",
  "Июль",
  "Август",
  "Сентябрь",
  "Октябрь",
  "Ноябрь",
  "Декабрь",
];

export const POLLEN_SHORT_MONTH = [
  "мар",
  "апр",
  "май",
  "июн",
  "июл",
  "авг",
  "сен",
  "окт",
  "ноя",
];

export const WIND_DIRECTIONS = ["С", "СВ", "В", "ЮВ", "Ю", "ЮЗ", "З", "СЗ"];

export const ALLERGIES: Record<string, string> = {
  grass: "злаковые",
  alder: "ольха",
  birch: "береза",
  mugwort: "полынь",
  olive: "олива",
  ragweed: "амброзия",
};

export const SHORT_WEEKDAYS = ["пн", "вт", "ср", "чт", "пт", "сб", "вс"];
