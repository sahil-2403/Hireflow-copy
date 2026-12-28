import Button from "../ui/Button";
import Pill from "../ui/Pill";

const SuggestionBlock = ({
  title,
  children,
  onApply,
  applyLabel = "Apply",
  className = "",
}) => {
  return (
    <section
      className={[
        "rounded-xl border",
        "border-violet-100",
        "bg-white p-4",
        className,
      ].join(" ")}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <h3 className="text-sm font-semibold leading-6 text-slate-950">
          {title}
        </h3>

        {onApply && (
          <Button
            type="button"
            size="xs"
            variant="secondary"
            onClick={onApply}
            className="shrink-0 text-blue-700"
          >
            {applyLabel}
          </Button>
        )}
      </div>

      <div className="mt-3 text-sm leading-6 text-slate-700">{children}</div>
    </section>
  );
};

const SuggestionList = ({ items, emptyMessage }) => {
  const normalizedItems = Array.isArray(items) ? items.filter(Boolean) : [];

  if (normalizedItems.length === 0) {
    return <p className="text-slate-500">{emptyMessage}</p>;
  }

  return (
    <ul className="grid gap-2">
      {normalizedItems.map((item, index) => (
        <li key={`${item}-${index}`} className="flex gap-2">
          <span aria-hidden="true" className="font-semibold text-violet-600">
            •
          </span>

          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
};

const SkillsSuggestion = ({ skills }) => {
  const normalizedSkills = Array.isArray(skills) ? skills.filter(Boolean) : [];

  if (normalizedSkills.length === 0) {
    return (
      <p className="text-slate-500">
        No additional skill suggestions were returned.
      </p>
    );
  }

  return (
    <div className="flex flex-wrap gap-2">
      {normalizedSkills.map((skill, index) => (
        <Pill key={`${skill}-${index}`} variant="violet" size="sm">
          {skill}
        </Pill>
      ))}
    </div>
  );
};

export { SuggestionBlock, SuggestionList, SkillsSuggestion };
