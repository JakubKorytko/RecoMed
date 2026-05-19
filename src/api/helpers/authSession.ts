import Storage from '@src/Storage';

const persistAuthToken = async (token: string) => {
  await Storage.setItem(Storage.keys.authToken, token);
};

const clearAuthToken = async () => {
  await Storage.removeItem(Storage.keys.authToken);
};

const getAuthToken = async () => Storage.getItem(Storage.keys.authToken);

const AuthSession = {
  clearAuthToken,
  getAuthToken,
  persistAuthToken,
};

export default AuthSession;
