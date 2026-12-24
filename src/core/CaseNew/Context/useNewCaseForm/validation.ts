import type { ContentPath } from '@src/content/types';
import type { NewCaseState } from './types';

type FieldKey =
  | 'title'
  | 'description'
  | 'patientAge'
  | 'symptoms'
  | 'isDeidentified';

type FieldErrorKeys = Partial<Record<FieldKey, ContentPath>>;

type GetFieldErrorsArgs = {
  state: NewCaseState;
  isEditMode: boolean;
};

// Top-to-bottom order of the form, so the first error is the one nearest the top.
const FIELD_ORDER: FieldKey[] = [
  'title',
  'description',
  'patientAge',
  'symptoms',
  'isDeidentified',
];

const MAX_PATIENT_AGE = 130;

const parsePatientAge = (value: string) => {
  const normalized = value.trim();
  if (!/^\d+$/.test(normalized)) return null;
  const age = Number.parseInt(normalized, 10);
  return age > MAX_PATIENT_AGE ? null : age;
};

const getFieldErrors = ({
  state,
  isEditMode,
}: GetFieldErrorsArgs): FieldErrorKeys => {
  const errors: FieldErrorKeys = {};
  if (!state.title.trim()) errors.title = 'cases.new.enterTitle';
  if (!state.description.trim())
    errors.description = 'cases.new.enterDescription';
  if (parsePatientAge(state.patientAge) === null)
    errors.patientAge = 'cases.new.enterAge';
  if (state.symptoms.length === 0)
    errors.symptoms = 'cases.new.addSymptomRequired';
  if (!isEditMode && !state.isDeidentified)
    errors.isDeidentified = 'cases.new.isDeidentifiedRequiredMessage';
  return errors;
};

const getFirstErrorField = (errors: FieldErrorKeys) =>
  FIELD_ORDER.find((field) => errors[field]) ?? null;

type GetVisibleErrorsArgs = GetFieldErrorsArgs & {
  translate: (path: ContentPath) => string;
};

// Errors stay hidden until the first failed submit, then follow the live state.
const getVisibleErrors = ({
  state,
  isEditMode,
  translate,
}: GetVisibleErrorsArgs) => {
  const visible: Partial<Record<FieldKey, string>> = {};
  if (!state.submitFocus) return visible;
  const errors = getFieldErrors({ state, isEditMode });
  FIELD_ORDER.forEach((field) => {
    const path = errors[field];
    if (path) visible[field] = translate(path);
  });
  return visible;
};

export {
  getFieldErrors,
  getFirstErrorField,
  getVisibleErrors,
  parsePatientAge,
};
export type { FieldErrorKeys, FieldKey };
