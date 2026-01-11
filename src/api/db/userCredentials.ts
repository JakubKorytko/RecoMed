import type { APITypes } from '@api';

const userCredentials: Record<string, APITypes.User.UserCredential[]> = {
  '1': ['MD', 'FACC', 'FSCAI'],
  '2': ['MD', 'PhD', 'FAAN'],
  '3': ['MD', 'FACP', 'FASCO'],
  '4': ['MD'],
  '5': ['MD', 'FACR'],
  '6': ['MD', 'FAAP'],
};

export default userCredentials;
