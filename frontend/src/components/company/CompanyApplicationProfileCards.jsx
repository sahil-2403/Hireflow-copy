import {
  BriefcaseBusiness,
  ExternalLink as ExternalLinkIcon,
  FileText,
  LoaderCircle,
  UserRound,
} from "lucide-react";

import { Link } from "react-router-dom";

import SkillMatchList from "../../components/application/SkillMatchList";
import ProfileAvatar from "../../components/common/ProfileAvatar";
import JobStatusBadge from "../../components/company/JobStatusBadge";
import Button from "../../components/ui/Button";
import { Card, CardBody } from "../../components/ui/Card";

import {
  DetailItem,
  ExternalProfileLink,
  InformationCardHeader,
} from "./CompanyApplicationDetailsShared";

const MinimalCandidateHeader = ({
  candidate,
  candidateUser,
  candidateName,
  job,
  jobId,
  openingResume,
  onViewResume,
}) => {
  return (
    <Card>
      <CardBody className="p-4 sm:p-5">
        <div className="flex min-w-0 flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex min-w-0 items-start gap-4">
            <ProfileAvatar
              user={candidateUser}
              name={candidateName}
              size="lg"
              fallbackClassName="bg-blue-50 text-blue-700"
            />

            <div className="min-w-0">
              <h1 className="wrap-break-word text-xl font-semibold leading-7 tracking-tight text-slate-950 sm:text-2xl sm:leading-8">
                {candidateName}
              </h1>

              {candidate?.headline && (
                <p className="mt-1 wrap-break-word text-sm font-medium leading-6 text-slate-700">
                  {candidate.headline}
                </p>
              )}

              <p className="mt-2 inline-flex min-w-0 items-start gap-1.5 text-xs leading-5 text-slate-500">
                <BriefcaseBusiness
                  className="mt-0.5 h-3.5 w-3.5 shrink-0"
                  aria-hidden="true"
                />

                <span className="wrap-break-word">
                  {job?.title || "Job unavailable"}
                </span>
              </p>
            </div>
          </div>

          <div
            className={[
              "grid gap-2",
              "sm:flex sm:justify-end",

              candidate?.resumeUrl ? "grid-cols-2" : "grid-cols-1",
            ].join(" ")}
          >
            {candidate?.resumeUrl && (
              <Button
                type="button"
                variant="secondary"
                disabled={openingResume}
                onClick={onViewResume}
              >
                {openingResume ? (
                  <LoaderCircle
                    className="h-4 w-4 animate-spin "
                    aria-hidden="true"
                  />
                ) : (
                  <FileText className="h-4 w-4" aria-hidden="true" />
                )}

                {openingResume ? "Opening" : "View resume"}
              </Button>
            )}
            <Button as={Link} to={`/jobs/${jobId}`}>
              View job
              <ExternalLinkIcon className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </CardBody>
    </Card>
  );
};

const CandidateProfileCard = ({ candidate, candidateUser }) => {
  return (
    <Card className="order-2 xl:col-span-6">
      <CardBody className="p-4 sm:p-5">
        <InformationCardHeader
          icon={UserRound}
          title="Candidate profile"
          description="Profile information submitted by the candidate."
        />

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <DetailItem label="Email" value={candidateUser?.email} />

          <DetailItem label="Location" value={candidate?.location} />

          <DetailItem label="Experience" value={candidate?.experienceLevel} />

          <DetailItem
            label="Resume"
            value={candidate?.resumeUrl ? "Available" : "Not added"}
          />
        </div>

        {candidate?.summary && (
          <div className="mt-5 border-t border-slate-100 pt-4">
            <p className="text-xs font-medium leading-5 text-slate-500">
              Professional summary
            </p>

            <p className="mt-2 whitespace-pre-line text-sm leading-6 text-slate-700">
              {candidate.summary}
            </p>
          </div>
        )}

        <div className="mt-5 border-t border-slate-100 pt-4">
          <SkillMatchList
            title="Skills"
            skills={candidate?.skills || []}
            emptyMessage="No candidate skills listed."
            variant="neutral"
          />
        </div>

        <div className="flex flex-col mt-5 border-t border-slate-100 pt-4">
          <p className="text-sm font-medium">Other links</p>

          <div className="mt-4 flex flex-wrap gap-2">
            <ExternalProfileLink
              href={candidate?.linkedinUrl}
              icon={ExternalLinkIcon}
            >
              LinkedIn
            </ExternalProfileLink>

            <ExternalProfileLink
              href={candidate?.githubUrl}
              icon={ExternalLinkIcon}
            >
              GitHub
            </ExternalProfileLink>

            <ExternalProfileLink
              href={candidate?.portfolioUrl}
              icon={ExternalLinkIcon}
            >
              Portfolio
            </ExternalProfileLink>
          </div>
        </div>
      </CardBody>
    </Card>
  );
};

const JobBeingReviewedCard = ({ job, jobId }) => {
  return (
    <Card className="order-3 xl:col-span-6">
      <CardBody className="p-4 sm:p-5">
        <InformationCardHeader
          icon={BriefcaseBusiness}
          title="Job being reviewed"
          description="The role connected to this application."
        />

        <div className="mt-5 flex min-w-0 flex-wrap items-center gap-2">
          <h3 className="min-w-0 wrap-break-word text-sm font-semibold leading-6 text-slate-950">
            {job?.title || "Job unavailable"}
          </h3>

          <JobStatusBadge status={job?.status} />
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <DetailItem label="Location" value={job?.location} />

          <DetailItem label="Employment" value={job?.employmentType} />

          <DetailItem label="Workplace" value={job?.workplaceType} />

          <DetailItem label="Experience" value={job?.experienceLevel} />
        </div>

        <div className="mt-5 border-t border-slate-100 pt-4">
          <SkillMatchList
            title="Required skills"
            skills={job?.skills || []}
            emptyMessage="No required skills listed."
            variant="neutral"
          />
        </div>

        <div className="mt-5">
          <Button as={Link} to={`/jobs/${jobId}`} variant="secondary" size="sm">
            View full job posting
            <ExternalLinkIcon className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      </CardBody>
    </Card>
  );
};

export { CandidateProfileCard, JobBeingReviewedCard, MinimalCandidateHeader };
