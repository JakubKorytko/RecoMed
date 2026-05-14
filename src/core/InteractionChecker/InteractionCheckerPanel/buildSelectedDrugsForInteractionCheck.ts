import type { APITypes } from '@api';

function buildSelectedDrugsForInteractionCheck(
  selectedDrugs: APITypes.Drugs.DrugInfo[],
) {
  return selectedDrugs.map((drug) => ({
    provider: drug.source || (drug.setId ? 'dailymed' : 'local'),
    externalId: drug.externalId || drug.setId || String(drug.id),
    setId: drug.setId || drug.externalId || String(drug.id),
    name: drug.name,
    title: drug.title || drug.name,
    detailUrl: drug.detailUrl || undefined,
    leafletUrl: drug.leafletUrl || undefined,
    genericName: drug.genericName,
    manufacturer: drug.manufacturer,
    dosageForm: drug.dosageForm,
    publishedDate: drug.publishedDate,
    nameType: drug.nameType,
    indications: drug.indications,
    contraindications: drug.contraindications,
    sideEffects: drug.sideEffects,
    interactions: drug.interactions,
    labelSummary:
      drug.labelSummary && typeof drug.labelSummary === 'object'
        ? {
            ...drug.labelSummary,
          }
        : undefined,
  }));
}

export default buildSelectedDrugsForInteractionCheck;
