import Job from "../job/job.model.js";
import Application from "../application/application.model.js";

import { JOB_STATUS, APPLICATION_STATUS } from "../../config/constants.js";

import { getStaffCompany } from "../../shared/utils/companyAccess.js";

const getCompanyOverview = async (userId, role) => {
  const company = await getStaffCompany(
    userId,
    role,
    "You are not allowed to access company analytics",
  );

  const [jobSummary, applicationSummary, recentApplications] =
    await Promise.all([
      Job.aggregate([
        {
          $match: {
            companyId: company._id,
          },
        },
        {
          $group: {
            _id: null,

            totalJobs: {
              $sum: 1,
            },

            openJobs: {
              $sum: {
                $cond: [
                  {
                    $eq: ["$status", JOB_STATUS.OPEN],
                  },
                  1,
                  0,
                ],
              },
            },

            closedJobs: {
              $sum: {
                $cond: [
                  {
                    $eq: ["$status", JOB_STATUS.CLOSED],
                  },
                  1,
                  0,
                ],
              },
            },
          },
        },
        {
          $project: {
            _id: 0,
            totalJobs: 1,
            openJobs: 1,
            closedJobs: 1,
          },
        },
      ]),

      Application.aggregate([
        {
          $match: {
            companyId: company._id,
          },
        },
        {
          $group: {
            _id: null,

            totalApplications: {
              $sum: 1,
            },

            uniqueCandidates: {
              $addToSet: "$candidateUserId",
            },

            hiredCandidates: {
              $sum: {
                $cond: [
                  {
                    $eq: ["$status", APPLICATION_STATUS.HIRED],
                  },
                  1,
                  0,
                ],
              },
            },

            rejectedApplications: {
              $sum: {
                $cond: [
                  {
                    $eq: ["$status", APPLICATION_STATUS.REJECTED],
                  },
                  1,
                  0,
                ],
              },
            },
          },
        },
        {
          $project: {
            _id: 0,
            totalApplications: 1,
            hiredCandidates: 1,
            rejectedApplications: 1,

            uniqueCandidates: {
              $size: "$uniqueCandidates",
            },
          },
        },
      ]),

      Application.find({
        companyId: company._id,
      })
        .populate({
          path: "jobId",
          select: "title",
        })
        .populate({
          path: "candidateId",
          select: "firstName lastName headline",
        })
        .sort({
          appliedAt: -1,
        })
        .limit(5)
        .select("status appliedAt jobId candidateId")
        .lean(),
    ]);

  return {
    company: {
      id: company._id,
      name: company.name,
      logoUrl: company.logoUrl ?? null,
      industry: company.industry,
      headquarters: company.headquarters,
    },

    jobs: jobSummary[0] || {
      totalJobs: 0,
      openJobs: 0,
      closedJobs: 0,
    },

    applications: applicationSummary[0] || {
      totalApplications: 0,
      uniqueCandidates: 0,
      hiredCandidates: 0,
      rejectedApplications: 0,
    },

    recentApplications,
  };
};

export { getCompanyOverview };
