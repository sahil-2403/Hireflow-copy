import express from "express";

import { ROLES } from "../../config/constants.js";
import authenticate from "../../shared/middleware/authenticate.js";
import authorize from "../../shared/middleware/authorize.js";
import validate from "../../shared/middleware/validate.js";

import { jobPostSuggestionSchema } from "./ai.validation.js";

import {
  analyzeCandidateResume,
  generateJobPostSuggestions,
  getCandidateResumeAnalysis,
} from "./ai.controller.js";

const router = express.Router();

router.use(authenticate);

/**
 * @openapi
 * /api/v1/ai/candidates/resume/analyze:
 *   post:
 *     tags: [AI]
 *     summary: Generate candidate resume insights
 *     security:
 *       - cookieAuth: []
 *         csrfToken: []
 *     responses:
 *       "200":
 *         description: Existing resume insights returned
 *       "201":
 *         description: New resume insights generated
 *       "401":
 *         $ref: "#/components/responses/Unauthorized"
 *       "502":
 *         description: Resume or AI provider request failed
 *       "503":
 *         $ref: "#/components/responses/ServiceUnavailable"
 *       "504":
 *         description: AI provider request timed out
 */
router.post(
  "/candidates/resume/analyze",
  authorize(ROLES.CANDIDATE),
  analyzeCandidateResume,
);

/**
 * @openapi
 * /api/v1/ai/candidates/resume/analysis:
 *   get:
 *     tags: [AI]
 *     summary: Get the candidate's latest resume insights
 *     security:
 *       - cookieAuth: []
 *     responses:
 *       "200":
 *         description: Current resume analysis and usage state
 *       "401":
 *         $ref: "#/components/responses/Unauthorized"
 */
router.get(
  "/candidates/resume/analysis",
  authorize(ROLES.CANDIDATE),
  getCandidateResumeAnalysis,
);

/**
 * @openapi
 * /api/v1/ai/jobs/post-suggestions:
 *   post:
 *     tags: [AI]
 *     summary: Generate job-post assistant suggestions
 *     security:
 *       - cookieAuth: []
 *         csrfToken: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             description: Partial job draft to improve
 *     responses:
 *       "200":
 *         description: Job-post suggestions generated
 *       "400":
 *         $ref: "#/components/responses/BadRequest"
 *       "401":
 *         $ref: "#/components/responses/Unauthorized"
 *       "502":
 *         description: AI provider request failed
 *       "503":
 *         $ref: "#/components/responses/ServiceUnavailable"
 *       "504":
 *         description: AI provider request timed out
 */
router.post(
  "/jobs/post-suggestions",
  authorize(ROLES.OWNER, ROLES.RECRUITER),
  validate(jobPostSuggestionSchema),
  generateJobPostSuggestions,
);

export default router;
