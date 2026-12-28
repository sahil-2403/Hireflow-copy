import { useEffect, useState } from "react";

import {
  AlertCircle,
  LoaderCircle,
  Sparkles,
  TriangleAlert,
} from "lucide-react";

import { useAppDispatch } from "../../app/hooks";
import {
  fetchCandidateResumeInsights,
  generateCandidateInsights,
} from "../../features/ai/aiThunks";

import getApiError from "../../utils/getApiError";
import notify from "../../utils/notify";

import Button from "../ui/Button";
import SectionError from "../ui/SectionError";

import { ResumeInsightsResult } from "./ResumeInsightsResult";
import {
  InsightsLoading,
  ResumeInsightsToggle,
  UsageStatus,
} from "./ResumeInsightsStatus";

const CandidateResumeInsightsCard = ({ hasResume, resumeUrl }) => {
  const dispatch = useAppDispatch();
  const [pageStatus, setPageStatus] = useState("loading");

  const [analysis, setAnalysis] = useState(null);

  const [isFresh, setIsFresh] = useState(false);

  const [usage, setUsage] = useState(null);

  const [errorMessage, setErrorMessage] = useState("");

  const [isGenerating, setIsGenerating] = useState(false);

  const [isResultOpen, setIsResultOpen] = useState(false);

  const [loadAttempt, setLoadAttempt] = useState(0);

  useEffect(() => {
    let shouldIgnore = false;

    const loadInsights = async () => {
      try {
        setPageStatus("loading");
        setErrorMessage("");

        /*
         * Cached results remain collapsed
         * during normal page visits and
         * when the resume changes.
         */
        setIsResultOpen(false);

        const result = await dispatch(fetchCandidateResumeInsights()).unwrap();

        if (shouldIgnore) {
          return;
        }

        setAnalysis(result.data.analysis);

        setIsFresh(result.data.isFresh);

        setUsage(result.data.usage);

        setPageStatus("ready");
      } catch (error) {
        if (shouldIgnore) {
          return;
        }

        const normalizedError = { ...getApiError(error), statusCode: error?.statusCode ?? error?.response?.status ?? null };

        setErrorMessage(normalizedError.message);

        setPageStatus("error");
      }
    };

    loadInsights();

    return () => {
      shouldIgnore = true;
    };
  }, [dispatch, resumeUrl, loadAttempt]);

  const handleRetry = () => {
    setLoadAttempt((currentAttempt) => currentAttempt + 1);
  };

  const handleGenerateInsights = async () => {
    const hasUsageRemaining = !usage || usage.remaining > 0;

    if (!hasResume || !hasUsageRemaining || isGenerating) {
      return;
    }

    try {
      setIsGenerating(true);

      const result = await dispatch(generateCandidateInsights()).unwrap();

      setAnalysis(result.data.analysis);

      setIsFresh(true);

      setUsage(result.data.usage);

      setPageStatus("ready");
      setIsResultOpen(true);

      notify.success(result.message || "AI Resume Insights generated.");
    } catch (error) {
      const normalizedError = getApiError(error);

      if (normalizedError.statusCode === 429) {
        setUsage((currentUsage) => {
          if (!currentUsage) {
            return currentUsage;
          }

          return {
            ...currentUsage,
            remaining: 0,
          };
        });
      }

      notify.error("Could not generate resume insights", {
        description: normalizedError.message,
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const hasUsageRemaining = !usage || usage.remaining > 0;

  const canGenerate = hasResume && hasUsageRemaining && !isGenerating;

  const hasCurrentAnalysis = Boolean(hasResume && analysis && isFresh);

  return (
    <section
      aria-busy={pageStatus === "loading" || isGenerating}
      className={[
        "overflow-hidden",
        "rounded-2xl border",
        "border-violet-200",
        "bg-white",
      ].join(" ")}
    >
      <div
        className={[
          "border-b",
          "border-violet-100",
          "bg-linear-to-r",
          "from-violet-50/90",
          "via-white",
          "to-blue-50/70",
          "p-4 sm:p-5",
        ].join(" ")}
      >
        <div className="flex items-start gap-3">
          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-violet-100 text-violet-700">
            <Sparkles className="h-5 w-5" aria-hidden="true" />
          </div>

          <div className="min-w-0">
            <span
              className={[
                "inline-flex",
                "items-center gap-1.5",
                "rounded-full",
                "border",
                "border-violet-100",
                "bg-white/80",
                "px-2.5 py-1",
                "text-xs font-medium",
                "text-violet-700",
              ].join(" ")}
            >
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              AI Resume Insights
            </span>

            <h2 className="mt-2.5 text-lg font-semibold text-slate-950">
              Improve your resume with AI
            </h2>

            <p className="mt-1 max-w-2xl text-sm leading-6 text-slate-600">
              Review extracted skills, strengths, missing keywords, and
              practical improvements.
            </p>
          </div>
        </div>
      </div>

      <div className="p-4 sm:p-5">
        {pageStatus === "loading" && <InsightsLoading />}

        {pageStatus === "error" && (
          <SectionError
            compact
            title="Could not load AI Resume Insights"
            message={errorMessage}
            onRetry={handleRetry}
          />
        )}

        {pageStatus === "ready" && !hasResume && (
          <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50/60 p-4">
            <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-amber-100 text-amber-700">
              <AlertCircle className="h-4.5 w-4.5" aria-hidden="true" />
            </div>

            <div>
              <p className="text-sm font-semibold text-amber-950">
                Resume required
              </p>

              <p className="mt-1 text-sm leading-6 text-amber-800">
                Upload a PDF resume before generating insights.
              </p>
            </div>
          </div>
        )}

        {pageStatus === "ready" && hasResume && !hasCurrentAnalysis && (
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <p className="text-sm font-semibold text-slate-950">
                {analysis
                  ? "Generate insights for your updated resume"
                  : "Generate your resume analysis"}
              </p>

              <p className="mt-1 max-w-xl text-sm leading-6 text-slate-600">
                {analysis
                  ? "The resume file changed, so the previous analysis is no longer current."
                  : "Create a structured review using your submitted PDF."}
              </p>

              <div className="mt-2">
                <UsageStatus usage={usage} />
              </div>
            </div>

            <Button
              type="button"
              variant="ai"
              disabled={!canGenerate}
              onClick={handleGenerateInsights}
              className="w-full shrink-0 sm:w-auto"
            >
              {isGenerating ? (
                <LoaderCircle
                  className="h-4 w-4 animate-spin"
                  aria-hidden="true"
                />
              ) : hasUsageRemaining ? (
                <Sparkles className="h-4 w-4" aria-hidden="true" />
              ) : (
                <TriangleAlert className="h-4 w-4" aria-hidden="true" />
              )}

              {isGenerating
                ? "Generating..."
                : hasUsageRemaining
                  ? "Generate insights"
                  : "Daily limit reached"}
            </Button>
          </div>
        )}

        {pageStatus === "ready" && hasCurrentAnalysis && (
          <>
            <ResumeInsightsToggle
              analysis={analysis}
              isOpen={isResultOpen}
              onToggle={() => setIsResultOpen((currentValue) => !currentValue)}
            />

            <div
              id="candidate-resume-insights-result"
              className={[
                "grid overflow-hidden",
                "transition-[grid-template-rows,opacity]",
                "duration-300",
                "ease-in-out",

                isResultOpen
                  ? ["grid-rows-[1fr]", "opacity-100"].join(" ")
                  : ["grid-rows-[0fr]", "opacity-0"].join(" "),
              ].join(" ")}
            >
              <div className="min-h-0 overflow-hidden">
                <div className="border-t border-violet-100 pt-4 mt-4">
                  <ResumeInsightsResult analysis={analysis} />
                </div>
              </div>
            </div>

            <div className="mt-3">
              <UsageStatus usage={usage} />
            </div>
          </>
        )}
      </div>
    </section>
  );
};

export default CandidateResumeInsightsCard;
