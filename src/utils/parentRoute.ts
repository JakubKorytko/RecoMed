import type { Href } from 'expo-router';

const PARENT_ROUTES: [prefix: string, parent: Href][] = [
  ['/case/', '/(tabs)/cases'],
  ['/discussion/', '/(tabs)/community'],
  ['/physicians', '/(tabs)/community'],
  ['/messages/', '/(tabs)/messages'],
  ['/settings/', '/(tabs)/profile'],
  ['/support/', '/(tabs)/profile'],
  ['/admin/', '/(tabs)/profile'],
];

// Where back leads when a screen was opened directly and there is no history.
function parentRoute(pathname: string): Href {
  const match = PARENT_ROUTES.find(([prefix]) => pathname.startsWith(prefix));
  return match ? match[1] : '/(tabs)';
}

export default parentRoute;
