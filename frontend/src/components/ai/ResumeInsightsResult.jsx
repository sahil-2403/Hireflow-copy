import {
  CheckCircle2,
  FileText,
  Search,
  Tags,
  TrendingUp,
  UserRound,
} from "lucide-react";

import { INSIGHT_TONES, normalizeItems } from "./resumeInsights.utils";

const SkillChips = ({
  skills,
  emptyMessage = "No structured skills were extracted.",
  variant = "blue",
}) => {
  const values = normalizeItems(skills);

  if (values.length === 0) {
    return <p className="mt-3 text-sm text-slate-500">{emptyMessage}</p>;
  }

  const variantClasses =
    variant === "violet"
      ? ["border-violet-100", "bg-violet-50", "text-violet-700"].join(" ")
      : ["border-blue-100", "bg-blue-50", "text-blue-700"].join(" ");

  return (
    <div className="mt-3 flex flex-wrap gap-2">
      {values.map((skill) => (
        <span
          key={skill}
          className={[
            "inline-flex items-center",
            "rounded-full border",
            "px-2.5 py-1",
            "text-xs font-medium",
            variantClasses,
          ].join(" ")}
        >
          {skill}
        </span>
      ))}
    </div>
  );
};

const InsightSection = ({
  icon: Icon,
  title,
  items,
  emptyMessage,
  tone = "violet",
}) => {
  const values = normalizeItems(items);

  const toneClasses = INSIGHT_TONES[tone] || INSIGHT_TONES.violet;

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4">
      <div className="flex items-center gap-2.5">
        <div
          className={[
            "grid h-8 w-8",
            "shrink-0 place-items-center",
            "rounded-lg",
            toneClasses.icon,
          ].join(" ")}
        >
          <Icon className="h-4 w-4" aria-hidden="true" />
        </div>

        <h4 className="text-sm font-semibold text-slate-950">{title}</h4>
      </div>

      {values.length > 0 ? (
        <ul className="mt-4 grid gap-2.5">
          {values.map((item, index) => (
            <li key={`${title}-${index}`} className="flex items-start gap-2.5">
              <span
                aria-hidden="true"
                className={[
                  "mt-2 h-1.5 w-1.5",
                  "shrink-0 rounded-full",
                  toneClasses.dot,
                ].join(" ")}
              />

              <span className="text-sm leading-6 text-slate-700">{item}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-3 text-sm leading-6 text-slate-500">{emptyMessage}</p>
      )}
    </section>
  );
};

const ProfileSuggestions = ({ updates }) => {
  if (!updates) {
    return null;
  }

  const skills = normalizeItems(updates.skills);

  const targetJobTitles = normalizeItems(updates.targetJobTitles);

  const hasUpdates = Boolean(
    updates.headline ||
    updates.summary ||
    skills.length > 0 ||
    targetJobTitles.length > 0,
  );

  if (!hasUpdates) {
    return null;
  }

  return (
    <section className="rounded-xl border border-blue-100 bg-blue-50/40 p-4">
      <div className="flex items-center gap-2.5">
        <div className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-blue-100 text-blue-700">
          <UserRound className="h-4 w-4" aria-hidden="true" />
        </div>

        <h4 className="text-sm font-semibold text-slate-950">
          Suggested profile updates
        </h4>
      </div>

      <div className="mt-4 grid gap-4">
        {updates.headline && (
          <div>
            <p className="text-xs font-medium text-slate-500">Headline</p>

            <p className="mt-1 text-sm font-medium leading-6 text-slate-900">
              {updates.headline}
            </p>
          </div>
        )}

        {updates.summary && (
          <div>
            <p className="text-xs font-medium text-slate-500">Summary</p>

            <p className="mt-1 text-sm leading-6 text-slate-700">
              {updates.summary}
            </p>
          </div>
        )}

        {skills.length > 0 && (
          <div>
            <p className="text-xs font-medium text-slate-500">
              Skills to consider adding
            </p>

            <SkillChips skills={skills} />
          </div>
        )}

        {targetJobTitles.length > 0 && (
          <div>
            <p className="text-xs font-medium text-slate-500">
              Suggested target roles
            </p>

            <SkillChips skills={targetJobTitles} variant="violet" />
          </div>
        )}
      </div>
    </section>
  );
};

const ResumeInsightsResult = ({ analysis }) => {
  const evaluation = analysis?.evaluation || {};

  const extracted = analysis?.extracted || {};

  const extractedSkills = [
    ...(extracted.skills || []),

    ...(extracted.programmingLanguages || []),

    ...(extracted.frameworks || []),

    ...(extracted.databases || []),

    ...(extracted.tools || []),
  ].filter((skill, index, values) => skill && values.indexOf(skill) === index);

  return (
    <div className="grid gap-4">
      <section className="rounded-xl border border-slate-200 bg-white p-4">
        <div className="flex items-center gap-2.5">
          <div className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-blue-50 text-blue-700">
            <Tags className="h-4 w-4" aria-hidden="true" />
          </div>

          <h4 className="text-sm font-semibold text-slate-950">
            Skills found in your resume
          </h4>
        </div>

        <SkillChips skills={extractedSkills} />
      </section>

      <div className="grid gap-4 lg:grid-cols-2">
        <InsightSection
          icon={CheckCircle2}
          title="Resume strengths"
          items={evaluation.strengths}
          emptyMessage="No specific strengths were returned."
          tone="emerald"
        />

        <InsightSection
          icon={TrendingUp}
          title="Improvements"
          items={evaluation.improvementSuggestions}
          emptyMessage="No improvement suggestions were returned."
          tone="blue"
        />

        <InsightSection
          icon={Search}
          title="Missing keywords"
          items={evaluation.missingKeywords}
          emptyMessage="No missing keywords were identified."
          tone="amber"
        />

        <InsightSection
          icon={FileText}
          title="ATS concerns"
          items={evaluation.atsIssues}
          emptyMessage="No ATS formatting concerns were identified."
          tone="violet"
        />
      </div>

      <ProfileSuggestions updates={evaluation.recommendedProfileUpdates} />
    </div>
  );
};

export { ResumeInsightsResult };
