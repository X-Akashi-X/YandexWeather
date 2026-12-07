import {
  DEGREES_PER_DIRECTION,
  KNOWN_NEW_MOON,
  MS_IN_DAY,
  SYNODIC_MONTH,
  TOTAL_WIND_DIRECTIONS,
} from "@constants/conversions";
import { weatherMap } from "./weatherMapper/weatherMapper";
import { WIND_DIRECTIONS } from "@constants/weather";
import {
  MIDWEEK,
  SATURDAY,
  SUNDAY,
  TODAY,
  TOMORROW,
} from "@constants/daysCodes";
import type { isFirstOnMonthDay, RoadSegment } from "@ts/utils";
import type {
  AdvancedDayItem,
  DetailsPeriod,
  TwoWeekDayData,
  TwoWeekHourlyItem,
} from "@ts/weather";

/**
 * Converts a wind direction angle in degrees into a localized cardinal or intercardinal compass label.
 *
 * @param deg - Wind direction in degrees (0 to 360).
 * @returns The localized wind direction string from `WIND_DIRECTIONS`.
 */
export function getWindDirection(deg: number) {
  const index = Math.round(deg / DEGREES_PER_DIRECTION) % TOTAL_WIND_DIRECTIONS;
  return WIND_DIRECTIONS[index];
}

/**
 * Determines the dominant WMO weather code from an array of codes using weighted category scoring.
 *
 * @param arg - Array of numeric WMO weather codes.
 * @returns The representative primary WMO weather code of the highest-weighted weather group, or `0` if empty.
 */
export function getAvgWeatherCode(arg: number[]) {
  if (!arg?.length) return 0;

  const codeCounts: Record<number, { name: string; weight: number }> = {};
  const sortedKeys = Object.keys(weatherMap).toSorted();

  for (const key of sortedKeys) {
    const group = weatherMap[key as keyof typeof weatherMap];
    for (const code of group.codes) {
      codeCounts[code] = {
        name: key,
        weight: group.weight,
      };
    }
  }

  const groupCounts: Record<string, number> = {};

  for (const code of arg) {
    const result = codeCounts[code];
    if (result) {
      groupCounts[result.name] =
        (groupCounts[result.name] || 0) + result.weight;
    }
  }

  const currentGroup = Object.keys(groupCounts).toSorted(
    (a, b) => groupCounts[b] - groupCounts[a],
  )[0];

  return weatherMap[currentGroup as keyof typeof weatherMap].codes[0];
}

/**
 * Formats a numeric temperature value by prepending a `"+"` sign if it is strictly positive.
 *
 * @param value - The numeric value to format.
 * @returns A string with a leading `"+"` for positive numbers, or the plain string representation otherwise.
 */
export function shouldShowPlus(value: number) {
  return value > 0 ? `+${value}` : String(value);
}

/**
 * Formats a numeric range into a `"min-max"` string, or returns a single number string if both bounds are equal.
 *
 * @param min - The minimum value of the range.
 * @param max - The maximum value of the range.
 * @returns A formatted range string (e.g., `"5-10"` or `"5"`).
 */
export function shouldShowDash(min: number, max: number) {
  return min === max ? String(min) : `${min}-${max}`;
}

/**
 * Generates HTML id and data-attributes for a forecast day card based on its list index and day of the week.
 *
 * @param i - The zero-based index of the day in the forecast list.
 * @param weekend - The day of the week index (0 for Sunday through 6 for Saturday).
 * @param dateKey - The Date form - "xxxx-xx-xx".
 * @returns An object containing `id` and boolean `data-detailed-*` attributes for styling hooks.
 */
export function getDayItemAttributes(
  i: number,
  weekdayCode: number,
  dateKey: string,
) {
  return {
    id: `day-${dateKey}`,
    "data-detailed-today": i === TODAY,
    "data-detailed-tomorrow": i === TOMORROW,
    "data-detailed-midweek": i === MIDWEEK,
    "data-detailed-weekend": weekdayCode === SATURDAY || weekdayCode === SUNDAY,
  };
}

/**
 * Returns a localized day label (`"Сегодня"`, `"Завтра"`, or the weekday name) based on the item's forecast index.
 *
 * @param i - The zero-based index of the day in the forecast list.
 * @param weekday - The fallback localized weekday string.
 * @returns `"Сегодня"` for today, `"Завтра"` for tomorrow, or the provided `weekday` string.
 */
export function getDayItemDayLabel(weekday: string) {
  const todayDate = new Date();
  const tomorrowDate = new Date(todayDate);
  tomorrowDate.setDate(todayDate.getDate() + 1);

  const getLabels = (date: Date) => ({
    short: date.toLocaleDateString("ru-RU", {
      weekday: "short",
      day: "numeric",
    }),
    long: date.toLocaleDateString("ru-RU", {
      weekday: "long",
    }),
  });

  const today = getLabels(todayDate);
  const tomorrow = getLabels(tomorrowDate);

  if (Object.values(today).includes(weekday)) return "Сегодня";
  if (Object.values(tomorrow).includes(weekday)) return "Завтра";
  return weekday;
}

/**
 * Formats a localized date label when a day marks the 1st of a month (or the first item if flagged), otherwise returns a fallback.
 *
 * @param params - Configuration object containing item index, day of month, ISO date string, date format options, fallback string, and first-item flag.
 * @returns The formatted Russian locale date string, or the `fallback` string.
 */
export function isFirstOnMonthDay({
  i,
  date,
  dateKey,
  localDateData,
  fallback,
  monthOnFirstItem = false,
}: isFirstOnMonthDay) {
  const isCurrentDay = i === 0;
  const isFirstOnMonthDay = date === 1;

  if (isFirstOnMonthDay || (monthOnFirstItem && isCurrentDay)) {
    return `${new Date(dateKey).toLocaleDateString("ru-RU", localDateData)}`;
  }
  return fallback;
}

/**
 * Calculates the astronomical lunar phase fraction (from 0.0 to 1.0) for a given calendar date at 12:00 UTC.
 *
 * @param year - The full year (e.g., 2026).
 * @param monthIndex - The zero-based month index (0 for January to 11 for December).
 * @param day - The day of the month (1 to 31).
 * @returns A normalized phase value between `0` and `1` representing progress through the synodic month.
 */
export const calcMoonPhase = (
  year: number,
  monthIndex: number,
  day: number,
) => {
  const target = Date.UTC(year, monthIndex, day, 12);
  const daysSince = (target - KNOWN_NEW_MOON) / MS_IN_DAY;
  const cycles = daysSince / SYNODIC_MONTH;

  return ((cycles % 1) + 1) % 1;
};

/**
 * Converts a `Date` object into a `YYYY-MM-DD` string key.
 *
 * @param date - The source date.
 * @returns A formatted date string in the local timezone (e.g., `"2026-11-20"`).
 */
const getDateKey = (date: Date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

/**
 * Returns a new date shifted by the specified number of days.
 * Sets the time to 12:00 PM to prevent daylight saving time (DST) shifts.
 *
 * @param date - The base date.
 * @param amount - Number of days to add (can be negative).
 * @returns A new `Date` instance.
 */
const addDays = (date: Date, amount: number) => {
  const result = new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate(),
    12,
  );

  result.setDate(result.getDate() + amount);

  return result;
};

/**
 * Calculates date keys (`YYYY-MM-DD`) for the upcoming weekend.
 * If today is Sunday, returns only today's key.
 * Otherwise, returns keys for the upcoming Saturday and Sunday.
 *
 * @returns An array of weekend date keys.
 */
const getWeekendDaysKeys = () => {
  const today = new Date();
  const weekday = today.getDay();

  if (weekday === 0) {
    return [getDateKey(today)];
  }

  const daysUntilSaturday = (6 - weekday + 7) % 7;

  const saturday = addDays(today, daysUntilSaturday);
  const sunday = addDays(saturday, 1);

  return [getDateKey(saturday), getDateKey(sunday)];
};

/**
 * Filters a generic array of weather forecast items by the selected time period
 * and generates a corresponding localized display title.
 *
 * @typeParam T - The forecast item type (e.g., `AdvancedDayItem` or `TwoWeekDayData`).
 * @param data - Raw array of daily forecast items to filter.
 * @param period - Selected forecast period (`"today"`, `"tomorrow"`, `"weekend"`, or a numeric day count string such as `"7"`).
 * @param getItemDateKey - Selector callback that extracts a `YYYY-MM-DD` date key string from a forecast item.
 * @returns An object containing the filtered `dataPeriod` array and the localized `periodTitle`.
 */
export const getDetailsDays = <T>(
  data: T[],
  period: DetailsPeriod,
  getItemDateKey: (item: T) => string,
) => {
  switch (period) {
    case "today": {
      const today = getDateKey(new Date());

      return {
        dataPeriod: data.filter((day) => getItemDateKey(day) === today),
        periodTitle: "сегодня",
      };
    }

    case "tomorrow": {
      const tomorrow = getDateKey(addDays(new Date(), 1));

      return {
        dataPeriod: data.filter((day) => getItemDateKey(day) === tomorrow),
        periodTitle: "завтра",
      };
    }

    case "weekend": {
      const weekendDates = new Set(getWeekendDaysKeys());

      return {
        dataPeriod: data.filter((day) => weekendDates.has(getItemDateKey(day))),
        periodTitle: "выходные",
      };
    }

    default: {
      const daysCount = parseInt(period, 10);

      return {
        dataPeriod: data.slice(0, daysCount),
        periodTitle: `${daysCount} дней`,
      };
    }
  }
};

/**
 * Extracts the `YYYY-MM-DD` date key from an `AdvancedDayItem` object.
 * Intended to be used as a `getItemDateKey` selector for {@link getDetailsDays}.
 *
 * @param day - The advanced daily forecast item.
 * @returns The item's `advancedDateKey` string.
 */
export const getAdvancedTwoWeeks = (day: AdvancedDayItem) => {
  return day.advancedDateKey;
};

/**
 * Extracts the `YYYY-MM-DD` date key from a `TwoWeekDayData` object.
 * Intended to be used as a `getItemDateKey` selector for {@link getDetailsDays}.
 *
 * @param day - The two-week hourly forecast day item.
 * @returns The item's `dateKey` string.
 */
export const getTwoWeekHourly = (day: TwoWeekDayData) => {
  return day.dateKey;
};

/**
 * Groups consecutive hourly forecast items with identical road condition categories
 * (`text` and `fill`) into contiguous index ranges.
 *
 * Useful for rendering merged timeline blocks or colored road status segments
 * across hourly charts without repeating identical adjacent labels.
 *
 * @param hours - Array of hourly forecast items containing `twoWeekHourlyRoadCategory`.
 * @returns An array of {@link RoadSegment} objects, each defining `startIndex`, `endIndex`, `text`, and `fill`.
 */
export const getRoadSegments = (hours: TwoWeekHourlyItem[]) => {
  return hours.reduce<RoadSegment[]>((segments, hour, index) => {
    const { text, fill } = hour.twoWeekHourlyRoadCategory;

    const lastSegment = segments[segments.length - 1];

    if (lastSegment && lastSegment.text === text && lastSegment.fill === fill) {
      lastSegment.endIndex = index;
    } else {
      segments.push({
        startIndex: index,
        endIndex: index,
        text,
        fill,
      });
    }

    return segments;
  }, []);
};

/**
 * Generates a random integer within the specified range `[min, max]`.
 *
 * Note: Uses `Math.round()`, which can occasionally produce `max + 1`
 * and slightly skew the probability distribution at the range boundaries.
 *
 * @param min - The lower bound of the range.
 * @param max - The upper bound of the range.
 * @returns A random integer between `min` and `max`.
 */
export const getRandomInteger = (min: number, max: number) => {
  return Math.round(Math.random() * (max - min + 1) + min);
};
