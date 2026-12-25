import Storage from '@src/Storage';

const CREATE_ENDPOINTS =
  /\/(cases|discussions)\/$|\/(add_comment|add_reply|send_message|recommendations)\/$/;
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

const describeBody = (body: RequestInit['body']) => {
  if (!(body instanceof FormData)) {
    return typeof body === 'string' ? body : '';
  }
  const form = body as FormData & { getParts?: () => unknown };
  if (form.getParts) return JSON.stringify(form.getParts());
  return JSON.stringify(
    Array.from(form as unknown as Iterable<[string, unknown]>, (entry) =>
      entry[1] instanceof File
        ? [entry[0], entry[1].name, entry[1].size, entry[1].lastModified]
        : entry,
    ),
  );
};

const hash = (text: string) => {
  let value = 5381;
  for (let index = 0; index < text.length; index += 1) {
    value = (value * 33 + text.charCodeAt(index)) % 4294967296;
  }
  return `${value.toString(36)}-${text.length}`;
};

const newKey = () =>
  `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}${Math.random().toString(36).slice(2)}`;

// A refusal means nothing was created; any other failure leaves that unknown.
const isRefusal = (error: unknown) => {
  const { status } = error as { status?: number };
  return status !== undefined && status < 500 && status !== 409;
};

/** Repeats the key of a create whose outcome is unknown, so the server does not create it twice. */
async function withIdempotencyKey<T>(
  endpoint: string,
  options: RequestInit,
  send: Send<T>,
): Promise<T> {
  if (options.method !== 'POST' || !CREATE_ENDPOINTS.test(endpoint)) {
    return send(options);
  }
  const fingerprint = hash(endpoint + describeBody(options.body));
  // An identical request still running is a second message, not a retry.
  const isTwin = inFlight.has(fingerprint);
  inFlight.add(fingerprint);
  const pending = await loadPending();
  const key = (!isTwin && pending[fingerprint]) || newKey();
  if (!isTwin) {
    pending[fingerprint] = key;
    await savePending(pending);
  }

  const headers = new Headers(options.headers);
  headers.set('Idempotency-Key', key);
  let isSettled = false;
  try {
    const result = await send({ ...options, headers });
    isSettled = true;
    return result;
  } catch (error) {
    isSettled = isRefusal(error);
    throw error;
  } finally {
    if (!isTwin) {
      inFlight.delete(fingerprint);
      if (isSettled) {
        delete pending[fingerprint];
        await savePending(pending);
      }
    }
  }
}

export default withIdempotencyKey;
