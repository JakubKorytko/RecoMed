import type { APITypes } from '@api';

const drugInteractions: Record<string, APITypes.Drugs.DrugInteraction[]> = {
  'drug-1': [
    {
      drugId: 'drug-15',
      drugName: 'Insulin',
      severity: 'moderate',
      description:
        'Increased risk of hypoglycemia. Consider reducing insulin dose.',
    },
  ],
  'drug-2': [
    {
      drugId: 'drug-3',
      drugName: 'Lisinopril',
      severity: 'severe',
      description:
        'Do not use concomitantly. Requires 36-hour washout period from ACE inhibitor.',
    },
  ],
  'drug-3': [
    {
      drugId: 'drug-2',
      drugName: 'Sacubitril/Valsartan',
      severity: 'severe',
      description: 'Requires 36-hour washout before switching.',
    },
  ],
  'drug-4': [
    {
      drugId: 'drug-26',
      drugName: 'Clarithromycin',
      severity: 'moderate',
      description: 'Increased statin levels. Consider dose reduction.',
    },
  ],
  'drug-5': [],
  'drug-6': [],
  'drug-7': [],
  'drug-8': [
    {
      drugId: 'drug-4',
      drugName: 'Atorvastatin',
      severity: 'moderate',
      description: 'May increase statin levels.',
    },
  ],
  'drug-9': [],
  'drug-10': [],
  'drug-11': [
    {
      drugId: 'drug-3',
      drugName: 'Lisinopril',
      severity: 'moderate',
      description:
        'May reduce antihypertensive effect and increase renal risk.',
    },
  ],
  'drug-12': [],
  'drug-13': [
    {
      drugId: 'drug-18',
      drugName: 'Sertraline',
      severity: 'severe',
      description: 'Risk of serotonin syndrome.',
    },
  ],
  'drug-14': [],
  'drug-15': [
    {
      drugId: 'drug-1',
      drugName: 'Empagliflozin',
      severity: 'moderate',
      description: 'May need to reduce insulin dose.',
    },
  ],
  'drug-16': [],
  'drug-17': [
    {
      drugId: 'drug-13',
      drugName: 'Tramadol',
      severity: 'severe',
      description: 'Risk of serotonin syndrome.',
    },
  ],
  'drug-18': [],
  'drug-19': [],
  'drug-20': [],
  'drug-21': [],
  'drug-22': [],
  'drug-23': [],
  'drug-24': [
    {
      drugId: 'drug-11',
      drugName: 'Ibuprofen',
      severity: 'severe',
      description: 'Increased bleeding risk. Avoid concomitant use.',
    },
  ],
  'drug-25': [],
  'drug-26': [],
};

export default drugInteractions;
