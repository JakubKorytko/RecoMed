import { devSettings } from '@src/context/DevSettings';
import values from '@src/values';
import availableAPIs from '@api/endpoints';
import APISessionCache from '@api/cache';
import { APIRequestError, isReadCall } from '@api/helpers/bindRoutes';
import APIStatus from '@api/APIStatus';
import AuthSession from '@api/helpers/authSession';
import Storage from '@src/Storage';
import isDeployedEnvironment from '@src/utils/deployment';
import Unauthorized from '@api/authUnauthorized';
import isNetworkError from '@api/helpers/isNetworkError';
import {
  buildCallAPIKey,
  dedupeCallAPI,
  forgetDedupedCalls,
  forgetDedupedReads,
} from './dedupe';
import type { Split } from 'type-fest';
import type { API, APIMethods, Middleware } from '@api/types/internal.types';
import type { APIResult, APIValue } from '@api/types/apiTypes';

const getNavigator = () => {
  if (typeof globalThis === 'undefined') return undefined;
  return (globalThis as { navigator?: { onLine?: boolean } }).navigator;
};

const isOffline = () => {
  if (devSettings.store.forcedOffline) return true;
  const navigatorRef = getNavigator();
  if (!navigatorRef) return false;
  if (!('onLine' in navigatorRef)) return false;
  return navigatorRef.onLine === false;
};

const splitAPIMethod = <const T extends keyof APIMethods>(apiMethod: T) => {
  return apiMethod.split('$') as Split<T, '$', { strictLiteralChecks: true }>;
};

const getMethod = <const T extends keyof APIMethods>(apiMethod: T) => {
  const [apiName, methodName] = splitAPIMethod(apiMethod);

  const api = availableAPIs[apiName];
  const name = `$${methodName}`;

  if (!(name in api)) {
    throw new Error(`API ${apiName} does not have method ${methodName}`);
  }

  const typedName = name as keyof typeof api;

  /* eslint-disable no-restricted-syntax -- Mirrors generated APIMethods[T] return; cannot name one concrete type. */
  return api[typedName] as (
    params: Parameters<APIMethods[T]>[0],
    options?: RequestInit,
  ) => ReturnType<APIMethods[T]>;
  /* eslint-enable no-restricted-syntax */
};

const getOptions = <const T extends keyof APIMethods>(
  apiMethod: T,
): {
  middlewares: Middleware[];
  options: RequestInit;
} => {
  const [apiName, methodName] = splitAPIMethod(apiMethod);

  const api: API = availableAPIs[apiName];

  const staticOptionsKey = `opt$${methodName}` as const;

  if (staticOptionsKey in api) {
    const options = { ...api[staticOptionsKey] };

    const { middlewares = [] } = options;

    delete options.middlewares;

    return { middlewares, options };
  }

  return {
    middlewares: [],
    options: {},
  };
};

const requiresAuthToken = (middlewares: Middleware[]) =>
  middlewares.includes('AuthMiddleware');

const withRequestHeaders = (
  options: RequestInit,
  token: string | null,
  language: string | null,
): RequestInit => {
  const headers = new Headers(options.headers);
  // The API words its errors in this language.
  headers.set('Accept-Language', language ?? 'en');
  if (token) headers.set('Authorization', `Token ${token}`);
  return { ...options, headers };
};

// Request bodies can carry passwords, so they stay out of the logs.
const withoutBody = (params: unknown) =>
  params && typeof params === 'object' && 'body' in params
    ? { ...params, body: '[redacted]' }
    : params;

const executeCallAPI = async <const T extends keyof APIMethods>(
  api: T,
  params: Parameters<APIMethods[T]>[0],
): Promise<APIResult<T>> => {
  if (isOffline()) {
    return {
      value: null as APIValue<T>,
      status: APIStatus.offline,
      error: null,
    };
  }

  const { middlewares, options } = getOptions(api);
  const needsAuth = requiresAuthToken(middlewares);
  const token = needsAuth
    ? await Storage.getItem(Storage.keys.authToken)
    : null;

  try {
    if (needsAuth && !token) {
      return {
        value: null as APIValue<T>,
        status: APIStatus.failed,
        error: 'Authentication required',
      };
    }

    const language = await Storage.getItem(Storage.keys.language);
    const fetchOptions = withRequestHeaders(options, token, language);

    if (!isDeployedEnvironment()) {
      console.log(
        `Calling API ${api} with params`,
        withoutBody(params),
        'along with middlewares',
        middlewares,
        'on url',
        values.apiUrl,
      );
    }

    const value = await getMethod(api)(params, fetchOptions);
    return { value, status: APIStatus.success, error: null };
  } catch (error) {
    if (!isDeployedEnvironment()) {
      // console.error opens a full screen overlay, so it is left to development builds and server faults.
      const isRefused = error instanceof APIRequestError && error.status < 500;
      const log = isRefused || !__DEV__ ? console.log : console.error;
      log(
        `Error loading data for call ${api} with params`,
        withoutBody(params),
        error,
      );
    }

    if (error instanceof APIRequestError) {
      if (error.status === 401 && needsAuth && token) {
        await AuthSession.clearAuthToken();
        APISessionCache.clearSessionCache();
        Unauthorized.notifyUnauthorized();
      }

      return {
        value: null as APIValue<T>,
        status: error.status >= 500 ? APIStatus.fatal : APIStatus.failed,
        error: error.data ?? error.message,
      };
    }

    if (isOffline()) {
      return {
        value: null as APIValue<T>,
        status: APIStatus.offline,
        error: null,
      };
    }

    if (isNetworkError(error)) {
      return {
        value: null as APIValue<T>,
        status: APIStatus.fatal,
        error: error instanceof Error ? error.message : null,
      };
    }

    return {
      value: null as APIValue<T>,
      status: APIStatus.failed,
      error: error instanceof Error ? error.message : null,
    };
  }
};

/** Each websocket needs its own one-time ticket; deduping would reuse an already-consumed ticket. */
const CALL_API_NO_DEDUPE = new Set<keyof APIMethods>([
  'user$createWebSocketTicket',
]);

/** Toggles share an in-flight request only, so the next press after it is sent. */
const TOGGLE_CALLS = new Set<keyof APIMethods>([
  'cases$likeCase',
  'cases$likeComment',
  'discussions$likeDiscussion',
  'discussions$likeReply',
  'messages$muteNotifications',
  'user$toggleFollow',
]);

const callAPI = async <const T extends keyof APIMethods>(
  api: T,
  params: Parameters<APIMethods[T]>[0],
): Promise<APIResult<T>> => {
  if (CALL_API_NO_DEDUPE.has(api)) {
    return executeCallAPI(api, params);
  }

  const { options } = getOptions(api);
  const dedupeKey = buildCallAPIKey(api, params, options);

  const isRead = isReadCall(getMethod(api));
  const result = await dedupeCallAPI(
    dedupeKey,
    () => executeCallAPI(api, params),
    isRead,
  );
  if (TOGGLE_CALLS.has(api)) {
    forgetDedupedCalls(api);
  }
  if (!isRead) forgetDedupedReads();

  if (result.status === APIStatus.success) {
    APISessionCache.setSessionCacheEntry(
      APISessionCache.buildSessionCacheKey(api, params),
      result.value,
      result.status,
    );
  }

  return result;
};

export default callAPI;
