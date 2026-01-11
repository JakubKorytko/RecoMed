// Mock Medical Cases
import users from '@api/db/users';
import caseComments from './caseComments';
import caseImages from './caseImages';
import caseCurrentMedications from './caseCurrentMedications';
import caseSymptoms from './caseSymptoms';
import caseContributors from './caseContributors';
import caseTags from './caseTags';
import type { APITypes } from '@api';

const cases: APITypes.Cases.MedicalCase[] = [
  {
    id: 'case-1',
    title: 'Complex heart failure with multiple comorbidities',
    description:
      'A 67-year-old male patient presenting with progressive dyspnea, bilateral lower extremity edema, and reduced exercise tolerance over the past 3 weeks. History of hypertension, type 2 diabetes, and coronary artery disease with previous MI 5 years ago. Current medications include metoprolol, lisinopril, metformin, and aspirin.',
    patientAge: 67,
    patientGender: 'male',
    symptoms: caseSymptoms['case-1'],
    diagnosis:
      'Decompensated heart failure with reduced ejection fraction (HFrEF)',
    currentMedications: caseCurrentMedications['case-1'],
    proposedTreatment:
      'Optimize GDMT with uptitration of beta-blocker and ACE inhibitor. Consider adding SGLT2 inhibitor given diabetes and heart failure benefit.',
    images: caseImages['case-1'],
    status: 'inReview',
    author: users[0],
    contributors: caseContributors['case-1'],
    comments: caseComments['case-1'],
    tags: caseTags['case-1'],
    createdAt: '2024-12-27T09:00:00Z',
    updatedAt: '2024-12-27T15:00:00Z',
    views: 245,
    likes: 34,
    isUrgent: true,
  },
  {
    id: 'case-2',
    title: 'Atypical presentation of stroke in young adult',
    description:
      'A 32-year-old female presenting with sudden onset of left-sided weakness and speech difficulty. No significant past medical history. Denies drug use, oral contraceptive use. Family history notable for father with stroke at age 55.',
    patientAge: 32,
    patientGender: 'female',
    symptoms: caseSymptoms['case-2'],
    diagnosis: 'Acute ischemic stroke - MCA territory',
    currentMedications: caseCurrentMedications['case-2'],
    proposedTreatment:
      'tPA administration within window, comprehensive stroke workup including cardiac monitoring and hypercoagulability panel.',
    images: caseImages['case-2'],
    status: 'open',
    author: users[1],
    contributors: caseContributors['case-2'],
    comments: caseComments['case-2'],
    tags: caseTags['case-2'],
    createdAt: '2024-12-26T08:00:00Z',
    updatedAt: '2024-12-26T12:00:00Z',
    views: 512,
    likes: 67,
    isUrgent: true,
  },
  {
    id: 'case-3',
    title: 'Pediatric fever of unknown origin',
    description:
      'An 8-year-old boy with intermittent high fevers (up to 39.5°C) for the past 3 weeks. Associated with joint pain, rash on trunk, and fatigue. Initial workup including CBC, CMP, blood cultures has been unremarkable.',
    patientAge: 8,
    patientGender: 'male',
    symptoms: caseSymptoms['case-3'],
    currentMedications: caseCurrentMedications['case-3'],
    images: caseImages['case-3'],
    status: 'inReview',
    author: users[5],
    contributors: caseContributors['case-3'],
    comments: caseComments['case-3'],
    tags: caseTags['case-3'],
    createdAt: '2024-12-25T10:00:00Z',
    updatedAt: '2024-12-25T16:00:00Z',
    views: 178,
    likes: 28,
    isUrgent: false,
  },
];

export default cases;
