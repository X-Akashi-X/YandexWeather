import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { DetailsState } from "@ts/slices";

const initialState: DetailsState = {
  activeTab: "runningSport",
  activeHourlyData: null,
};

export const detailsSlice = createSlice({
  name: "details",
  initialState,
  reducers: {
    setActiveTab: (
      state,
      { payload }: PayloadAction<DetailsState["activeTab"]>,
    ) => {
      state.activeTab = payload;
    },
    setActiveHourlyData: (
      state,
      { payload }: PayloadAction<DetailsState["activeHourlyData"]>,
    ) => {
      state.activeHourlyData = payload;
    },
  },
});

export const { setActiveTab, setActiveHourlyData } = detailsSlice.actions;

export default detailsSlice.reducer;
