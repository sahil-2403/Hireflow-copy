export const getCandidateName = (candidate, candidateUser) => {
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

export const getChangedByLabel = (changedBy) => {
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
