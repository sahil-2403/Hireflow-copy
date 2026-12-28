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

export { DetailItem, ExternalProfileLink, getCandidateName, getChangedByLabel, InformationCardHeader };
