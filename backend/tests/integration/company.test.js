import { vi } from "vitest";

vi.mock("../../src/shared/services/media.service.js", () => ({
  uploadLogoFile: vi.fn().mockResolvedValue({
    url: "https://example.com/company-logo.png",
    publicId: "hireflow/company-logos/test-logo",
    resourceType: "image",
  }),
  uploadResumeFile: vi.fn(),
  uploadProfilePhotoFile: vi.fn(),
  deleteAsset: vi.fn().mockResolvedValue(undefined),
}));

import request from "supertest";

import app from "../../src/app.js";

import Company from "../../src/modules/company/company.model.js";
import CompanyOwner from "../../src/modules/companyOwner/companyOwner.model.js";
import Recruiter from "../../src/modules/recruiter/recruiter.model.js";

import { ROLES, COMPANY_SIZE } from "../../src/config/constants.js";

import {
  createVerifiedUser,
  loginUser,
  postWithCsrf,
  patchWithCsrf,
  deleteWithCsrf,
  getCsrfToken,
  csrfHeader,
} from "../helpers/auth.helpers.js";

import {
  createCompanyForOwner,
  createRecruiterProfile,
} from "../helpers/business.helpers.js";

import {
  uploadLogoFile,
  deleteAsset,
} from "../../src/shared/services/media.service.js";

const createOwnerData = (suffix) => ({
  username: `co_owner_${suffix}`,
  email: `co.owner.${suffix}@example.com`,
  password: "Password123",
  role: ROLES.OWNER,
});

const createCandidateData = (suffix) => ({
  username: `co_cand_${suffix}`,
  email: `co.cand.${suffix}@example.com`,
  password: "Password123",
  role: ROLES.CANDIDATE,
});

const buildCompanyPayload = (overrides = {}) => ({
  name: "HireFlow Technologies",
  industry: "Software Development",
  companySize: COMPANY_SIZE.ELEVEN_TO_FIFTY,
  websiteUrl: "https://hireflow.example.com",
  description: "A company profile created during integration tests.",
  headquarters: "Pune, Maharashtra",
  ...overrides,
});

const setupOwner = async (suffix = "base") => {
  const ownerData = createOwnerData(suffix);

  const owner = await createVerifiedUser(ownerData);

  const ownerSession = await loginUser({
    email: ownerData.email,
    password: ownerData.password,
  });

  return {
    ownerData,
    owner,
    ownerSession,
  };
};

const setupOwnerWithCompany = async (suffix = "base") => {
  const setup = await setupOwner(suffix);

  const company = await createCompanyForOwner(setup.owner._id);

  return {
    ...setup,
    company,
  };
};

const setupRecruiterWithCompany = async (suffix = "base") => {
  const ownerSetup = await setupOwnerWithCompany(`ro_${suffix}`);

  const recruiterData = {
    username: `co_rec_user_${suffix}`,
    email: `co.rec.user.${suffix}@example.com`,
    password: "Password123",
    role: ROLES.RECRUITER,
  };

  const recruiterUser = await createVerifiedUser(recruiterData);

  const recruiterProfile = await createRecruiterProfile({
    userId: recruiterUser._id,
    companyId: ownerSetup.company._id,
    createdBy: ownerSetup.owner._id,
  });

  const recruiterSession = await loginUser({
    email: recruiterData.email,
    password: recruiterData.password,
  });

  return {
    ...ownerSetup,
    recruiterData,
    recruiterUser,
    recruiterProfile,
    recruiterSession,
  };
};

describe("Company profile API", () => {
  beforeEach(() => {
    vi.clearAllMocks();

    uploadLogoFile.mockResolvedValue({
      url: "https://example.com/company-logo.png",
      publicId: "hireflow/company-logos/test-logo",
      resourceType: "image",
    });

    deleteAsset.mockResolvedValue(undefined);
  });

  test("company admin can create a company profile", async () => {
    const { owner, ownerSession } = await setupOwner("create");

    const response = await postWithCsrf(
      ownerSession.agent,
      "/api/v1/company",
      buildCompanyPayload(),
      201,
    );

    expect(response.body.success).toBe(true);
    expect(response.body.message).toBe("Company profile created successfully");

    expect(response.body.data).toEqual(
      expect.objectContaining({
        ownerId: owner._id.toString(),
        name: "HireFlow Technologies",
        industry: "Software Development",
        companySize: COMPANY_SIZE.ELEVEN_TO_FIFTY,
        websiteUrl: "https://hireflow.example.com",
        headquarters: "Pune, Maharashtra",
      }),
    );

    const company = await Company.findOne({
      ownerId: owner._id,
    });

    expect(company).not.toBeNull();
    expect(company.name).toBe("HireFlow Technologies");
  });

  test("company admin cannot create duplicate company profile", async () => {
    const { owner, ownerSession } = await setupOwnerWithCompany("dupe");

    const response = await postWithCsrf(
      ownerSession.agent,
      "/api/v1/company",
      buildCompanyPayload({
        name: "Duplicate Company",
      }),
      409,
    );

    expect(response.body.message).toBe(
      "A company profile already exists for this account",
    );

    expect(
      await Company.countDocuments({
        ownerId: owner._id,
      }),
    ).toBe(1);
  });

  test("company profile create rejects invalid payload", async () => {
    const { ownerSession } = await setupOwner("invalid");

    const response = await postWithCsrf(
      ownerSession.agent,
      "/api/v1/company",
      {
        name: "A",
        industry: "",
        companySize: "invalid-size",
        websiteUrl: "not-a-url",
        headquarters: "",
      },
      400,
    );

    expect(response.body.success).toBe(false);
    expect(response.body.message).toBe("Validation failed");

    expect(await Company.countDocuments()).toBe(0);
  });

  test("company admin can fetch own company profile", async () => {
    const { company, ownerSession } = await setupOwnerWithCompany("fetch");

    const response = await ownerSession.agent
      .get("/api/v1/company")
      .expect(200);

    expect(response.body.success).toBe(true);
    expect(response.body.message).toBe("Company profile fetched successfully");

    expect(response.body.data).toEqual(
      expect.objectContaining({
        _id: company._id.toString(),
        name: "HireFlow Test Company",
        industry: "Software Development",
        headquarters: "Pune, Maharashtra",
      }),
    );
  });

  test("recruiter can fetch assigned company profile", async () => {
    const { company, recruiterSession } =
      await setupRecruiterWithCompany("fetch");

    const response = await recruiterSession.agent
      .get("/api/v1/company")
      .expect(200);

    expect(response.body.success).toBe(true);

    expect(response.body.data).toEqual(
      expect.objectContaining({
        _id: company._id.toString(),
        name: "HireFlow Test Company",
      }),
    );
  });

  test("company fetch returns 404 when company profile does not exist", async () => {
    const { ownerSession } = await setupOwner("missing");

    const response = await ownerSession.agent
      .get("/api/v1/company")
      .expect(404);

    expect(response.body.message).toBe("Company profile not found");
  });

  test("company admin can update company profile", async () => {
    const { company, ownerSession } = await setupOwnerWithCompany("update");

    const response = await patchWithCsrf(
      ownerSession.agent,
      "/api/v1/company",
      {
        name: "Updated HireFlow",
        websiteUrl: "",
        description: "",
        headquarters: "Mumbai, Maharashtra",
      },
      200,
    );

    expect(response.body.success).toBe(true);
    expect(response.body.message).toBe("Company profile updated successfully");

    expect(response.body.data).toEqual(
      expect.objectContaining({
        _id: company._id.toString(),
        name: "Updated HireFlow",
        websiteUrl: null,
        description: null,
        headquarters: "Mumbai, Maharashtra",
      }),
    );

    const savedCompany = await Company.findById(company._id);

    expect(savedCompany.name).toBe("Updated HireFlow");
    expect(savedCompany.websiteUrl).toBeNull();
    expect(savedCompany.description).toBeNull();
  });

  test("company update rejects empty body", async () => {
    const { ownerSession } = await setupOwnerWithCompany("emptyupd");

    const response = await patchWithCsrf(
      ownerSession.agent,
      "/api/v1/company",
      {},
      400,
    );

    expect(response.body.message).toBe("Validation failed");
  });

  test("candidate cannot access company profile routes", async () => {
    const candidateData = createCandidateData("blocked");

    await createVerifiedUser(candidateData);

    const candidateSession = await loginUser({
      email: candidateData.email,
      password: candidateData.password,
    });

    const response = await candidateSession.agent
      .get("/api/v1/company")
      .expect(403);

    expect(response.body.message).toBe(
      "You are not allowed to perform this action",
    );
  });

  test("guest cannot access company profile routes", async () => {
    const response = await request(app).get("/api/v1/company").expect(401);

    expect(response.body.message).toBe("Authentication token missing");
  });

  test("recruiter can fetch and update own company member profile", async () => {
    const { recruiterUser, recruiterProfile, recruiterSession } =
      await setupRecruiterWithCompany("memberrec");

    const getResponse = await recruiterSession.agent
      .get("/api/v1/company/members/me")
      .expect(200);

    expect(getResponse.body.data).toEqual(
      expect.objectContaining({
        account: expect.objectContaining({
          id: recruiterUser._id.toString(),
          role: ROLES.RECRUITER,
        }),
        member: expect.objectContaining({
          id: recruiterProfile._id.toString(),
          memberRole: ROLES.RECRUITER,
          firstName: "Test",
          lastName: "Recruiter",
          isActive: true,
        }),
      }),
    );

    const updateResponse = await patchWithCsrf(
      recruiterSession.agent,
      "/api/v1/company/members/me",
      {
        firstName: "Updated",
        lastName: "Recruiter",
        phone: "9999999999",
        jobTitle: "Senior Technical Recruiter",
      },
      200,
    );

    expect(updateResponse.body.message).toBe(
      "Recruiter profile updated successfully",
    );

    expect(updateResponse.body.data.member).toEqual(
      expect.objectContaining({
        firstName: "Updated",
        phone: "9999999999",
        jobTitle: "Senior Technical Recruiter",
      }),
    );
  });

  test("inactive recruiter cannot fetch company member profile", async () => {
    const { recruiterUser, recruiterSession } =
      await setupRecruiterWithCompany("inactive");

    await Recruiter.findOneAndUpdate(
      {
        userId: recruiterUser._id,
      },
      {
        isActive: false,
      },
    );

    const response = await recruiterSession.agent
      .get("/api/v1/company/members/me")
      .expect(403);

    expect(response.body.message).toBe("Active recruiter profile not found");
  });
});
