{
  /*Forecast*/
}
type ForecastCurrent = {
  time: string;
  temperature_2m: number;
  weather_code: number;
  precipitation: number;
  apparent_temperature: number;
  wind_speed_10m: number;
  wind_direction_10m: number;
  wind_gusts_10m: number;
  surface_pressure: number;
  relative_humidity_2m: number;
};

type ForecastHourly = {
  time: string[];
  temperature_2m: number[];
  weather_code: number[];
  precipitation_probability: number[];
  apparent_temperature: number[];
  wind_speed_10m: number[];
  wind_direction_10m: number[];
  surface_pressure: number[];
  relative_humidity_2m: number[];
  uv_index: number[];
  precipitation: number[];
  visibility: number[];
  wind_gusts_10m: number[];
  soil_temperature_0cm: number[];
};

type ForecastDaily = {
  time: string[];
  daylight_duration: number[];
  moon_phase: number[];
  relative_humidity_2m_max: number[];
  relative_humidity_2m_min: number[];
  surface_pressure_mean: number[];
  surface_pressure_max: number[];
  surface_pressure_min: number[];
  wind_speed_10m_min: number[];
  temperature_2m_mean: number[];
  temperature_2m_max: number[];
  temperature_2m_min: number[];
  weather_code: number[];
  precipitation_probability_max: number[];
  wind_speed_10m_max: number[];
  wind_gusts_10m_max: number[];
  wind_direction_10m_dominant: number[];
  uv_index_max: number[];
  sunset: string[];
  sunrise: string[];
  wind_speed_10m_mean: number[];
  wind_gusts_10m_mean: number[];
  moonset: string[];
  moonrise: string[];
};

export type ApiForecast = {
  current: ForecastCurrent;
  hourly: ForecastHourly;
  daily: ForecastDaily;
};
{
  /*AirQuality*/
}
type AirQualityCurrent = {
  time: string;
  uv_index: number;
  grass_pollen: number;
  birch_pollen: number;
  alder_pollen: number;
  mugwort_pollen: number;
  olive_pollen: number;
  ragweed_pollen: number;
};

type AirQualityHourly = {
  time: string[];
  uv_index: number[];
  grass_pollen: number[];
  birch_pollen: number[];
  alder_pollen: number[];
  mugwort_pollen: number[];
  olive_pollen: number[];
  ragweed_pollen: number[];
};

export type ApiAirQuality = {
  current: AirQualityCurrent;
  hourly: AirQualityHourly;
};
{
  /*Archive*/
}
type ArchiveDaily = {
  time: string[];
  temperature_2m_mean: number[];
  weather_code: number[];
  moon_phase: number[];
  moonset: string[];
  moonrise: string[];
};

export type ApiArhive = {
  daily: ArchiveDaily;
};
{
  /*RainViewer*/
}
type RainViewerPast = {
  time: number;
  path: string;
};

type RainViewerRadar = {
  past: RainViewerPast[];
};

export type ApiRainViewer = {
  host: string;
  radar: RainViewerRadar;
};
