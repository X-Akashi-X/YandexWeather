import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { ApiAirQuality, ApiArhive, ApiForecast } from "@ts/api";

const FORECAST_DAILY_FIELDS = [
  "relative_humidity_2m_mean",
  "surface_pressure_mean",
  "daylight_duration",
  "moon_phase",
  "relative_humidity_2m_max",
  "relative_humidity_2m_min",
  "surface_pressure_max",
  "surface_pressure_min",
  "wind_speed_10m_min",
  "temperature_2m_max",
  "temperature_2m_min",
  "temperature_2m_mean",
  "weather_code",
  "precipitation_probability_max",
  "wind_speed_10m_max",
  "wind_gusts_10m_max",
  "wind_direction_10m_dominant",
  "uv_index_max",
  "sunrise",
  "sunset",
  "wind_speed_10m_mean",
  "wind_gusts_10m_mean",
  "moonset",
  "moonrise",
].join(",");

const FORECAST_HOURLY_FIELDS = [
  "temperature_2m",
  "weather_code",
  "precipitation_probability",
  "apparent_temperature",
  "wind_speed_10m",
  "wind_direction_10m",
  "wind_gusts_10m",
  "relative_humidity_2m",
  "surface_pressure",
  "uv_index",
  "precipitation",
  "visibility",
  "soil_temperature_0cm",
].join(",");

const FORECAST_CURRENT_FIELDS = [
  "surface_pressure",
  "temperature_2m",
  "relative_humidity_2m",
  "apparent_temperature",
  "wind_speed_10m",
  "wind_direction_10m",
  "wind_gusts_10m",
  "precipitation",
  "weather_code",
].join(",");

const AIR_QUALITY_CURRENT_FIELDS = [
  "uv_index",
  "birch_pollen",
  "alder_pollen",
  "grass_pollen",
  "mugwort_pollen",
  "olive_pollen",
  "ragweed_pollen",
].join(",");

const AIR_QUALITY_HOURLY_FIELDS = [
  "uv_index",
  "birch_pollen",
  "alder_pollen",
  "grass_pollen",
  "mugwort_pollen",
  "olive_pollen",
  "ragweed_pollen",
].join(",");

const ARCHIVE_DAILY_FIELDS = [
  "temperature_2m_mean",
  "weather_code",
  "moon_phase",
  "moonset",
  "moonrise",
].join(",");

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
