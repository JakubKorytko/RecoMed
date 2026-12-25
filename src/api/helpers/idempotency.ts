import Storage from '@src/Storage';

// POST requests that add a new record every time they reach the server.
const CREATE_ENDPOINTS = [
  /\/cases\/$/,
  /\/discussions\/$/,
  /\/add_comment\/$/,
  /\/add_reply\/$/,
  /\/send_message\/$/,
  /\/recommendations\/$/,
];
// The native secure store is meant for small values.
const MAX_PENDING = 10;

type Pending = Record<string, string>;
type Send<T> = (options: RequestInit) => Promise<T>;

const inFlight = new Set<string>();
let loaded: Promise<Pending> | null = null;

const loadPending = () => {
  loaded ??= Storage.getItem(Storage.keys.pendingCreates)
    .then((stored) => JSON.parse(stored ?? '{}') as Pending)
    .catch(() => ({}));
  return loaded;
};

const savePending = (pending: Pending) => {
  Object.keys(pending)
    .slice(0, -MAX_PENDING)
    .forEach((old) => delete pending[old]);
  return Storage.setItem(Storage.keys.pendingCreates, JSON.stringify(pending));
};

// A File serializes to {}, so it is told apart by name, size and date.
const describeEntry = ([name, value]: [string, unknown]) =>
  value instanceof File
    ? [name, value.name, value.size, value.lastModified]
    : [name, value];

// Text that is equal for two requests with the same content.
const describeBody = (body: RequestInit['body']) => {
  if (!(body instanceof FormData)) return typeof body === 'string' ? body : '';
  // React Native exposes getParts, while the web FormData is iterable.
  const form = body as FormData & { getParts?: () => unknown };
  if (form.getParts) return JSON.stringify(form.getParts());
  const entries = Array.from(form as unknown as Iterable<[string, unknown]>);
  return JSON.stringify(entries.map(describeEntry));
};

// djb2 fingerprint, so that request bodies are not kept in storage.
const hash = (text: string) => {
  let digest = 5381;
  for (let index = 0; index < text.length; index += 1) {
    digest = (digest * 33 + text.charCodeAt(index)) % 4294967296;
  }
  return `${digest.toString(36)}-${text.length}`;
};

const randomPart = () => Math.random().toString(36).slice(2);
const generateKey = () =>
  [Date.now().toString(36), randomPart(), randomPart()].join('-');

// A refusal means nothing was created; any other failure leaves that unknown.
const isRefusal = (error: unknown) => {
  const { status } = error as { status?: number };
  return status !== undefined && status < 500 && status !== 409;
};

const sendWithKey = <T>(options: RequestInit, key: string, send: Send<T>) => {
  const headers = new Headers(options.headers);
  headers.set('Idempotency-Key', key);
  return send({ ...options, headers });
};

// Keeps the key in storage until the outcome of the request is known.
const sendRemembered = async <T>(
  fingerprint: string,
  options: RequestInit,
  send: Send<T>,
) => {
  const pending = await loadPending();
  const key = pending[fingerprint] ?? generateKey();
  pending[fingerprint] = key;
  await savePending(pending);
  const forget = () => {
    delete pending[fingerprint];
    return savePending(pending);
  };

  try {
    const result = await sendWithKey(options, key, send);
    await forget();
    return result;
  } catch (error) {
    if (isRefusal(error)) await forget();
    throw error;
  }
};

/** Repeats the key of a create whose outcome is unknown, so the server does not create it twice. */
async function withIdempotencyKey<T>(
  endpoint: string,
  options: RequestInit,
  send: Send<T>,
): Promise<T> {
  const isCreate =
    options.method === 'POST' &&
    CREATE_ENDPOINTS.some((pattern) => pattern.test(endpoint));
  if (!isCreate) return send(options);

  const fingerprint = hash(endpoint + describeBody(options.body));
  // An identical request still running is a second message, not a retry.
  if (inFlight.has(fingerprint)) {
    return sendWithKey(options, generateKey(), send);
  }
  inFlight.add(fingerprint);
  try {
    return await sendRemembered(fingerprint, options, send);
  } finally {
    inFlight.delete(fingerprint);
  }
}

export default withIdempotencyKey;
