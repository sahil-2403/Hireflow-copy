import { useEffect, useState } from "react";

import { ArrowLeft } from "lucide-react";

import { Link, useParams } from "react-router-dom";

import { viewManagedApplicationResume } from "../../api/application.api";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import {
  changeManagedApplicationStatus,
  fetchManagedApplicationDetails,
} from "../../features/applications/applicationsThunks";
import { selectManagedApplicationDetails } from "../../features/applications/applicationsSlice";

import {
  CandidateProfileCard,
  JobBeingReviewedCard,
  MinimalCandidateHeader,
} from "../../components/company/CompanyApplicationProfileCards";
import {
  ApplicationStageCard,
  ApplicationSubmissionCard,
} from "../../components/company/CompanyApplicationStageCards";
import { getCandidateName } from "../../components/company/CompanyApplicationDetailsShared";
import {
  ApplicationMatchCard,
  MatchInsightsCard,
} from "../../components/company/CompanyApplicationMatchCards";

import CompanyApplicationDetailsPageSkeleton from "../../components/loading/CompanyApplicationDetailsPageSkeleton";

import Button from "../../components/ui/Button";

import SectionError from "../../components/ui/SectionError";
import { getApplicationStatusLabel } from "../../features/applications/application.constants";

import getApiError from "../../utils/getApiError";
import notify from "../../utils/notify";
import openPdfBlob from "../../utils/openPdfBlob";

const CompanyApplicationDetailsPage = () => {
  const { jobId, applicationId } = useParams();

  const dispatch = useAppDispatch();
  const detailsRecord = useAppSelector(selectManagedApplicationDetails);

  const isCurrentApplication =
    detailsRecord.jobId === jobId &&
    detailsRecord.applicationId === applicationId;

  const requestStatus = isCurrentApplication
    ? detailsRecord.status
    : "loading";
  const details = isCurrentApplication ? detailsRecord.data : null;
  const errorMessage = isCurrentApplication
    ? detailsRecord.error?.message || ""
    : "";

  const [refreshKey, setRefreshKey] = useState(0);

  const [updatingStatus, setUpdatingStatus] = useState("");

  const [selectedNextStatus, setSelectedNextStatus] = useState("");

  const [openingResume, setOpeningResume] = useState(false);

  useEffect(() => {
    dispatch(fetchManagedApplicationDetails({ jobId, applicationId }));
  }, [dispatch, jobId, applicationId, refreshKey]);

  const application = details?.application;

  const candidate = details?.candidate;

  const candidateUser = details?.candidateUser;

  const job = details?.job;
  const match = details?.match;

  const allowedNextStatuses = details?.allowedNextStatuses ?? [];
  const effectiveSelectedNextStatus = allowedNextStatuses.includes(selectedNextStatus)
    ? selectedNextStatus
    : allowedNextStatuses[0] || "";

  const candidateName = details
    ? getCandidateName(candidate, candidateUser)
    : "Candidate";

  const handleStatusUpdate = async () => {
    if (!effectiveSelectedNextStatus || updatingStatus) {
      return;
    }

    const confirmed = window.confirm(
      `Move this application from ${getApplicationStatusLabel(
        application?.status,
      )} to ${getApplicationStatusLabel(effectiveSelectedNextStatus)}?`,
    );

    if (!confirmed) {
      return;
    }

    try {
      setUpdatingStatus(effectiveSelectedNextStatus);

      const result = await dispatch(
        changeManagedApplicationStatus({
          applicationId,
          status: effectiveSelectedNextStatus,
        }),
      ).unwrap();

      notify.success(result.message || "Application status updated.");

      setRefreshKey((currentValue) => currentValue + 1);
    } catch (error) {
      const normalizedError = getApiError(error);

      notify.error("Could not update application status", {
        description: normalizedError.message,
      });
    } finally {
      setUpdatingStatus("");
    }
  };

  const handleViewResume = async () => {
    try {
      setOpeningResume(true);

      const resumeBlob = await viewManagedApplicationResume(applicationId);

      openPdfBlob(resumeBlob);
    } catch (error) {
      const normalizedError = getApiError(error);

      notify.error("Could not open resume", {
        description: normalizedError.message,
      });
    } finally {
      setOpeningResume(false);
    }
  };

  const isInitialLoading = requestStatus === "loading" && !details;

  if (isInitialLoading) {
    return <CompanyApplicationDetailsPageSkeleton />;
  }

  if (requestStatus === "error" && !details) {
    return (
      <div className="grid gap-5">
        <Button
          as={Link}
          to={`/company/applications/${jobId}`}
          variant="ghost"
          className="w-fit"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to applicants
        </Button>

        <SectionError
          title="Could not load application details"
          message={errorMessage}
          onRetry={() => setRefreshKey((currentValue) => currentValue + 1)}
        />
      </div>
    );
  }

  return (
    <div className="grid gap-5">
      <Button
        as={Link}
        to={`/company/applications/${jobId}`}
        variant="ghost"
        size="sm"
        className="w-fit"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to applicants
      </Button>

      {requestStatus === "error" && details && (
        <SectionError
          compact
          title="Could not refresh application details"
          message={errorMessage}
          onRetry={() => setRefreshKey((currentValue) => currentValue + 1)}
        />
      )}

      <MinimalCandidateHeader
        candidate={candidate}
        candidateUser={candidateUser}
        candidateName={candidateName}
        job={job}
        jobId={jobId}
        openingResume={openingResume}
        onViewResume={handleViewResume}
      />

      <section className="grid min-w-0 gap-5 sm:items-stretch xl:grid-cols-12 ">
          <ApplicationStageCard
            application={application}
            allowedNextStatuses={allowedNextStatuses}
            selectedNextStatus={effectiveSelectedNextStatus}
            updatingStatus={updatingStatus}
            onNextStatusChange={setSelectedNextStatus}
            onUpdateStatus={handleStatusUpdate}
          />

          <CandidateProfileCard
            candidate={candidate}
            candidateUser={candidateUser}
          />

          <JobBeingReviewedCard job={job} jobId={jobId} />

          <ApplicationMatchCard match={match} />

          <MatchInsightsCard match={match} />

          <ApplicationSubmissionCard application={application} />
      </section>
    </div>
  );
};

export default CompanyApplicationDetailsPage;
