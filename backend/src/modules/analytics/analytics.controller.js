import asyncHandler from "../../shared/utils/asyncHandler.js";
import ApiResponse from "../../shared/responses/ApiResponse.js";

import * as analyticsService from "./analytics.service.js";

const getCompanyOverview = asyncHandler(async (req, res) => {
  const result = await analyticsService.getCompanyOverview(
    req.user.id,
    req.user.role,
  );

  return res.status(200).json(
    new ApiResponse(200, "Company analytics fetched successfully", result),
  );
});

export { getCompanyOverview };
