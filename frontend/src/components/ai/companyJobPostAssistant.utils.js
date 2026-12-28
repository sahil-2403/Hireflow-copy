const splitLines = (value) => {
  if (!value) {
    return [];
  }

  return String(value)
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean);
};

const splitCommaList = (value) => {
  if (!value) {
    return [];
  }

  return String(value)
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
};

const toOptionalNumber = (value) => {
  if (value === "" || value === null || value === undefined) {
    return null;
  }

  const numberValue = Number(value);

  return Number.isFinite(numberValue) && numberValue >= 0 ? numberValue : null;
};

const addStringIfValid = ({ target, key, value, minimumLength = 1 }) => {
  const normalizedValue = typeof value === "string" ? value.trim() : "";

  if (normalizedValue.length >= minimumLength) {
    target[key] = normalizedValue;
  }
};

const buildAiJobDraft = (formValues) => {
  const draft = {};

  addStringIfValid({
    target: draft,
    key: "title",
    value: formValues?.title,
    minimumLength: 2,
  });

  addStringIfValid({
    target: draft,
    key: "description",
    value: formValues?.description,
    minimumLength: 5,
  });

  const responsibilities = splitLines(formValues?.responsibilitiesText);

  const requirements = splitLines(formValues?.requirementsText);

  const skills = splitCommaList(formValues?.skillsText);

  if (responsibilities.length > 0) {
    draft.responsibilities = responsibilities;
  }

  if (requirements.length > 0) {
    draft.requirements = requirements;
  }

  if (skills.length > 0) {
    draft.skills = skills;
  }

  addStringIfValid({
    target: draft,
    key: "location",
    value: formValues?.location,
    minimumLength: 2,
  });

  if (formValues?.employmentType) {
    draft.employmentType = formValues.employmentType;
  }

  if (formValues?.workplaceType) {
    draft.workplaceType = formValues.workplaceType;
  }

  if (formValues?.experienceLevel) {
    draft.experienceLevel = formValues.experienceLevel;
  }

  const salaryMin = toOptionalNumber(formValues?.salaryMin);

  const salaryMax = toOptionalNumber(formValues?.salaryMax);

  if (salaryMin !== null && salaryMax !== null) {
    if (salaryMin <= salaryMax) {
      draft.salaryMin = salaryMin;
      draft.salaryMax = salaryMax;
    }
  } else {
    if (salaryMin !== null) {
      draft.salaryMin = salaryMin;
    }

    if (salaryMax !== null) {
      draft.salaryMax = salaryMax;
    }
  }

  const salaryCurrency = formValues?.salaryCurrency?.trim().toUpperCase();

  if (salaryCurrency?.length === 3) {
    draft.salaryCurrency = salaryCurrency;
  }

  if (typeof formValues?.isSalaryVisible === "boolean") {
    draft.isSalaryVisible = formValues.isSalaryVisible;
  }

  return draft;
};

const hasMeaningfulJobDraft = (draft) => {
  return Boolean(
    draft.title ||
    draft.description ||
    draft.responsibilities?.length > 0 ||
    draft.requirements?.length > 0 ||
    draft.skills?.length > 0,
  );
};

const mergeSkills = (currentSkillsText, suggestedSkills) => {
  const mergedSkills = new Map();

  [
    ...splitCommaList(currentSkillsText),

    ...(Array.isArray(suggestedSkills) ? suggestedSkills : []),
  ].forEach((skill) => {
    const normalizedSkill = String(skill).trim();

    if (!normalizedSkill) {
      return;
    }

    const key = normalizedSkill.toLowerCase();

    if (!mergedSkills.has(key)) {
      mergedSkills.set(key, normalizedSkill);
    }
  });

  return [...mergedSkills.values()].join(", ");
};

export { buildAiJobDraft, hasMeaningfulJobDraft, mergeSkills };
