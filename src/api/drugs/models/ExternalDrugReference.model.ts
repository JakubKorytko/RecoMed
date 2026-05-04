interface ExternalDrugReference {
  externalId: string;
  name: string;
  source: string;
  leafletUrl?: string | null;
}

export default ExternalDrugReference;
