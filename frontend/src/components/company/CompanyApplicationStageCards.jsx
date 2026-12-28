import { ClipboardList, LoaderCircle, Workflow } from "lucide-react";

import ApplicationStatusBadge from "../../components/application/ApplicationStatusBadge";
import Button from "../../components/ui/Button";
import { Card, CardBody } from "../../components/ui/Card";
import SelectInput from "../../components/ui/SelectInput";
import { getApplicationStatusLabel } from "../../features/applications/application.constants";
import { formatDateTime } from "../../utils/formatDate";

import {
  DetailItem,
  InformationCardHeader,
} from "./CompanyApplicationDetailsShared";
import { getChangedByLabel } from "../../utils/companyApplicationDetails.utils";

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





export { ApplicationStageCard, ApplicationSubmissionCard };
