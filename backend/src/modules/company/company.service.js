import Company from "./company.model.js";

import ApiError from "../../shared/errors/ApiError.js";

import {
  uploadLogoFile,
  deleteAsset,
} from "../../shared/services/media.service.js";

import {
  getOwnerCompany,
  getStaffCompany,
} from "../../shared/utils/companyAccess.js";

import { getJobPostAssistantUsage } from "../ai/aiJobPost.service.js";

const getMyCompany = async (userId, role) => {
  const company = await getStaffCompany(
    userId,
    role,
    "You are not allowed to access company resources",
  );

  const usage = await getJobPostAssistantUsage(userId);

  const companyData =
    typeof company.toObject === "function" ? company.toObject() : company;

  return {
    ...companyData,

    aiJobPostAssistant: {
      hasCompanyProfile: true,

      canGenerate: usage.remaining > 0,

      blockReason: usage.remaining > 0 ? null : "daily_limit",

      usage,
    },
  };
};

const createCompany = async (ownerId, companyData, file = null) => {
  const existingCompany = await Company.findOne({
    ownerId,
  });

  if (existingCompany) {
    throw new ApiError(
      409,
      "A company profile already exists for this account",
    );
  }

  let uploadedAsset = null;

  if (file) {
    uploadedAsset = await uploadLogoFile(file.buffer);
  }

  try {
    const company = await Company.create({
      ...companyData,
      ownerId,
      logoUrl: uploadedAsset?.url || null,
      logoPublicId: uploadedAsset?.publicId || null,
    });

    return {
      company,
      message: "Company profile created successfully",
    };
  } catch (error) {
    if (uploadedAsset?.publicId) {
      await deleteAsset(uploadedAsset.publicId, "image");
    }

    throw error;
  }
};

const updateCompany = async (ownerId, companyData) => {
  const company = await Company.findOneAndUpdate(
    {
      ownerId,
    },
    {
      $set: companyData,
    },
    {
      new: true,
      runValidators: true,
    },
  );

  if (!company) {
    throw new ApiError(404, "Company profile not found");
  }

  return {
    company,
    message: "Company profile updated successfully",
  };
};

const uploadCompanyLogo = async (ownerId, file) => {
  if (!file) {
    throw new ApiError(400, "Company logo file is required");
  }

  const company = await getOwnerCompany(ownerId);

  const oldPublicId = company.logoPublicId;

  const uploadedAsset = await uploadLogoFile(file.buffer);

  try {
    company.logoUrl = uploadedAsset.url;
    company.logoPublicId = uploadedAsset.publicId;

    await company.save();
  } catch (error) {
    await deleteAsset(uploadedAsset.publicId, "image");

    throw error;
  }

  await deleteAsset(oldPublicId, "image");

  return {
    company,
    message: "Company logo uploaded successfully",
  };
};

const deleteCompanyLogo = async (ownerId) => {
  const company = await getOwnerCompany(ownerId);

  const oldPublicId = company.logoPublicId;

  company.logoUrl = null;
  company.logoPublicId = null;

  await company.save();

  await deleteAsset(oldPublicId, "image");

  return {
    company,
    message: "Company logo removed successfully",
  };
};

export {
  getMyCompany,
  createCompany,
  updateCompany,
  uploadCompanyLogo,
  deleteCompanyLogo,
};
