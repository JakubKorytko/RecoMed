import { render } from '@testing-library/react-native';
import React from 'react';
import ImportantInfo from '.';

jest.mock('@expo/vector-icons', () => ({ Ionicons: () => null }));
jest.mock('@src/context/ContentContext', () => ({
  useContent: () => ({
    content: (key: string) => key,
    contentGroup: () => ({ title: 'warnings.title', message: 'warnings.msg' }),
  }),
}));
jest.mock('@src/context/ThemeContext', () => {
  const shade: unknown = new Proxy(() => '#000', {
    get: (_, key) => (key === Symbol.toPrimitive ? () => '#000' : shade),
  });
  return { useTheme: () => ({ colors: shade, isDark: false }) };
});

const checked = {
  interactions: [],
  nonInteractionWarnings: [],
  generalKnowledge: [],
  missingInteractionData: ['Ibuprofen'],
  notice: null,
};

it('shows the missing data note once a check has run', async () => {
  const screen = await render(<ImportantInfo results={checked} />);

  expect(screen.getByText('interactionChecker.missingData.title')).toBeTruthy();
});

it('hides result notes before any check', async () => {
  const screen = await render(<ImportantInfo results={null} />);

  expect(screen.queryByText('interactionChecker.missingData.title')).toBeNull();
  expect(screen.getByText('interactionChecker.disclaimer.title')).toBeTruthy();
});
