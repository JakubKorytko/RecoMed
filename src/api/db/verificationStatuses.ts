import type { APITypes } from '@api';

const verificationStatuses: Record<string, APITypes.User.VerificationStatus> = {
  'verification-status-1': {
    date: '2021-03-15',
    credentials: 'MD, FACC, FSCAI',
    institution: 'Massachusetts General Hospital',
  },
  'verification-status-2': {
    date: '2021-06-22',
    credentials: 'MD, PhD, FAAN',
    institution: 'Johns Hopkins Hospital',
  },
  'verification-status-3': {
    date: '2020-11-08',
    credentials: 'MD, FACP, FASCO',
    institution: 'Memorial Sloan Kettering',
  },
  'verification-status-4': {
    date: '2023-01-10',
    credentials: 'MD',
    institution: 'UCLA Medical Center',
  },
  'verification-status-5': {
    date: '2021-08-14',
    credentials: 'MD, FACR',
    institution: 'Stanford Medical Center',
  },
  'verification-status-6': {
    date: '2022-02-28',
    credentials: 'MD, FAAP',
    institution: "Boston Children's Hospital",
  },
};

export default verificationStatuses;
