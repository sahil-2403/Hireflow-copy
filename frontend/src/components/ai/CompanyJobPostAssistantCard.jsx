import { useEffect, useMemo, useState } from "react";

import {
  CheckCircle2,
  LoaderCircle,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import { useWatch } from "react-hook-form";

import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { clearJobPostSuggestions, selectJobPostSuggestions } from "../../features/ai/aiSlice";
import { generateJobPostSuggestions } from "../../features/ai/aiThunks";

import notify from "../../utils/notify";

import Alert from "../ui/Alert";
import Button from "../ui/Button";

import { buildAiJobDraft, hasMeaningfulJobDraft, mergeSkills } from "./companyJobPostAssistant.utils";

import AiCard from "./AiCard";
import AiUsageStatus from "./AiUsageStatus";
import CompanyJobPostSuggestionsPanel from "./CompanyJobPostSuggestionsPanel";

const CompanyJobPostAssistantCard = ({
  control,
  getValues,
  setValue,
  availability,
}) => {
  const dispatch = useAppDispatch();
  const aiRequest = useAppSelector(selectJobPostSuggestions);
  const suggestions = aiRequest.data?.data?.suggestions || null;

  useEffect(() => {
    dispatch(clearJobPostSuggestions());
  }, [dispatch]);

  const formValues = useWatch({
    control,
  });

  const [generatedUsage, setGeneratedUsage] = useState(null);

  const usage = generatedUsage ?? availability?.usage ?? null;

  const [runtimeBlockReason, setRuntimeBlockReason] = useState(null);

  const [isGenerating, setIsGenerating] = useState(false);

  const [isResultOpen, setIsResultOpen] = useState(false);

  const [errorMessage, setErrorMessage] = useState("");

  const aiDraft = useMemo(() => {
    return buildAiJobDraft(formValues || {});
  }, [formValues]);

  const hasMeaningfulDraft = useMemo(() => {
    return hasMeaningfulJobDraft(aiDraft);
  }, [aiDraft]);

  const dailyLimitReached =
    runtimeBlockReason === "daily_limit" ||
    availability?.blockReason === "daily_limit" ||
    Boolean(usage && usage.remaining <= 0);

  const canGenerate =
    availability?.canGenerate === true &&
    hasMeaningfulDraft &&
    !suggestions &&
    !dailyLimitReached &&
    !isGenerating;

  const setJobFormValue = (fieldName, value) => {
    setValue(fieldName, value, {
      shouldDirty: true,
      shouldTouch: true,
      shouldValidate: true,
    });
  };

  const applyTitle = () => {
    if (!suggestions?.improvedTitle) {
      return;
    }

    setJobFormValue("title", suggestions.improvedTitle);

    notify.success("AI title suggestion applied.");
  };

  const applyDescription = () => {
    if (!suggestions?.improvedDescription) {
      return;
    }

    setJobFormValue("description", suggestions.improvedDescription);

    notify.success("AI description suggestion applied.");
  };

  const applyResponsibilities = () => {
    const items = suggestions?.improvedResponsibilities;

    if (!Array.isArray(items) || items.length === 0) {
      return;
    }

    setJobFormValue("responsibilitiesText", items.join("\n"));

    notify.success("AI responsibility suggestions applied.");
  };

  const applyRequirements = () => {
    const items = suggestions?.improvedRequirements;

    if (!Array.isArray(items) || items.length === 0) {
      return;
    }

    setJobFormValue("requirementsText", items.join("\n"));

    notify.success("AI requirement suggestions applied.");
  };

  const applySkills = () => {
    const items = suggestions?.recommendedSkills;

    if (!Array.isArray(items) || items.length === 0) {
      return;
    }

    setJobFormValue(
      "skillsText",

      mergeSkills(getValues("skillsText"), items),
    );

    notify.success("AI skill suggestions merged into the form.");
  };

  const applyAllSuggestions = () => {
    if (!suggestions) {
      return;
    }

    if (suggestions.improvedTitle) {
      setJobFormValue("title", suggestions.improvedTitle);
    }

    if (suggestions.improvedDescription) {
      setJobFormValue(
        "description",

        suggestions.improvedDescription,
      );
    }

    if (suggestions.improvedResponsibilities?.length > 0) {
      setJobFormValue(
        "responsibilitiesText",

        suggestions.improvedResponsibilities.join("\n"),
      );
    }

    if (suggestions.improvedRequirements?.length > 0) {
      setJobFormValue(
        "requirementsText",

        suggestions.improvedRequirements.join("\n"),
      );
    }

    if (suggestions.recommendedSkills?.length > 0) {
      setJobFormValue(
        "skillsText",

        mergeSkills(
          getValues("skillsText"),

          suggestions.recommendedSkills,
        ),
      );
    }

    notify.success(
      "All available AI suggestions were applied. Review them before saving the job.",
    );
  };

  const handleGenerate = async () => {
    if (!canGenerate) {
      return;
    }

    try {
      setIsGenerating(true);
      setErrorMessage("");

      const result = await dispatch(generateJobPostSuggestions(aiDraft)).unwrap();

      setGeneratedUsage(result.data.usage);

      setRuntimeBlockReason(null);

      setIsResultOpen(true);

      notify.success(result.message || "AI job-post suggestions generated.");
    } catch (error) {
      const normalizedError = {
        message: error?.message || "Unable to generate AI suggestions.",
        statusCode: error?.statusCode || null,
      };

      setErrorMessage(normalizedError.message);

      if (normalizedError.statusCode === 429) {
        setRuntimeBlockReason("daily_limit");
      }
    } finally {
      setIsGenerating(false);
    }
  };

  const generateButtonLabel = (() => {
    if (isGenerating) {
      return "Generating suggestions...";
    }

    if (dailyLimitReached) {
      return "Daily AI limit reached";
    }

    if (!hasMeaningfulDraft) {
      return "Add draft details first";
    }

    if (availability?.canGenerate !== true) {
      return "AI assistant unavailable";
    }

    return "Generate AI suggestions";
  })();

  return (
    <AiCard>
      <div className="p-5">
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
          <div className="flex flex-col items-start gap-4">
            <div className="flex w-full gap-5 justify-items-center place-items-center">
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-violet-100 text-violet-700">
                <Sparkles className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="text-lg font-semibold leading-7 text-slate-950">
                AI Job Post Assistant
              </h2>
            </div>

            <div className="min-w-0">
              <p className="mt-1 max-w-3xl text-sm leading-6 text-slate-600">
                Improve your job title, description, responsibilities,
                requirements, and skills using the current unsaved form values.
              </p>

              <p className="mt-2 flex items-start gap-2 text-xs leading-5 text-slate-500">
                <ShieldCheck
                  className="mt-0.5 h-4 w-4 shrink-0 text-violet-700"
                  aria-hidden="true"
                />

                <span>
                  Suggestions are never saved or applied automatically. Review
                  and apply only the changes you want.
                </span>
              </p>
            </div>
          </div>

          <div className="grid gap-2 h-full lg:min-w-72 lg:justify-items-end">
            {suggestions ? (
              <Button
                type="button"
                variant="ai"
                onClick={applyAllSuggestions}
                className="h-fit"
              >
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                Apply all suggestions
              </Button>
            ) : (
              <Button
                type="button"
                variant="ai"
                disabled={!canGenerate}
                onClick={handleGenerate}
                className="h-fit"
              >
                {isGenerating && (
                  <LoaderCircle
                    className="h-4 w-4 animate-spin"
                    aria-hidden="true"
                  />
                )}

                {generateButtonLabel}
              </Button>
            )}

            <AiUsageStatus
              usage={usage}
              className="justify-start sm:justify-end"
            />
          </div>
        </div>

        {errorMessage && (
          <Alert variant="error" className="mt-4">
            {errorMessage}
          </Alert>
        )}
      </div>

      <CompanyJobPostSuggestionsPanel
        suggestions={suggestions}
        isOpen={isResultOpen}
        onToggle={() => setIsResultOpen((currentValue) => !currentValue)}
        onApplyTitle={applyTitle}
        onApplyDescription={applyDescription}
        onApplyResponsibilities={applyResponsibilities}
        onApplyRequirements={applyRequirements}
        onApplySkills={applySkills}
      />
    </AiCard>
  );
};

export default CompanyJobPostAssistantCard;
