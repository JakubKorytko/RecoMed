import { render, waitFor } from '@testing-library/react-native';
import React from 'react';
import { APIStatus, Unauthorized } from '@api';
import AuthGate from '.';

const mockRouter = {
  replace: jest.fn(),
  canDismiss: () => false,
  dismissAll: jest.fn(),
};
const mockStore = new Map<string, string>();
let mockPathname = '/';
let mockUser: object | null = null;
let mockStatus: unknown = 'idle';
const mockRefresh = jest.fn(() => Promise.resolve());

jest.mock('expo-router', () => ({ usePathname: () => mockPathname }));
jest.mock('@navigation', () => ({ useAppRouter: () => mockRouter }));
jest.mock('@src/context/ThemeContext', () => ({
  useTheme: () => ({
    colors: { background: { primary: '#000' }, primary: { 500: '#0a0' } },
  }),
}));
jest.mock('@src/context/DataBankContext', () => ({
  useDataBank: () => ({
    currentUser: mockUser,
    currentUserStatus: mockStatus,
    refreshCurrentUser: mockRefresh,
  }),
}));
jest.mock('@src/Storage', () => ({
  __esModule: true,
  default: {
    keys: { authToken: 'authToken' },
    getItem: (key: string) => Promise.resolve(mockStore.get(key) ?? null),
    removeItem: (key: string) => {
      mockStore.delete(key);
      return Promise.resolve();
    },
  },
}));

beforeEach(() => {
  mockRouter.replace.mockClear();
  mockRefresh.mockClear();
  mockStore.clear();
  mockPathname = '/';
  mockUser = null;
  mockStatus = APIStatus.idle;
});

it('sends a visitor without a token to the login screen', async () => {
  await render(<AuthGate />);

  await waitFor(() =>
    expect(mockRouter.replace).toHaveBeenCalledWith('/auth/login'),
  );
});

it('moves a signed-in user off the login screen', async () => {
  mockStore.set('authToken', 'key');
  mockPathname = '/auth/login';
  mockUser = { isProfileComplete: true };
  mockStatus = APIStatus.success;

  await render(<AuthGate />);

  await waitFor(() =>
    expect(mockRouter.replace).toHaveBeenCalledWith('/(tabs)'),
  );
});

it('drops the token when the API rejects it', async () => {
  const register = jest.spyOn(Unauthorized, 'setUnauthorizedHandler');
  mockStore.set('authToken', 'key');
  mockUser = { isProfileComplete: true };
  mockStatus = APIStatus.success;

  await render(<AuthGate />);
  register.mock.calls[0][0]?.();

  await waitFor(() => expect(mockStore.has('authToken')).toBe(false));
  expect(mockRouter.replace).toHaveBeenCalledWith('/auth/login');
});

it('retries once before dropping a token that cannot load the user', async () => {
  mockStore.set('authToken', 'key');
  mockStatus = APIStatus.failed;

  await render(<AuthGate />);

  await waitFor(() => expect(mockStore.has('authToken')).toBe(false));
  expect(mockRefresh).toHaveBeenCalledTimes(1);
  expect(mockRouter.replace).toHaveBeenCalledWith('/auth/login');
});
