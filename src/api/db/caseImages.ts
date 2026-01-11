import {
  ChestXrayCardiomegaly,
  EchoEf35,
  CtHeadStroke,
  MriDiffusionStroke,
  SalmonColoredRash,
} from '@api/db/images/medical';
import type { APITypes } from '@api';

const caseImages: Record<string, APITypes.Cases.CaseImage[]> = {
  'case-1': [
    {
      id: 'img-1',
      url: ChestXrayCardiomegaly.uri,
      type: 'xray',
      description: 'Chest X-ray showing cardiomegaly and pulmonary congestion',
      uploadedAt: '2024-12-27T10:30:00Z',
    },
    {
      id: 'img-2',
      url: EchoEf35.uri,
      type: 'ultrasound',
      description: 'Echocardiogram showing EF of 35%',
      uploadedAt: '2024-12-27T11:00:00Z',
    },
  ],
  'case-2': [
    {
      id: 'img-3',
      url: CtHeadStroke.uri,
      type: 'ct',
      description:
        'CT head showing early ischemic changes in right MCA territory',
      uploadedAt: '2024-12-26T08:15:00Z',
    },
    {
      id: 'img-4',
      url: MriDiffusionStroke.uri,
      type: 'mri',
      description: 'DWI MRI confirming acute infarct',
      uploadedAt: '2024-12-26T10:00:00Z',
    },
  ],
  'case-3': [
    {
      id: 'img-5',
      url: SalmonColoredRash.uri,
      type: 'photo',
      description: 'Salmon-colored macular rash on trunk',
      uploadedAt: '2024-12-25T14:00:00Z',
    },
  ],
};

export default caseImages;
