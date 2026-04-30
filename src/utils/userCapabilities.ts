/**
 * Role checks aligned with backend `recomed.permissions` (doctor roles + admin can create cases).
 */
function canCreateMedicalCase(role: string | undefined | null): boolean {
  if (!role) return false;
  return (
    role === 'physician' ||
    role === 'specialist' ||
    role === 'resident' ||
    role === 'admin'
  );
}

export default canCreateMedicalCase;
