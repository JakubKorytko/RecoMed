import refs from '@src/refs';
import type { APITypes } from '@api';

// The value comes from a language model, so one the app has no label for reads as uncertain.
function toSeverity(value: string): APITypes.Drugs.DrugSeverity {
  return (
    Object.values(refs.drug.severity).find((severity) => severity === value) ??
    refs.drug.severity.uncertain
  );
}

export default toSeverity;
