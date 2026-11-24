import { createSelector } from "@reduxjs/toolkit";
import type { RootState } from "@store/store";
import type {
  SelectAdvancedDaysParams,
  SelectHourlyDaysParams,
} from "@ts/selectors";
import {
  getAdvancedTwoWeeks,
  getDetailsDays,
  getTwoWeekHourly,
} from "@utils/formatters";

/**
 * Memoized selector that filters advanced daily forecast items by the given period
 * and attaches a localized period title.
 *
 * @param _ - The Redux root state (unused).
 * @param params - Object containing the raw `data` array (`AdvancedDayItem[]`) and target `period`.
 * @returns An object with `dataPeriod` and `periodTitle`, or `null` if `period` is invalid/falsy.
 */
export const selectVisibleAdvancedDays = createSelector(
  [
    (_: RootState, params: SelectAdvancedDaysParams) => params.data,
    (_: RootState, params: SelectAdvancedDaysParams) => params.period,
  ],
  (data, period) => {
    if (!period) return null;

    return getDetailsDays(data, period, getAdvancedTwoWeeks);
  },
);

/**
 * Memoized selector that filters two-week hourly forecast items by the given period
 * and attaches a localized period title.
 *
 * @param _ - The Redux root state (unused).
 * @param params - Object containing the raw `data` array (`TwoWeekDayData[]`) and target `period`.
 * @returns An object with `dataPeriod` and `periodTitle`, or `null` if `period` is invalid/falsy.
 */
export const selectVisibleHourlyDays = createSelector(
  [
    (_: RootState, params: SelectHourlyDaysParams) => params.data,
    (_: RootState, params: SelectHourlyDaysParams) => params.period,
  ],
  (data, period) => {
    if (!period) return null;

    return getDetailsDays(data, period, getTwoWeekHourly);
  },
);

/**
 * Memoized selector that resolves the currently selected hourly forecast day.
 *
 * Matches `state.details.activeHourlyData` against the filtered days returned by
 * {@link selectVisibleHourlyDays}, falling back to the first available day if no match is found.
 *
 * @param state - The Redux root state.
 * @param params - Parameters forwarded to {@link selectVisibleHourlyDays}.
 * @returns The matching `TwoWeekDayData` item, the first item in `dataPeriod`, or `undefined` if no days exist.
 */
export const selectActiveHourlyDay = createSelector(
  [
    (state: RootState) => state.details.activeHourlyData,
    selectVisibleHourlyDays,
  ],
  (activeHourlyData, visibleDays) => {
    const days = visibleDays?.dataPeriod;

    if (!days?.length) return undefined;

    return days.find((day) => day.dateKey === activeHourlyData) ?? days[0];
  },
);

/**
 * Memoized selector that retrieves the full data object for the currently active day within the active visibleHourlyDays.
 */
export const selectActiveDayData = createSelector(
  [selectVisibleHourlyDays, selectActiveHourlyDay],
  (activePeriod, activeDay) =>
    activePeriod?.dataPeriod.find((d) => d === activeDay),
);
