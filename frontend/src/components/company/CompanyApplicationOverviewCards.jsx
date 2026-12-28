import {
  BriefcaseBusiness,
  ClipboardList,
  ExternalLink as ExternalLinkIcon,
  FileText,
  LoaderCircle,
  UserRound,
  Workflow,
} from "lucide-react";

import { Link } from "react-router-dom";

import ApplicationStatusBadge from "../../components/application/ApplicationStatusBadge";
import SkillMatchList from "../../components/application/SkillMatchList";
import ProfileAvatar from "../../components/common/ProfileAvatar";
import JobStatusBadge from "../../components/company/JobStatusBadge";
import Button from "../../components/ui/Button";
import { Card, CardBody } from "../../components/ui/Card";
import SelectInput from "../../components/ui/SelectInput";
import { getApplicationStatusLabel } from "../../features/applications/application.constants";
import { formatDateTime } from "../../utils/formatDate";

const getCandidateName = (candidate, candidateUser) => {
  const name = [candidate?.firstName, candidate?.lastName]
    .filter(Boolean)
    .join(" ");

  return (
    name ||
    candidateUser?.displayName ||
    [candidateUser?.firstName, candidateUser?.lastName]
      .filter(Boolean)
      .join(" ") ||
    candidateUser?.firstName ||
    "Candidate"
  );
};

const getChangedByLabel = (changedBy) => {
  if (!changedBy) {
    return "System";
  }

  if (typeof changedBy === "string") {
    return "User";
  }

  return (
    changedBy.displayName ||
    [changedBy.firstName, changedBy.lastName].filter(Boolean).join(" ") ||
    changedBy.firstName ||
    "User"
  );
};

const DetailItem = ({ label, value }) => {
  return (
    <div className="min-w-0">
      <p className="text-xs font-medium leading-5 text-slate-500">{label}</p>

      <p className="mt-0.5 wrap-break-word text-sm font-medium leading-6 text-slate-800">
        {value || "Not available"}
      </p>
    </div>
  );
};

const InformationCardHeader = ({ icon: Icon, title, description }) => {
  return (
    <header className="flex min-w-0 items-start gap-3">
      <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-blue-50 text-blue-700">
        <Icon className="h-4 w-4" aria-hidden="true" />
      </div>

      <div className="min-w-0">
        <h2 className="text-base font-semibold leading-6 text-slate-950">
          {title}
        </h2>

        {description && (
          <p className="mt-0.5 text-xs leading-5 text-slate-500">
            {description}
          </p>
        )}
      </div>
    </header>
  );
};

const ExternalProfileLink = ({ href, icon: Icon, children }) => {
  if (!href) {
    return null;
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={[
        "inline-flex min-h-9",
        "items-center gap-1.5",
        "rounded-lg border",
        "border-blue-100",
        "bg-blue-50",
        "px-3 py-1.5",
        "text-xs font-medium",
        "text-blue-700",
        "transition-colors",

        "hover:bg-blue-100",

        "focus-visible:outline-none",
        "focus-visible:ring-2",
        "focus-visible:ring-blue-500",
      ].join(" ")}
    >
      <Icon className="h-3.5 w-3.5" aria-hidden="true" />

      {children}
    </a>
  );
};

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

const ApplicationStageCard = ({
  application,
  allowedNextStatuses,
  selectedNextStatus,
  updatingStatus,
  onNextStatusChange,
  onUpdateStatus,
}) => {
  const statusOptions = allowedNextStatuses.map((status) => ({
    value: status,

    label: getApplicationStatusLabel(status),
  }));

  const statusHistory = application?.statusHistory || [];

  return (
    <Card className="order-1 xl:col-span-12">
      <CardBody className="p-4 sm:p-5">
        <InformationCardHeader
          icon={Workflow}
          title="Application stage"
          description="Manage progress through the hiring workflow."
        />

        <div
          className={[
            "mt-5 grid min-w-0",
            "gap-5",

            "xl:grid-cols-[150px_minmax(0,1fr)_220px]",
            "xl:items-stretch",
          ].join(" ")}
        >
          {/* Current status */}
          <section className="min-w-0 xl:border-r xl:border-slate-200 xl:pr-5">
            <p className="text-xs font-medium leading-5 text-slate-500">
              Current status
            </p>

            <div className="mt-2">
              <ApplicationStatusBadge status={application?.status} />
            </div>
          </section>

          {/* Horizontal status history */}
          <section className="min-w-0">
            <h3 className="text-xs font-medium leading-5 text-slate-600">
              Status history
            </h3>

            {statusHistory.length > 0 ? (
              <div className="mt-4 flex min-w-0 flex-col flex-wrap sm:flex-row gap-y-5">
                {statusHistory.map((historyItem, index) => {
                  const isLastItem = index === statusHistory.length - 1;

                  return (
                    <article
                      key={`${historyItem.status}-${historyItem.changedAt || historyItem.createdAt || index}`}
                      className="relative min-w-28 flex-1 pr-3"
                    >
                      <div className="flex min-w-0 items-center">
                        <span
                          className={[
                            "relative z-10",
                            "h-2.5 w-2.5",
                            "shrink-0",
                            "rounded-full",
                            "bg-blue-500",
                            "ring-4",
                            "ring-blue-50",
                          ].join(" ")}
                        />

                        {!isLastItem && (
                          <span className="h-px min-w-8 flex-1 bg-slate-200" />
                        )}
                      </div>

                      <div className="mt-2 min-w-0 pr-3">
                        <ApplicationStatusBadge status={historyItem.status} />

                        <p className="mt-1 text-xs leading-5 text-slate-500">
                          {formatDateTime(
                            historyItem.changedAt || historyItem.createdAt,
                          )}
                        </p>

                        <p className="text-[11px] leading-4 text-slate-400">
                          by {getChangedByLabel(historyItem.changedBy)}
                        </p>
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              <p className="mt-3 text-sm leading-6 text-slate-500">
                No status history is available.
              </p>
            )}
          </section>

          {/* Compact status controls */}
          <section className="border-t border-slate-200 pt-5 xl:border-l xl:border-t-0 xl:pl-5 xl:pt-0">
            {allowedNextStatuses.length > 0 ? (
              <div className="grid gap-2">
                <SelectInput
                  id="application-next-stage"
                  label="Next stage"
                  value={selectedNextStatus}
                  options={statusOptions}
                  placeholder="Select next stage"
                  disabled={Boolean(updatingStatus)}
                  selectClassName="min-h-10 rounded-lg px-3 py-2 text-sm"
                  onChange={(event) => onNextStatusChange(event.target.value)}
                />

                <Button
                  type="button"
                  size="sm"
                  fullWidth
                  disabled={!selectedNextStatus || Boolean(updatingStatus)}
                  onClick={onUpdateStatus}
                >
                  {updatingStatus ? (
                    <>
                      <LoaderCircle
                        className="h-4 w-4 animate-spin"
                        aria-hidden="true"
                      />
                      Updating
                    </>
                  ) : (
                    "Update status"
                  )}
                </Button>
              </div>
            ) : (
              <div>
                <p className="text-xs font-medium leading-5 text-slate-500">
                  Next stage
                </p>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                  No further stage changes are available.
                </p>
              </div>
            )}
          </section>
        </div>
      </CardBody>
    </Card>
  );
};

const ApplicationSubmissionCard = ({ application }) => {
  return (
    <Card className="order-6 xl:col-span-12">
      <CardBody className="p-4 sm:p-5">
        <InformationCardHeader
          icon={ClipboardList}
          title="Application submission"
          description="Submission timing, review ownership and cover letter."
        />

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <DetailItem
            label="Applied on"
            value={formatDateTime(application?.appliedAt)}
          />

          <DetailItem
            label="Reviewed by"
            value={
              application?.reviewedBy?.displayName ||
              [
                application?.reviewedBy?.firstName,
                application?.reviewedBy?.lastName,
              ]
                .filter(Boolean)
                .join(" ") ||
              application?.reviewedBy?.firstName ||
              "Not reviewed"
            }
          />
        </div>

        <div className="mt-5 border-t border-slate-100 pt-4">
          <p className="text-xs font-medium leading-5 text-slate-500">
            Cover letter
          </p>

          {application?.coverLetter ? (
            <p className="mt-2 whitespace-pre-line text-sm leading-6 text-slate-700">
              {application.coverLetter}
            </p>
          ) : (
            <p className="mt-2 text-sm leading-6 text-slate-500">
              No cover letter submitted.
            </p>
          )}
        </div>
      </CardBody>
    </Card>
  );
};



export {
  ApplicationStageCard,
  ApplicationSubmissionCard,
  CandidateProfileCard,
  getCandidateName,
  JobBeingReviewedCard,
  MinimalCandidateHeader,
};
