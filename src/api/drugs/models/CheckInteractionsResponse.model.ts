import type InteractionResult from './InteractionResult.model';

interface CheckInteractionsResponse {
  hasInteractions: boolean;
  interactions: InteractionResult[];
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
}

export default CheckInteractionsResponse;
