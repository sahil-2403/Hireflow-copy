import CompanyOwner from "../companyOwner/companyOwner.model.js";

import ApiError from "../../shared/errors/ApiError.js";

import { ROLES } from "../../config/constants.js";

import { getOwnerCompany } from "../../shared/utils/companyAccess.js";

const buildCompanyMemberProfileResponse = ({ user, company, member }) => ({
  account: {
    id: user.id,
    username: user.username,
    email: user.email,
    role: user.role,
    profilePhotoUrl: user.profilePhotoUrl ?? null,
  },
  company: {
    id: company._id,
    name: company.name,
    logoUrl: company.logoUrl ?? null,
  },
  member: {
    id: member._id,
    memberRole: ROLES.OWNER,
    firstName: member.firstName,
    lastName: member.lastName,
    phone: member.phone ?? null,
    jobTitle: member.jobTitle,
    isActive: true,
  },
});

const getMyCompanyMemberProfile = async (user) => {
  if (user.role !== ROLES.OWNER) {
    throw new ApiError(403, "Only company admins can access this profile");
  }

  const company = await getOwnerCompany(user.id);
  const companyOwner = await CompanyOwner.findOne({
    userId: user.id,
    companyId: company._id,
  }).lean();

  if (!companyOwner) {
    throw new ApiError(404, "Company owner profile not found");
  }

  return buildCompanyMemberProfileResponse({
    user,
    company,
    member: companyOwner,
  });
};

const updateMyCompanyMemberProfile = async (user, profileData) => {
  if (user.role !== ROLES.OWNER) {
    throw new ApiError(403, "Only company admins can update this profile");
  }

  const company = await getOwnerCompany(user.id);
  const companyOwner = await CompanyOwner.findOneAndUpdate(
    {
      userId: user.id,
      companyId: company._id,
    },
    {
      $set: profileData,
      $setOnInsert: {
        userId: user.id,
        companyId: company._id,
      },
    },
    {
      new: true,
      runValidators: true,
      upsert: true,
      setDefaultsOnInsert: true,
    },
  ).lean();

  return {
    profile: buildCompanyMemberProfileResponse({
      user,
      company,
      member: companyOwner,
    }),
    message: "Company admin profile saved successfully",
  };
};

export { getMyCompanyMemberProfile, updateMyCompanyMemberProfile };
