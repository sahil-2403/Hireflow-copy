import { Lightbulb, Target } from "lucide-react";

import MatchBreakdownCard from "../../components/application/MatchBreakdownCard";
import SkillMatchList from "../../components/application/SkillMatchList";
import { Card, CardBody } from "../../components/ui/Card";

import { InformationCardHeader } from "./CompanyApplicationDetailsShared";

const getMatchScore = (match) => {
  const score = Number(match?.matchScore);

  return Number.isFinite(score) ? Math.round(score) : null;
};

const getMatchTone = (score) => {
  if (score === null) {
    return ["border-slate-200", "bg-slate-50", "text-slate-600"].join(" ");
  }

  if (score >= 70) {
    return ["border-emerald-200", "bg-emerald-50", "text-emerald-700"].join(
      " ",
    );
  }

  if (score >= 50) {
    return ["border-amber-200", "bg-amber-50", "text-amber-700"].join(" ");
  }

  return ["border-red-200", "bg-red-50", "text-red-700"].join(" ");
};

const MatchSummaryBadge = ({ match }) => {
  const score = getMatchScore(match);

  return (
    <span
      className={[
        "inline-flex min-h-9",
        "items-center",
        "rounded-lg border",
        "px-3 py-1.5",
        "text-sm font-semibold",

        getMatchTone(score),
      ].join(" ")}
    >
      {score === null
        ? "Match unavailable"
        : `${score}% · ${match?.matchLabel || "Match"}`}
    </span>
  );
};

const ApplicationMatchCard = ({ match }) => {
  return (
    <Card className="order-4 xl:col-span-6">
      <CardBody className="p-4 sm:p-5">
        <InformationCardHeader
          icon={Target}
          title="Application match"
          description="Deterministic comparison against the current job."
        />

        <div className="mt-5 flex flex-col gap-3 rounded-xl border border-slate-200 bg-slate-50/50 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-medium leading-5 text-slate-500">
              Overall match
            </p>

            <p className="mt-1 text-xs leading-5 text-slate-500">
              Confidence:{" "}
              <span className="font-medium text-slate-800">
                {match?.confidenceLevel || "Not available"}
              </span>
            </p>
          </div>

          <MatchSummaryBadge match={match} />
        </div>

        <div className="mt-5">
          <MatchBreakdownCard breakdown={match?.breakdown} />
        </div>
      </CardBody>
    </Card>
  );
};

const MatchInformationList = ({
  title,
  items,
  emptyMessage,
  variant = "neutral",
}) => {
  const normalizedItems = Array.isArray(items) ? items.filter(Boolean) : [];

  const markerClassName =
    variant === "warning" ? "text-amber-600" : "text-blue-600";

  return (
    <section className="min-w-0">
      <h3 className="text-xs font-medium leading-5 text-slate-600">{title}</h3>

      {normalizedItems.length > 0 ? (
        <ul className="mt-3 grid gap-2">
          {normalizedItems.map((item, index) => (
            <li
              key={`${item}-${index}`}
              className="flex gap-2 text-sm leading-6 text-slate-700"
            >
              <span aria-hidden="true" className={markerClassName}>
                •
              </span>

              <span>{item}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-2 text-sm leading-6 text-slate-500">{emptyMessage}</p>
      )}
    </section>
  );
};

const MatchInsightsCard = ({ match }) => {
  return (
    <Card className="order-5 xl:col-span-6">
      <CardBody className="p-4 sm:p-5">
        <InformationCardHeader
          icon={Lightbulb}
          title="Match insights"
          description="Skills and evidence that explain the deterministic score."
        />

        <div className="mt-5 grid gap-5 md:grid-cols-3">
          <SkillMatchList
            title="Matched skills"
            skills={match?.matchedSkills || []}
            emptyMessage="No matched skills."
            variant="matched"
          />

          <SkillMatchList
            title="Missing skills"
            skills={match?.missingSkills || []}
            emptyMessage="No missing skills."
            variant="missing"
          />

          <SkillMatchList
            title="Extra candidate skills"
            skills={match?.extraCandidateSkills || []}
            emptyMessage="No extra candidate skills."
            variant="extra"
          />
        </div>

        <div className="mt-5 grid gap-5 border-t border-slate-100 pt-5 lg:grid-cols-2">
          <MatchInformationList
            title="Match reasons"
            items={match?.reasons}
            emptyMessage="No match reasons are available."
          />

          <MatchInformationList
            title="Confidence notes"
            items={match?.warnings}
            emptyMessage="No confidence warnings were returned."
            variant="warning"
          />
        </div>
      </CardBody>
    </Card>
  );
};



export { ApplicationMatchCard, MatchInsightsCard };
