export const FORECAST_DAILY_FIELDS = [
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

export const FORECAST_HOURLY_FIELDS = [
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

export const FORECAST_CURRENT_FIELDS = [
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

export const AIR_QUALITY_CURRENT_FIELDS = [
  "uv_index",
  "birch_pollen",
  "alder_pollen",
  "grass_pollen",
  "mugwort_pollen",
  "olive_pollen",
  "ragweed_pollen",
].join(",");

export const AIR_QUALITY_HOURLY_FIELDS = [
  "uv_index",
  "birch_pollen",
  "alder_pollen",
  "grass_pollen",
  "mugwort_pollen",
  "olive_pollen",
  "ragweed_pollen",
].join(",");

export const ARCHIVE_DAILY_FIELDS = [
  "temperature_2m_mean",
  "weather_code",
  "moon_phase",
  "moonset",
  "moonrise",
].join(",");
