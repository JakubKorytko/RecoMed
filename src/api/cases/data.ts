// Mock Medical Cases
import mockUsers from "@api/user/data";
import {
  ChestXrayCardiomegaly,
  CtHeadStroke,
  EchoEf35,
  MriDiffusionStroke,
  SalmonColoredRash,
} from "@api/images/medical";
import type { MedicalCase } from "@src/types/case";

const mockCases: MedicalCase[] = [
  {
    id: "case-1",
    title: "Complex heart failure with multiple comorbidities",
    description:
      "A 67-year-old male patient presenting with progressive dyspnea, bilateral lower extremity edema, and reduced exercise tolerance over the past 3 weeks. History of hypertension, type 2 diabetes, and coronary artery disease with previous MI 5 years ago. Current medications include metoprolol, lisinopril, metformin, and aspirin.",
    patientAge: 67,
    patientGender: "male",
    symptoms: [
      "dyspnea",
      "bilateral edema",
      "fatigue",
      "orthopnea",
      "weight gain",
    ],
    diagnosis:
      "Decompensated heart failure with reduced ejection fraction (HFrEF)",
    currentMedications: [
      "Metoprolol 50mg BID",
      "Lisinopril 10mg daily",
      "Metformin 1000mg BID",
      "Aspirin 81mg daily",
    ],
    proposedTreatment:
      "Optimize GDMT with uptitration of beta-blocker and ACE inhibitor. Consider adding SGLT2 inhibitor given diabetes and heart failure benefit.",
    images: [
      {
        id: "img-1",
        url: ChestXrayCardiomegaly.uri,
        type: "xray",
        description:
          "Chest X-ray showing cardiomegaly and pulmonary congestion",
        uploadedAt: "2024-12-27T10:30:00Z",
      },
      {
        id: "img-2",
        url: EchoEf35.uri,
        type: "ultrasound",
        description: "Echocardiogram showing EF of 35%",
        uploadedAt: "2024-12-27T11:00:00Z",
      },
    ],
    status: "in_review",
    author: mockUsers[0],
    contributors: [mockUsers[1], mockUsers[4]],
    comments: [
      {
        id: "comment-1",
        author: mockUsers[1],
        content:
          "Have you considered sacubitril/valsartan instead of the ACE inhibitor? The PARADIGM-HF trial showed significant mortality benefit in HFrEF.",
        createdAt: "2024-12-27T14:30:00Z",
        likes: 12,
        isAcceptedAnswer: false,
      },
      {
        id: "comment-2",
        author: mockUsers[4],
        content:
          "The chest X-ray clearly shows cardiomegaly with cephalization of pulmonary vessels. Agree with the diagnosis.",
        createdAt: "2024-12-27T15:00:00Z",
        likes: 8,
        isAcceptedAnswer: true,
      },
    ],
    tags: ["cardiology", "heart-failure", "diabetes", "polypharmacy"],
    createdAt: "2024-12-27T09:00:00Z",
    updatedAt: "2024-12-27T15:00:00Z",
    views: 245,
    likes: 34,
    isUrgent: true,
  },
  {
    id: "case-2",
    title: "Atypical presentation of stroke in young adult",
    description:
      "A 32-year-old female presenting with sudden onset of left-sided weakness and speech difficulty. No significant past medical history. Denies drug use, oral contraceptive use. Family history notable for father with stroke at age 55.",
    patientAge: 32,
    patientGender: "female",
    symptoms: ["hemiparesis", "dysarthria", "facial droop", "headache"],
    diagnosis: "Acute ischemic stroke - MCA territory",
    currentMedications: [],
    proposedTreatment:
      "tPA administration within window, comprehensive stroke workup including cardiac monitoring and hypercoagulability panel.",
    images: [
      {
        id: "img-3",
        url: CtHeadStroke.uri,
        type: "ct",
        description:
          "CT head showing early ischemic changes in right MCA territory",
        uploadedAt: "2024-12-26T08:15:00Z",
      },
      {
        id: "img-4",
        url: MriDiffusionStroke.uri,
        type: "mri",
        description: "DWI MRI confirming acute infarct",
        uploadedAt: "2024-12-26T10:00:00Z",
      },
    ],
    status: "open",
    author: mockUsers[1],
    contributors: [mockUsers[0], mockUsers[4]],
    comments: [
      {
        id: "comment-3",
        author: mockUsers[0],
        content:
          "Given her young age, definitely worth getting TEE to rule out PFO with paradoxical embolism.",
        createdAt: "2024-12-26T12:00:00Z",
        likes: 15,
        isAcceptedAnswer: false,
      },
    ],
    tags: ["neurology", "stroke", "young-adult", "urgent"],
    createdAt: "2024-12-26T08:00:00Z",
    updatedAt: "2024-12-26T12:00:00Z",
    views: 512,
    likes: 67,
    isUrgent: true,
  },
  {
    id: "case-3",
    title: "Pediatric fever of unknown origin",
    description:
      "An 8-year-old boy with intermittent high fevers (up to 39.5°C) for the past 3 weeks. Associated with joint pain, rash on trunk, and fatigue. Initial workup including CBC, CMP, blood cultures has been unremarkable.",
    patientAge: 8,
    patientGender: "male",
    symptoms: ["fever", "arthralgia", "rash", "fatigue", "lymphadenopathy"],
    currentMedications: ["Ibuprofen PRN"],
    images: [
      {
        id: "img-5",
        url: SalmonColoredRash.uri,
        type: "photo",
        description: "Salmon-colored macular rash on trunk",
        uploadedAt: "2024-12-25T14:00:00Z",
      },
    ],
    status: "in_review",
    author: mockUsers[5],
    contributors: [mockUsers[2]],
    comments: [
      {
        id: "comment-4",
        author: mockUsers[2],
        content:
          "The quotidian fever pattern with salmon-colored rash is classic for systemic JIA. Would recommend ferritin and IL-18 levels.",
        createdAt: "2024-12-25T16:00:00Z",
        likes: 23,
        isAcceptedAnswer: true,
      },
    ],
    tags: ["pediatrics", "rheumatology", "fever", "autoimmune"],
    createdAt: "2024-12-25T10:00:00Z",
    updatedAt: "2024-12-25T16:00:00Z",
    views: 178,
    likes: 28,
    isUrgent: false,
  },
];

export default mockCases;
