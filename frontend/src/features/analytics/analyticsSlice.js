import { createSlice } from "@reduxjs/toolkit";

import { fetchCompanyOverview } from "./analyticsThunks";

const initialState = {
  overview: {
    data: null,
    status: "loading",
    error: null,
    currentRequestId: null,
  },
};

const analyticsSlice = createSlice({
  name: "analytics",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCompanyOverview.pending, (state, action) => {
        state.overview.status = "loading";
        state.overview.error = null;
        state.overview.currentRequestId = action.meta.requestId;
      })
      .addCase(fetchCompanyOverview.fulfilled, (state, action) => {
        if (state.overview.currentRequestId !== action.meta.requestId) return;

        state.overview.data = action.payload;
        state.overview.status = "success";
        state.overview.error = null;
        state.overview.currentRequestId = null;
      })
      .addCase(fetchCompanyOverview.rejected, (state, action) => {
        if (state.overview.currentRequestId !== action.meta.requestId) return;

        state.overview.status = "error";
        state.overview.error =
          action.payload || { message: "Unable to load company overview." };
        state.overview.currentRequestId = null;
      });
  },
});

export const selectCompanyOverview = (state) => state.analytics.overview;

export default analyticsSlice.reducer;
