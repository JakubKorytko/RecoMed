import Storage from '@src/Storage';
import { isDemo } from '@src/utils/featureFlags';

/** The demo API finds a visitor's database by a `sandbox.key` token, but login returns only the key. */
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
