import values from '@src/values';
import Storage from '@src/Storage';

type DemoRole = 'doctor' | 'admin';

type DemoEntry = { sandbox: string; token: string };

class DemoError extends Error {
  data: unknown;

  constructor(data: unknown) {
    super('Demo request failed');
    this.data = data;
  }
}

/** Demo endpoints skip `callAPI`, which expects a signed-in user. */
const demoRequest = async <T>(path: string, body: object): Promise<T> => {
  const sandbox = await Storage.getItem(Storage.keys.demoSandbox);
  const response = await fetch(`${values.apiUrl}/demo/${path}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(sandbox ? { 'X-Demo-Sandbox': sandbox } : {}),
    },
    body: JSON.stringify(body),
  });
  const data: unknown = await response.json().catch(() => null);
  if (!response.ok) {
    throw new DemoError(data);
  }
  return data as T;
};

const enter = async (role: DemoRole) => {
  const sandbox = await Storage.getItem(Storage.keys.demoSandbox);
  const entry = await demoRequest<DemoEntry>('enter/', { role, sandbox });
  await Storage.setItem(Storage.keys.demoSandbox, entry.sandbox);
  return entry;
};

/** Signs in as a seeded account, inside the sandbox this device already has. */
const enterDemo = async (role: DemoRole) => {
  const entry = await enter(role);
  await Storage.setItem(Storage.keys.authToken, entry.token);
};

/** Creating or recovering an account needs a sandbox but no signed-in user. */
const ensureSandbox = async () => {
  await enter('doctor');
};

const registerDemo = async (body: {
  username: string;
  email: string;
  password: string;
}) => {
  await ensureSandbox();
  return demoRequest<{ recoveryCode: string }>('register/', {
    ...body,
    password_confirm: body.password,
  });
};

const getRecoveryQuestion = async (username: string) => {
  await ensureSandbox();
  return demoRequest<{ question: string | null; hint: string | null }>(
    'recovery/question/',
    { username },
  );
};

const resetDemoPassword = (body: {
  username: string;
  secret: string;
  password: string;
}) => demoRequest<{ recoveryCode: string | null }>('recovery/reset/', body);

/** First readable message of an error payload, whatever field it sits under. */
const demoErrorMessage = (error: unknown): string | null => {
  if (!(error instanceof DemoError) || !error.data) return null;
  const first = Object.values(error.data as Record<string, unknown>)[0];
  const message: unknown = Array.isArray(first) ? first[0] : first;
  return typeof message === 'string' ? message : null;
};

export {
  enterDemo,
  ensureSandbox,
  registerDemo,
  getRecoveryQuestion,
  resetDemoPassword,
  demoErrorMessage,
};
export type { DemoRole };
