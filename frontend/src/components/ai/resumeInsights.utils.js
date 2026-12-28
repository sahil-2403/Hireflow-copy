const INSIGHT_TONES = {
  emerald: {
    icon: "bg-emerald-50 text-emerald-700",

    dot: "bg-emerald-500",
  },

  blue: {
    icon: "bg-blue-50 text-blue-700",

    dot: "bg-blue-500",
  },

  amber: {
    icon: "bg-amber-50 text-amber-700",

    dot: "bg-amber-500",
  },

  violet: {
    icon: "bg-violet-50 text-violet-700",

    dot: "bg-violet-500",
  },
};

const formatDateTime = (value) => {
  if (!value) {
    return null;
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return null;
  }

  return date.toLocaleString([], {
    dateStyle: "medium",
    timeStyle: "short",
  });
};

const normalizeItems = (items) => {
  return Array.isArray(items) ? items.filter(Boolean) : [];
};

const getScoreClasses = (score) => {
  if (score >= 80) {
    return ["border-emerald-200", "bg-emerald-50", "text-emerald-700"].join(
      " ",
    );
  }

  if (score >= 60) {
    return ["border-blue-200", "bg-blue-50", "text-blue-700"].join(" ");
  }

  if (score >= 40) {
    return ["border-amber-200", "bg-amber-50", "text-amber-700"].join(" ");
  }

  return ["border-red-200", "bg-red-50", "text-red-700"].join(" ");
};

export { INSIGHT_TONES, formatDateTime, getScoreClasses, normalizeItems };
