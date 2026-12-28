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
const demoRequest = async <T>(
  path: string,
  body: object,
  token?: string | null,
): Promise<T> => {
  const sandbox = await Storage.getItem(Storage.keys.demoSandbox);
  const language = await Storage.getItem(Storage.keys.language);
  const response = await fetch(`${values.apiUrl}/demo/${path}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Accept-Language': language ?? 'en',
      ...(sandbox ? { 'X-Demo-Sandbox': sandbox } : {}),
      ...(token ? { Authorization: `Token ${token}` } : {}),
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

const confirmRecoveryCode = (body: { username: string; secret: string }) =>
  demoRequest<null>('recovery/confirm/', body);

/** Replaces the signed-in user's unconfirmed code. */
const requestRecoveryCode = async () =>
  demoRequest<{ recoveryCode: string }>(
    'recovery/code/',
    {},
    await Storage.getItem(Storage.keys.authToken),
  );

const errorKeys = {
  demo_full: 'demo.full',
  demo_rate_limited: 'demo.rateLimited',
  demo_recovery_wrong: 'demo.recoveryWrong',
  demo_sandbox_missing: 'demo.sessionMissing',
  demo_too_many_attempts: 'demo.tooManyAttempts',
  ip_banned: 'demo.tooManyAttempts',
} as const;

type ErrorKey = (typeof errorKeys)[keyof typeof errorKeys];

/** Translates known error codes, else takes the first message of the payload, whatever its field. */
const demoErrorMessage = (
  error: unknown,
  content: (key: ErrorKey) => string,
): string | null => {
  if (!(error instanceof DemoError) || !error.data) return null;
  const { code } = error.data as { code?: string };
  if (code && code in errorKeys) {
    return content(errorKeys[code as keyof typeof errorKeys]);
  }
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
  confirmRecoveryCode,
  requestRecoveryCode,
  demoErrorMessage,
};
export type { DemoRole };
