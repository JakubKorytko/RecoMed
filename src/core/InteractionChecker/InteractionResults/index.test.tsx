import { render } from '@testing-library/react-native';
import React from 'react';
import InteractionResults from '.';

jest.mock('@expo/vector-icons', () => ({ Ionicons: () => null }));
jest.mock('@src/context/ContentContext', () => ({
  useContent: () => ({
    content: (key: string) => key,
    contentGroup: () => ({}),
  }),
}));
jest.mock('@src/context/ThemeContext', () => {
  const shade: unknown = new Proxy(() => '#000', {
    get: (_, key) => (key === Symbol.toPrimitive ? () => '#000' : shade),
  });
  return { useTheme: () => ({ colors: shade, isDark: false }) };
});

const results = (missingInteractionData: string[]) =>
  render(
    <InteractionResults
      interactions={[]}
      nonInteractionWarnings={[]}
      generalKnowledge={[]}
      missingInteractionData={missingInteractionData}
    />,
  );

it('says no interactions were found when the data is complete', async () => {
  const screen = await results([]);

  expect(
    screen.getByText('interactionChecker.noInteractionsFound.title'),
  ).toBeTruthy();
});

it('never calls a check with missing data clean', async () => {
  const screen = await results(['Ibuprofen']);

  expect(
    screen.queryByText('interactionChecker.noInteractionsFound.title'),
  ).toBeNull();
});

it('counts an interaction of uncertain severity', async () => {
  const screen = await render(
    <InteractionResults
      interactions={[
        {
          drug1: { externalId: 'a', name: 'Carvedilol', source: 'ai' },
          drug2: { externalId: 'b', name: 'Simvastatin', source: 'ai' },
          severity: 'uncertain',
          description: '',
          recommendation: '',
        },
      ]}
      nonInteractionWarnings={[]}
      generalKnowledge={[]}
      missingInteractionData={[]}
    />,
  );

  expect(
    screen.getByText('INTERACTIONCHECKER.SEVERITY.UNCERTAIN'),
  ).toBeTruthy();
});
