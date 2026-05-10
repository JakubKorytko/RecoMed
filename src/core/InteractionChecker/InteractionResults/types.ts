import type { APITypes } from '@api';

type InteractionResultsProps = {
  interactions: APITypes.Drugs.InteractionResult[];
  nonInteractionWarnings: APITypes.Drugs.NonInteractionWarning[];
};

export type { InteractionResultsProps };
