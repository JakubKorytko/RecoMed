import { squash } from "@src/content/helpers";

const { _ } = squash;

const termsOfService = {
  toUseRecoMed: squash(
    "To use RecoMed, you must:",
    _,
    "• Be a licensed healthcare professional",
    "• Provide accurate credential information",
    "• Complete our verification process",
    "• Be at least 21 years of age",
    "• Have legal authority to practice medicine",
    _,
    "We reserve the right to verify your credentials and may suspend accounts that provide false information.",
  ),
} as const;

export default termsOfService;
