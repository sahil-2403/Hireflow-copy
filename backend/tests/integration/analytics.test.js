import request from "supertest";

import app from "../../src/app.js";

import Application from "../../src/modules/application/application.model.js";

import {
  ROLES,
  APPLICATION_STATUS,
  JOB_STATUS,
} from "../../src/config/constants.js";

import { createVerifiedUser, loginUser } from "../helpers/auth.helpers.js";

import {
  createCompanyForOwner,
  createRecruiterProfile,
  createCandidateProfile,
  createOpenJob,
} from "../helpers/business.helpers.js";

const createOwnerData = (suffix) => ({
  username: `an_owner_${suffix}`,
  email: `an.owner.${suffix}@example.com`,
  password: "Password123",
  role: ROLES.OWNER,
});

const createRecruiterData = (suffix) => ({
  username: `an_rec_${suffix}`,
  email: `an.rec.${suffix}@example.com`,
  password: "Password123",
  role: ROLES.RECRUITER,
});

const createCandidateData = (suffix) => ({
  username: `an_cand_${suffix}`,
  email: `an.cand.${suffix}@example.com`,
  password: "Password123",
  role: ROLES.CANDIDATE,
});

const createMatchSnapshot = (score = 75) => ({
  matchScore: score,
  matchLabel: score >= 80 ? "Strong match" : "Good match",
  confidenceScore: 90,
  confidenceLevel: "high",
  breakdown: {
    skills: score,
  },
  matchedSkills: ["JavaScript", "React"],
  missingSkills: ["AWS"],
  extraCandidateSkills: ["MongoDB"],
  reasons: ["Candidate has relevant MERN skills."],
  warnings: [],
  calculatedAt: new Date(),
});

const setupCompany = async (suffix = "base") => {
  const ownerData = createOwnerData(suffix);
  const recruiterData = createRecruiterData(suffix);

  const owner = await createVerifiedUser(ownerData);
  const company = await createCompanyForOwner(owner._id);

  const recruiterUser = await createVerifiedUser(recruiterData);

  const recruiterProfile = await createRecruiterProfile({
    userId: recruiterUser._id,
    companyId: company._id,
    createdBy: owner._id,
  });

  const ownerSession = await loginUser({
    email: ownerData.email,
    password: ownerData.password,
  });

  const recruiterSession = await loginUser({
    email: recruiterData.email,
    password: recruiterData.password,
  });

  return {
    owner,
    company,
    recruiterUser,
    recruiterProfile,
    ownerSession,
    recruiterSession,
  };
};

const setupCandidate = async (suffix = "base", profileOverrides = {}) => {
  const candidateData = createCandidateData(suffix);

  const candidateUser = await createVerifiedUser(candidateData);

  const candidateProfile = await createCandidateProfile({
    userId: candidateUser._id,
    resumeUrl:
      profileOverrides.resumeUrl === undefined
        ? "https://example.com/test-resume.pdf"
        : profileOverrides.resumeUrl,
  });

  Object.assign(candidateProfile, profileOverrides);
  await candidateProfile.save();

  const candidateSession = await loginUser({
    email: candidateData.email,
    password: candidateData.password,
  });

  return {
    candidateData,
    candidateUser,
    candidateProfile,
    candidateSession,
  };
};

const createApplication = async ({
  job,
  company,
  candidateUser,
  candidateProfile,
  status = APPLICATION_STATUS.APPLIED,
  reviewedBy = null,
  matchScore = 75,
  appliedAt = new Date(),
}) => {
  const statusHistory = [
    {
      status: APPLICATION_STATUS.APPLIED,
      changedBy: candidateUser._id,
    },
  ];

  if (status !== APPLICATION_STATUS.APPLIED) {
    statusHistory.push({
      status,
      changedBy: reviewedBy,
    });
  }

  return Application.create({
    jobId: job._id,
    candidateId: candidateProfile._id,
    candidateUserId: candidateUser._id,
    companyId: company._id,
    resumeUrl: candidateProfile.resumeUrl,
    status,
    statusHistory,
    reviewedBy,
    matchSnapshot: createMatchSnapshot(matchScore),
    appliedAt,
  });
};

describe("Analytics API", () => {
  test("company overview returns correct job, application, recruiter, and recent application totals", async () => {
    const { owner, company, ownerSession, recruiterProfile } =
      await setupCompany("overview");

    const firstCandidate = await setupCandidate("ovone");
    const secondCandidate = await setupCandidate("ovtwo");

    const openJob = await createOpenJob({
      companyId: company._id,
      createdBy: owner._id,
      title: "Analytics Open Job",
    });

    const closedJob = await createOpenJob({
      companyId: company._id,
      createdBy: owner._id,
      title: "Analytics Closed Job",
    });

    closedJob.status = JOB_STATUS.CLOSED;
    closedJob.closedAt = new Date();
    await closedJob.save();

    await createApplication({
      job: openJob,
      company,
      candidateUser: firstCandidate.candidateUser,
      candidateProfile: firstCandidate.candidateProfile,
      status: APPLICATION_STATUS.HIRED,
      reviewedBy: owner._id,
      matchScore: 88,
    });

    await createApplication({
      job: closedJob,
      company,
      candidateUser: secondCandidate.candidateUser,
      candidateProfile: secondCandidate.candidateProfile,
      status: APPLICATION_STATUS.REJECTED,
      reviewedBy: owner._id,
      matchScore: 45,
    });

    const response = await ownerSession.agent
      .get("/api/v1/analytics/company/overview")
      .expect(200);

    expect(response.body.success).toBe(true);
    expect(response.body.message).toBe(
      "Company analytics fetched successfully",
    );

    expect(response.body.data.company).toEqual(
      expect.objectContaining({
        id: company._id.toString(),
        name: "HireFlow Test Company",
      }),
    );

    expect(response.body.data.jobs).toEqual({
      totalJobs: 2,
      openJobs: 1,
      closedJobs: 1,
    });

    expect(response.body.data.applications).toEqual({
      totalApplications: 2,
      uniqueCandidates: 2,
      hiredCandidates: 1,
      rejectedApplications: 1,
    });

    expect(response.body.data.recruiters.activeRecruiters).toBe(1);
    expect(response.body.data.recentApplications).toHaveLength(2);

    expect(recruiterProfile.isActive).toBe(true);
  });

  test("company overview returns safe zero counts when company has no jobs or applications", async () => {
    const { company, ownerSession } = await setupCompany("empty");

    const response = await ownerSession.agent
      .get("/api/v1/analytics/company/overview")
      .expect(200);

    expect(response.body.success).toBe(true);

    expect(response.body.data.company).toEqual(
      expect.objectContaining({
        id: company._id.toString(),
      }),
    );

    expect(response.body.data.jobs).toEqual({
      totalJobs: 0,
      openJobs: 0,
      closedJobs: 0,
    });

    expect(response.body.data.applications).toEqual({
      totalApplications: 0,
      uniqueCandidates: 0,
      hiredCandidates: 0,
      rejectedApplications: 0,
    });

    expect(response.body.data.recentApplications).toHaveLength(0);
  });

  test("recruiter can access company overview for assigned company", async () => {
    const { company, owner, recruiterSession } = await setupCompany("recview");

    await createOpenJob({
      companyId: company._id,
      createdBy: owner._id,
      title: "Recruiter Analytics Job",
    });

    const response = await recruiterSession.agent
      .get("/api/v1/analytics/company/overview")
      .expect(200);

    expect(response.body.success).toBe(true);
    expect(response.body.data.jobs.totalJobs).toBe(1);
  });

  test("candidate cannot access company analytics", async () => {
    const { candidateSession } = await setupCandidate("denied");

    const response = await candidateSession.agent
      .get("/api/v1/analytics/company/overview")
      .expect(403);

    expect(response.body.message).toBe(
      "You are not allowed to perform this action",
    );
  });

  test("unauthenticated user cannot access company analytics", async () => {
    const response = await request(app)
      .get("/api/v1/analytics/company/overview")
      .expect(401);

    expect(response.body.message).toBe("Authentication token missing");
  });


});
