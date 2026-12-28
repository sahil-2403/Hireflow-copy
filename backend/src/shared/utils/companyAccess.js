import Company from "../../modules/company/company.model.js";

import ApiError from "../errors/ApiError.js";

import { ROLES } from "../../config/constants.js";

const getOwnerCompany = async (ownerId) => {
  const company = await Company.findOne({ ownerId });

  if (!company) {
    throw new ApiError(404, "Company profile not found");
  }

  return company;
};

const getStaffCompany = async (
  userId,
  role,
  forbiddenMessage = "You are not allowed to access company resources",
) => {
  if (role !== ROLES.OWNER) {
    throw new ApiError(403, forbiddenMessage);
  }

  return getOwnerCompany(userId);
};

export { getOwnerCompany, getStaffCompany };
