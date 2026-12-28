/** Longest text the API accepts in each kind of field. */
const INPUT_LIMITS = {
  comment: 5000,
  discussion: 5000,
  caseDescription: 10000,
  clinicalText: 5000,
  message: 1000,
  reportDetails: 2000,
  caseListItem: 200,
} as const;

export default INPUT_LIMITS;
