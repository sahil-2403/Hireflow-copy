import { createAsyncThunk } from "@reduxjs/toolkit";

import {
  generateCandidateResumeInsights,
  generateJobPostAssistantSuggestions,
  getCandidateResumeInsights,
} from "../../api/ai.api";

const getErrorPayload = (error) => ({
  message: error.response?.data?.message || error.message || "The AI request could not be completed.",
  statusCode: error.response?.data?.statusCode || error.response?.status || null,
});

const createAiThunk = (typePrefix, request) =>
  createAsyncThunk(typePrefix, async (args, { rejectWithValue }) => {
    try {
      return await request(args);
    } catch (error) {
      return rejectWithValue(getErrorPayload(error));
    }
  });

export const fetchCandidateResumeInsights = createAiThunk(
  "ai/fetchCandidateResumeInsights",
  () => getCandidateResumeInsights(),
);

export const generateCandidateInsights = createAiThunk(
  "ai/generateCandidateInsights",
  () => generateCandidateResumeInsights(),
);

export const generateJobPostSuggestions = createAiThunk(
  "ai/generateJobPostSuggestions",
  (jobDraft) => generateJobPostAssistantSuggestions(jobDraft),
);

