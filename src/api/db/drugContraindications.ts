const drugContraindications: Record<string, string[]> = {
  'drug-1': [
    'Severe renal impairment (eGFR <20)',
    'Dialysis',
    'Type 1 diabetes',
    'Diabetic ketoacidosis',
  ],
  'drug-2': [
    'Pregnancy',
    'History of angioedema',
    'Concomitant ACE inhibitor use',
    'Severe hepatic impairment',
  ],
  'drug-3': [
    'Pregnancy',
    'Angioedema history',
    'Bilateral renal artery stenosis',
  ],
  'drug-4': ['Active liver disease', 'Pregnancy', 'Breastfeeding'],
  'drug-5': [
    'Severe bradycardia',
    'Heart block',
    'Cardiogenic shock',
    'Decompensated heart failure',
  ],
  'drug-6': ['Severe hypotension', 'Cardiogenic shock'],
  'drug-7': ['Penicillin allergy', 'Infectious mononucleosis'],
  'drug-8': [
    'Macrolide allergy',
    'History of cholestatic jaundice with azithromycin',
  ],
  'drug-9': ['Quinolone allergy', 'Myasthenia gravis', 'Tendon disorders'],
  'drug-10': ['Pregnancy', 'Children under 8', 'Tetracycline allergy'],
  'drug-11': [
    'Active GI bleeding',
    'Severe renal impairment',
    'Third trimester pregnancy',
  ],
  'drug-12': ['Severe hepatic impairment', 'Active alcoholism'],
  'drug-13': [
    'Seizure disorder',
    'MAO inhibitor use',
    'Respiratory depression',
  ],
  'drug-14': [
    'Severe renal impairment (eGFR <30)',
    'Acute metabolic acidosis',
    'Contrast procedures',
  ],
  'drug-15': ['Hypoglycemia', 'Insulin allergy'],
  'drug-16': [
    'Type 1 diabetes',
    'Diabetic ketoacidosis',
    'Sulfonamide allergy',
  ],
  'drug-17': ['MAO inhibitor use', 'QT prolongation', 'Pimozide use'],
  'drug-18': ['MAO inhibitor use', 'Pimozide use'],
  'drug-19': ['Acute narrow-angle glaucoma', 'Respiratory depression'],
  'drug-20': ['Hypersensitivity to albuterol'],
  'drug-21': ['Hypersensitivity to montelukast'],
  'drug-22': [
    'Primary treatment of acute bronchospasm',
    'Severe milk protein allergy',
  ],
  'drug-23': ['Hypersensitivity to PPIs'],
  'drug-24': ['Active bleeding', 'Pregnancy', 'Severe hypertension'],
  'drug-25': ['Hypersensitivity to gabapentin'],
  'drug-26': ['Hypersensitivity to clarithromycin'],
};

export default drugContraindications;
