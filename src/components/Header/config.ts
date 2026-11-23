import { Help, Notifications, Pollen, Support, TG, Units } from ".";

export const navigationItems = [
  {
    imgTitle: Pollen,
    title: "Мои аллергены",
    id: "Мои аллергены",
  },
  {
    imgTitle: Notifications,
    title: "Уведомления о погоде",
    id: "Уведомления о погоде",
  },
  {
    imgTitle: Units,
    title: "Единицы измерений",
    id: "Единицы измерений",
  },
  { imgTextTitle: "Ru", title: "Выбор языка", id: "Выбор языка" },
  {
    imgTitle: Help,
    title: "Справка",
    link: "https://yandex.ru/support/weather/ru/",
    id: "Справка",
  },
  {
    imgTitle: Support,
    title: "Обратная связь",
    link: "https://yandex.ru/support/weather/troubleshooting.xml",
    id: "Обратная связь",
  },
  {
    imgTitle: TG,
    title: "Тепло в нашем ТГ-канале",
    link: "https://t.me/yandex_weather",
    id: "Тепло в нашем ТГ-канале",
  },
];

export const navLinks = [
  { link: "/", title: "Главная", id: "mainPage" },
  { link: "/onMonth", title: "На месяц", id: "На месяц" },
  { link: "/onMap", title: "На карте", id: "На карте" },
];

export const getForecastLinks = (cityUrl: string) => [
  {
    link: `${cityUrl}/details/10-day-weather`,
    title: "На 10 дней",
    id: "tenDays",
  },
  { link: `${cityUrl}/details/today`, title: "На сегодня", id: "today" },
  { link: `${cityUrl}/details/tomorrow`, title: "На завтра", id: "tomorrow" },
  {
    link: `${cityUrl}/details/3-day-weather`,
    title: "Прогноз на 3 дня",
    id: "threeDays",
  },
  {
    link: `${cityUrl}/details/5-day-weather`,
    title: "Прогноз на 5 дней",
    id: "fiveDays",
  },
  {
    link: `${cityUrl}/details/7-day-weather`,
    title: "Прогноз на 7 дней",
    id: "oneWeek",
  },
  {
    link: `${cityUrl}/details/14-day-weather`,
    title: "Прогноз на 14 дня",
    id: "twoWeeks",
  },
  {
    link: `${cityUrl}/details/weekend`,
    title: "Прогноз на выходные",
    id: "weekend",
  },
  { link: `${cityUrl}/allergies`, title: "Активность пыльцы", id: "allergies" },
  {
    link: `${cityUrl}/magnetic-field`,
    title: "Магнитные бури",
    id: "magneticField",
  },
  { link: `${cityUrl}/moon`, title: "Фазы луны", id: "moon" },
  { link: `${cityUrl}/uv-index`, title: "УФ-индекс", id: "UV" },
  {
    link: `${cityUrl}/pressure`,
    title: "Атмосферное давление",
    id: "pressure",
  },
  { link: "/", title: "Статьи о погоде", id: "news" },
];
