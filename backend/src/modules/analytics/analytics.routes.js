import express from "express";

import authenticate from "../../shared/middleware/authenticate.js";
import authorize from "../../shared/middleware/authorize.js";

import { ROLES } from "../../config/constants.js";

import { getCompanyOverview } from "./analytics.controller.js";

const router = express.Router();

/**
 * @openapi
 * /api/v1/analytics/company/overview:
 *   get:
 *     tags: [Analytics]
 *     summary: Get the company dashboard overview
 *     security:
 *       - cookieAuth: []
 *     responses:
 *       "200":
 *         description: Company overview and recent applications returned
 *       "401":
 *         $ref: "#/components/responses/Unauthorized"
 *       "403":
 *         $ref: "#/components/responses/Forbidden"
 */
router.get(
  "/company/overview",
  authenticate,
  authorize(ROLES.OWNER, ROLES.RECRUITER),
  getCompanyOverview,
);

export default router;
