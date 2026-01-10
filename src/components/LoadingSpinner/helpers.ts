const normalizeSize = (size: 'sm' | 'lg') => {
  switch (size) {
    case 'sm':
      return 'small';
    case 'lg':
      return 'large';
  }
};

export { normalizeSize };
