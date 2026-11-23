import { useMemo } from "react";
import {
  currentData,
  todayData,
  tomorrowData,
  weekData,
  weekendData,
  tenDaysData,
  timeLineData,
  advancedDaysData,
  yesterdayData,
  monthlyData,
  twoWeekHourlyData,
  twoWeeksData,
  monthlyDailyData,
} from "./mappers/weatherMappers";
import type { AdvancedWeather, MonthlyDailyData } from "@ts/weather";
import {
  DEFAULT_CURRENT_DAY,
  DEFAULT_ONE_DAY,
  DEFAULT_TODAY,
  DEFAULT_TWO_WEEK_HOURLY,
  DEFAULT_TOMORROW,
  DEFAULT_WEEK,
  DEFAULT_WEEKEND,
  DEFAULT_YESTERDAY,
} from "@constants/weather";
import {
  useGetAirQualityQuery,
  useGetArchiveQuery,
  useGetForecastQuery,
} from "@store/apis/weatherApi";
import { useSelector } from "react-redux";
import type { RootState } from "@store/store";

const useServices = () => {
  const { lat, lon } = useSelector((state: RootState) => state.geo);

  const { data: dataForecast } = useGetForecastQuery({ lat, lon });
  const { data: dataAirQuality } = useGetAirQualityQuery({ lat, lon });
  const { data: dataArhive } = useGetArchiveQuery({ lat, lon });

  const advancedWeather = useMemo<AdvancedWeather>(() => {
    if (!dataForecast)
      return { twoWeeks: [], tenDays: [], oneDay: DEFAULT_ONE_DAY };
    return advancedDaysData(dataForecast);
  }, [dataForecast]);

  const monthlyDaily = useMemo<MonthlyDailyData[]>(
    () => monthlyDailyData(lat, lon),
    [lat, lon],
  );

  return useMemo(() => {
    const isForecastAndAir = dataForecast && dataAirQuality;

    return {
      getCurrentData: isForecastAndAir
        ? currentData(dataForecast, dataAirQuality)
        : DEFAULT_CURRENT_DAY,
      getTodayData: dataForecast ? todayData(dataForecast) : DEFAULT_TODAY,
      getTomorrowData: dataForecast
        ? tomorrowData(dataForecast)
        : DEFAULT_TOMORROW,
      getYesterdayData: dataForecast
        ? yesterdayData(dataForecast)
        : DEFAULT_YESTERDAY,
      getWeekData: isForecastAndAir
        ? weekData(dataForecast, dataAirQuality)
        : DEFAULT_WEEK,
      getWeekendData: dataForecast
        ? weekendData(dataForecast)
        : DEFAULT_WEEKEND,
      getTenDaysData: dataForecast ? tenDaysData(dataForecast) : [],
      getMontlyData: dataArhive ? monthlyData(dataArhive) : [],
      getTimeLineData: dataForecast ? timeLineData(dataForecast) : [],
      getAdvancedTwoWeeksData: advancedWeather.twoWeeks,
      getAdvancedTenDaysData: advancedWeather.tenDays,
      getAdvancedOneDayData: advancedWeather.oneDay,
      getTwoWeekHourlyData: dataForecast
        ? twoWeekHourlyData(dataForecast)
        : DEFAULT_TWO_WEEK_HOURLY,
      getTwoWeeksData: dataForecast ? twoWeeksData(dataForecast) : [],
      getMonthlyDailyData: monthlyDaily,
    };
  }, [dataForecast, dataAirQuality, dataArhive, advancedWeather, monthlyDaily]);
};

export default useServices;
