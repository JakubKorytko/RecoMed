import type { LoadingSpinnerSize } from './types';

const normalizeSize = (size: LoadingSpinnerSize) => {
  switch (size) {
    case 'sm':
      return 'small';
    case 'lg':
      return 'large';
  }
};

export { normalizeSize };
