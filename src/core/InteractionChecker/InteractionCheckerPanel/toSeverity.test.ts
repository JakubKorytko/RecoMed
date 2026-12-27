import toSeverity from './toSeverity';

it('keeps a known severity', () => {
  expect(toSeverity('severe')).toBe('severe');
});

it('reads an unknown severity as uncertain', () => {
  expect(toSeverity('critical')).toBe('uncertain');
});
