import Storage from '@src/Storage';
import { isDemo } from '@src/utils/featureFlags';

/** A demo token names its sandbox, which the login endpoint leaves out. */
const withSandbox = async (token: string) => {
  if (!isDemo() || token.includes('.')) return token;
  const sandbox = await Storage.getItem(Storage.keys.demoSandbox);
  return sandbox ? `${sandbox}.${token}` : token;
};

const persistAuthToken = async (token: string) => {
  await Storage.setItem(Storage.keys.authToken, await withSandbox(token));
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
