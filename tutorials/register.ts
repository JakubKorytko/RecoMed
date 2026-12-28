// The app's content imports React Native and images, which plain Node cannot load.
import Module from 'module';

type Load = (request: string, ...rest: unknown[]) => unknown;

const internals = Module as unknown as { _load: Load };
const load = internals._load;

internals._load = function loadWithStubs(this: unknown, request, ...rest) {
  if (request === 'react-native') {
    const select = (options: Record<string, unknown>) =>
      options.web ?? options.default;
    return { Platform: { OS: 'web', select } };
  }
  return load.call(this, request, ...rest);
};

// Metro defines it, plain Node does not.
Object.assign(globalThis, { __DEV__: false });

require.extensions['.png'] = (module) => {
  module.exports = 0;
};
