interface VerificationEvent {
  id: number;
  name: string;
  actorName: string;
  decision: 'verified' | 'rejected';
  reason: string;
  createdAt: string;
}

export default VerificationEvent;
