type LoadingSpinnerSize = 'sm' | 'lg';

interface LoadingSpinnerProps {
  message?: string;
  fullScreen?: boolean;
  size?: LoadingSpinnerSize;
}

export type { LoadingSpinnerProps, LoadingSpinnerSize };
