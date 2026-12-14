import type InteractionResult from './InteractionResult.model';
import type NonInteractionWarning from './NonInteractionWarning.model';

interface CheckInteractionsResponse {
  hasInteractions: boolean;
  interactions: InteractionResult[];
  nonInteractionWarnings?: NonInteractionWarning[];
  provider?: string;
  quickCheck?: boolean;
  summary?: string;
  disclaimer?: string;
  overallRisk?: string;
  riskFlags?: string[];
  citations?: string[];
  sourceTimestamps?: string[];
  modelMeta?: Record<string, unknown>;
  provenance?: Record<string, unknown>;
  generalKnowledge?: string[];
  missingInteractionData?: string[];
}

export default CheckInteractionsResponse;
