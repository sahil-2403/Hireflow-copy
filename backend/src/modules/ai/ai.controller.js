import ApiResponse from "../../shared/responses/ApiResponse.js";
import asyncHandler from "../../shared/utils/asyncHandler.js";

import {
  analyzeMyCandidateResume,
  getMyCandidateResumeAnalysis,
} from "./ai.service.js";

import { generateJobPostAssistantSuggestions } from "./aiJobPost.service.js";

const getAuthUserId = (req) => req.user?._id || req.user?.id;

const analyzeCandidateResume = asyncHandler(async (req, res) => {
  const result = await analyzeMyCandidateResume(getAuthUserId(req));
  const statusCode = result.reused ? 200 : 201;
  const message = result.reused
    ? "AI Resume Insights already available for this resume"
    : "AI Resume Insights generated successfully";

  return res.status(statusCode).json(new ApiResponse(statusCode, message, result));
});

const getCandidateResumeAnalysis = asyncHandler(async (req, res) => {
  const result = await getMyCandidateResumeAnalysis(getAuthUserId(req));

  return res.status(200).json(
    new ApiResponse(200, "AI Resume Insights fetched successfully", result),
  );
});

const generateJobPostSuggestions = asyncHandler(async (req, res) => {
  const result = await generateJobPostAssistantSuggestions({
    userId: getAuthUserId(req),
    role: req.user.role,
    jobDraft: req.body,
  });

  return res.status(200).json(
    new ApiResponse(
      200,
      "AI Job Post Assistant suggestions generated successfully",
      result,
    ),
  );
});

export {
  analyzeCandidateResume,
  getCandidateResumeAnalysis,
  generateJobPostSuggestions,
};
