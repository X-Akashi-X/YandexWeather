import { configureStore } from "@reduxjs/toolkit";
import { weatherApi } from "./apis/weatherApi";
import { rainViewerApi } from "./apis/rainViewerApi";
import geoReducer from "./slices/geoSlice";
import moonCalendarReducer from "./slices/moonCalendarSlice";
import detailsReducer from "./slices/detailsSlice";

export const store = configureStore({
  reducer: {
    geo: geoReducer,
    moonCalendar: moonCalendarReducer,
    details: detailsReducer,
    [weatherApi.reducerPath]: weatherApi.reducer,
    [rainViewerApi.reducerPath]: rainViewerApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      weatherApi.middleware,
      rainViewerApi.middleware,
    ),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
