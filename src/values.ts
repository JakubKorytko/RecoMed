const values = {
  case: {
    status: {
      open: "Open",
      in_review: "In Review",
      resolved: "Resolved",
      archived: "Archived",
    },
    category: {
      drug_interaction: "Drug Interaction",
      diagnosis: "Diagnosis",
      treatment: "Treatment",
      side_effects: "Side Effects",
      general: "General",
    },
  },
  languages: {
    en: "English",
    pl: "Polski",
  },
} as const;

export default values;
