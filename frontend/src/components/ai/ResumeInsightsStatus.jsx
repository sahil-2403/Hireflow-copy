import { CheckCircle2, ChevronDown } from "lucide-react";

import Button from "../ui/Button";
import Skeleton from "../ui/Skeleton";

import { formatDateTime, getScoreClasses } from "./resumeInsights.utils";

const UsageStatus = ({ usage }) => {
  if (!usage) {
    return null;
  }

  const resetAt = formatDateTime(usage.resetAt);

  return (
    <p className="text-xs leading-5 text-slate-500">
      <span className="font-medium text-violet-700">
        {usage.remaining} of {usage.limit} AI uses remaining today
      </span>

      {resetAt && (
        <>
          <span className="mx-1.5" aria-hidden="true">
            ·
          </span>

          <span>Resets {resetAt}</span>
        </>
      )}
    </p>
  );
};

const ResumeInsightsToggle = ({ analysis, isOpen, onToggle }) => {
  const evaluation = analysis?.evaluation || {};

  const score =
    typeof evaluation.resumeScore === "number" ? evaluation.resumeScore : null;

  const analyzedAt = formatDateTime(analysis?.analyzedAt);

  return (
    <div className="flex flex-col gap-4 rounded-xl border border-violet-100 bg-violet-50/40 p-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex min-w-0 items-start gap-3">
        <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-violet-100 text-violet-700">
          <CheckCircle2 className="h-4.5 w-4.5" aria-hidden="true" />
        </div>

        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-sm font-semibold text-slate-950">
              Resume analysis ready
            </p>

            {score !== null && (
              <span
                className={[
                  "inline-flex",
                  "items-baseline gap-1",
                  "rounded-lg border",
                  "px-2 py-1",
                  "text-xs font-semibold",
                  getScoreClasses(score),
                ].join(" ")}
              >
                {score}

                <span className="text-[10px] font-medium opacity-75">/100</span>
              </span>
            )}
          </div>

          {analyzedAt && (
            <p className="mt-1 text-xs text-slate-500">
              Generated {analyzedAt}
            </p>
          )}
        </div>
      </div>

      <Button
        type="button"
        variant="secondary"
        aria-expanded={isOpen}
        aria-controls="candidate-resume-insights-result"
        onClick={onToggle}
        className="w-full shrink-0 sm:w-auto"
      >
        {isOpen ? "Hide insights" : "View insights"}

        <ChevronDown
          aria-hidden="true"
          className={[
            "h-4 w-4",
            "transition-transform",
            "duration-200",

            isOpen ? "rotate-180" : "",
          ].join(" ")}
        />
      </Button>
    </div>
  );
};

const InsightsLoading = () => {
  return (
    <div className="grid gap-4" aria-busy="true" aria-live="polite">
      <span className="sr-only">Loading AI Resume Insights</span>

      <div className="flex items-start gap-3">
        <Skeleton className="h-9 w-9 shrink-0 rounded-lg bg-violet-200/70" />

        <div className="grid flex-1 gap-2">
          <Skeleton className="h-4 w-44" />
          <Skeleton className="h-4 w-full max-w-lg" />
        </div>
      </div>

      <Skeleton className="h-14 w-full bg-violet-100/70" />
    </div>
  );
};

export { InsightsLoading, ResumeInsightsToggle, UsageStatus };
