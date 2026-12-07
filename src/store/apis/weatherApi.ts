import {
  AIR_QUALITY_CURRENT_FIELDS,
  AIR_QUALITY_HOURLY_FIELDS,
  ARCHIVE_DAILY_FIELDS,
  FORECAST_CURRENT_FIELDS,
  FORECAST_DAILY_FIELDS,
  FORECAST_HOURLY_FIELDS,
} from "@constants/api";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { ApiAirQuality, ApiArhive, ApiForecast } from "@ts/api";

export const weatherApi = createApi({
  reducerPath: "weatherApi",
  baseQuery: fetchBaseQuery({ baseUrl: "" }),
  endpoints: (builder) => ({
    getForecast: builder.query<ApiForecast, { lat: number; lon: number }>({
      query: ({ lat, lon }) => ({
        url: "https://api.open-meteo.com/v1/forecast",
        params: {
          latitude: lat,
          longitude: lon,
          timezone: "auto",
          past_days: 1,
          forecast_days: 15,
          wind_speed_unit: "ms",
          daily: FORECAST_DAILY_FIELDS,
          hourly: FORECAST_HOURLY_FIELDS,
          current: FORECAST_CURRENT_FIELDS,
        },
      }),
    }),
    getAirQuality: builder.query<ApiAirQuality, { lat: number; lon: number }>({
      query: ({ lat, lon }) => ({
        url: "https://air-quality-api.open-meteo.com/v1/air-quality",
        params: {
          latitude: lat,
          longitude: lon,
          timezone: "auto",
          current: AIR_QUALITY_CURRENT_FIELDS,
          hourly: AIR_QUALITY_HOURLY_FIELDS,
          forecast_days: 7,
        },
      }),
    }),
    getArchive: builder.query<ApiArhive, { lat: number; lon: number }>({
      query: ({ lat, lon }) => ({
        url: "https://archive-api.open-meteo.com/v1/archive",
        params: {
          latitude: lat,
          longitude: lon,
          timezone: "auto",
          start_date: "2025-01-01",
          end_date: "2025-12-31",
          daily: ARCHIVE_DAILY_FIELDS,
        },
      }),
    }),
  }),
});

export const {
  useGetForecastQuery,
  useGetAirQualityQuery,
  useGetArchiveQuery,
} = weatherApi;
