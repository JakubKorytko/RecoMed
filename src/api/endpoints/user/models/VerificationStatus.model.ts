type VerificationState = 'none' | 'pending' | 'verified' | 'rejected';

interface VerificationStatus {
  status: VerificationState;
  date?: string | Date;
  credentials?: string;
  institution?: string;
  licenseNumber?: string;
  note?: string;
  rejectReason?: string;
}

export type { VerificationState };
export default VerificationStatus;
