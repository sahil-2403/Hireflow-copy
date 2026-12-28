import { AI_FEATURE_KEYS } from "./constants.js";

const getBooleanEnv = (key, fallback = false) => {
  const value = process.env[key];

  if (value === undefined) {
    return fallback;
  }

  return ["true", "1", "yes", "on"].includes(value.toLowerCase());
};

const getNumberEnv = (key, fallback) => {
  const value = Number(process.env[key]);

  if (!Number.isFinite(value) || value < 0) {
    return fallback;
  }

  return value;
};

const getStringEnv = (key, fallback = null) => {
  const value = process.env[key];

  if (!value || value.trim() === "") {
    return fallback;
  }

  return value.trim();
};

const getAiFeatureDailyLimits = () => {
  return {
    [AI_FEATURE_KEYS.RESUME_ANALYSIS]: getNumberEnv(
      "AI_RESUME_ANALYSIS_DAILY_LIMIT",
      1,
    ),
    [AI_FEATURE_KEYS.JOB_POST_SUGGESTION]: getNumberEnv(
      "AI_JOB_POST_SUGGESTION_DAILY_LIMIT",
      5,
    ),
  };
};

const getAiFeatureDailyLimit = (featureKey) => {
  return getAiFeatureDailyLimits()[featureKey] ?? 0;
};

const getAiConfig = () => {
  return {
    enabled: getBooleanEnv("AI_ENABLED", false),
    provider: getStringEnv("AI_PROVIDER", "gemini"),
    model: getStringEnv("AI_MODEL"),
    geminiApiKey: getStringEnv("GEMINI_API_KEY"),
    geminiApiBaseUrl: getStringEnv(
      "GEMINI_API_BASE_URL",
      "https://generativelanguage.googleapis.com/v1beta",
    ),
    requestTimeoutMs: getNumberEnv("AI_REQUEST_TIMEOUT_MS", 30000),
    featureDailyLimits: getAiFeatureDailyLimits(),
  };
};

export { getAiConfig, getAiFeatureDailyLimit };
