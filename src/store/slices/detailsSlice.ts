import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { DetailsState } from "@ts/slices";

const initialState: DetailsState = {
  activeTab: "public",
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
  },
});

export const { setActiveTab } = detailsSlice.actions;

export default detailsSlice.reducer;
