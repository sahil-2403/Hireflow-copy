import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import Pill from "../ui/Pill";

import {
  SuggestionBlock,
  SuggestionList,
  SkillsSuggestion,
} from "./CompanyJobPostSuggestions";

const CompanyJobPostSuggestionsPanel = ({
  suggestions,
  isOpen,
  onToggle,
  onApplyTitle,
  onApplyDescription,
  onApplyResponsibilities,
  onApplyRequirements,
  onApplySkills,
}) => {
  if (!suggestions) {
    return null;
  }

  return (
    <div className="border-t border-violet-100 bg-violet-50/30 p-4 sm:p-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-stretch">
        <button
          type="button"
          aria-expanded={isOpen}
          aria-controls="job-post-assistant-results"
          onClick={onToggle}
          className="flex min-h-11 min-w-0 flex-1 items-center justify-between gap-4 rounded-xl border border-violet-100 bg-white px-4 py-3 text-left transition hover:border-violet-200 hover:bg-violet-50/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2"
        >
          <span className="flex min-w-0 items-start gap-3">
            <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-violet-700" aria-hidden="true" />
            <span className="min-w-0">
              <span className="block text-sm font-semibold leading-5 text-slate-950">
                AI-generated suggestions
              </span>
              <span className="mt-1 block text-xs leading-5 text-slate-500">
                Review and edit every suggestion before updating the job.
              </span>
            </span>
          </span>

          <div className="flex gap-3">
            <Pill variant="emerald" size="sm">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              Suggestions ready
            </Pill>
            {isOpen ? (
              <ChevronUp className="h-5 w-5 shrink-0 text-violet-700" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-5 w-5 shrink-0 text-violet-700" aria-hidden="true" />
            )}
          </div>
        </button>
      </div>

      <div
        id="job-post-assistant-results"
        className={[
          "grid overflow-hidden",
          "transition-[grid-template-rows,opacity]",
          "duration-300 ease-in-out",
          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
        ].join(" ")}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="grid gap-4 pt-4 lg:grid-cols-2">
            <SuggestionBlock
              title="Improved job title"
              onApply={suggestions.improvedTitle ? onApplyTitle : null}
              applyLabel="Apply title"
            >
              <p className="font-medium text-slate-900">
                {suggestions.improvedTitle || "No title suggestion was returned."}
              </p>
            </SuggestionBlock>

            <SuggestionBlock
              title="Improved description"
              onApply={suggestions.improvedDescription ? onApplyDescription : null}
              applyLabel="Apply description"
            >
              <p className="whitespace-pre-line">
                {suggestions.improvedDescription || "No description suggestion was returned."}
              </p>
            </SuggestionBlock>

            <SuggestionBlock
              title="Responsibility suggestions"
              onApply={suggestions.improvedResponsibilities?.length > 0 ? onApplyResponsibilities : null}
              applyLabel="Apply responsibilities"
            >
              <SuggestionList
                items={suggestions.improvedResponsibilities}
                emptyMessage="No responsibility suggestions were returned."
              />
            </SuggestionBlock>

            <SuggestionBlock
              title="Requirement suggestions"
              onApply={suggestions.improvedRequirements?.length > 0 ? onApplyRequirements : null}
              applyLabel="Apply requirements"
            >
              <SuggestionList
                items={suggestions.improvedRequirements}
                emptyMessage="No requirement suggestions were returned."
              />
            </SuggestionBlock>

            <SuggestionBlock
              title="Recommended skills"
              onApply={suggestions.recommendedSkills?.length > 0 ? onApplySkills : null}
              applyLabel="Merge skills"
              className="lg:col-span-2"
            >
              <SkillsSuggestion skills={suggestions.recommendedSkills} />
            </SuggestionBlock>

            <div className="grid gap-4 lg:col-span-2 lg:grid-cols-2">
              <SuggestionBlock title="Quality notes">
                <SuggestionList
                  items={suggestions.qualityNotes}
                  emptyMessage="No quality notes were returned."
                />
              </SuggestionBlock>
              <SuggestionBlock title="Missing information">
                <SuggestionList
                  items={suggestions.missingInformation}
                  emptyMessage="No missing information was identified."
                />
              </SuggestionBlock>
            </div>

            <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 text-xs leading-5 text-slate-600 lg:col-span-2">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-slate-600" aria-hidden="true" />
              <p>
                Before saving, review applied text for accuracy, company tone,
                realistic requirements, compensation, and employment-law compliance.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompanyJobPostSuggestionsPanel;
