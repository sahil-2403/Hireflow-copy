import { createAsyncThunk } from "@reduxjs/toolkit";

import { getCompanyOverview } from "../../api/analytics.api";

const getErrorPayload = (error) => ({
  message:
    error.response?.data?.message ||
    error.message ||
    "Unable to load company overview.",
  statusCode: error.response?.data?.statusCode || error.response?.status || null,
});

export const fetchCompanyOverview = createAsyncThunk(
  "analytics/fetchCompanyOverview",
  async (_, { rejectWithValue }) => {
    try {
      return await getCompanyOverview();
    } catch (error) {
      return rejectWithValue(getErrorPayload(error));
    }
  },
);
