import { fireEvent, render, waitFor } from '@testing-library/react-native';
import React from 'react';
import DemoButtons from './DemoButtons';
import { enterDemo } from './session';

const mockRouter = { replace: jest.fn() };

jest.mock('expo-router', () => ({ useLocalSearchParams: () => ({}) }));
jest.mock('@navigation', () => ({ useAppRouter: () => mockRouter }));
jest.mock('@src/context/ContentContext', () => ({
  useContent: () => ({ content: (key: string) => key }),
}));
jest.mock('@src/context/ThemeContext', () => ({
  useTheme: () => ({
    colors: {
      primary: { 500: '#10b981' },
      text: {},
      border: { default: '#333' },
      background: { card: '#111' },
      error: '#f00',
    },
  }),
}));
jest.mock('@src/context/DataBankContext', () => ({
  useDataBank: () => ({ refreshCurrentUser: () => Promise.resolve() }),
}));
jest.mock('./session', () => ({
  enterDemo: jest.fn(),
  demoErrorMessage: () => null,
}));

it('signs in as the chosen role and opens the app', async () => {
  jest.mocked(enterDemo).mockResolvedValue(undefined);
  const screen = await render(<DemoButtons />);

  await fireEvent.press(screen.getByText('demo.enterAsAdmin'));

  await waitFor(() =>
    expect(mockRouter.replace).toHaveBeenCalledWith('/(tabs)'),
  );
  expect(enterDemo).toHaveBeenCalledWith('admin');
});

it('shows an error when the demo cannot be entered', async () => {
  jest.mocked(enterDemo).mockRejectedValue(new Error('offline'));
  const screen = await render(<DemoButtons />);

  await fireEvent.press(screen.getByText('demo.enterAsDoctor'));

  await waitFor(() => expect(screen.getByText('demo.failed')).toBeTruthy());
});
