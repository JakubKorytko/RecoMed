import React from 'react';
import EmptyState from '@components/EmptyState';
import { useContent } from '@src/context/ContentContext';
import type { ErrorBoundaryProps } from './types';

function Fallback({ onRetry }: { onRetry: () => void }) {
  const { content } = useContent();

  return (
    <EmptyState
      icon="alert-circle-outline"
      title={content('common.crash.title')}
      description={content('common.crash.message')}
      actionLabel={content('common.retry')}
      onAction={onRetry}
    />
  );
}

// Sits around one screen: a boundary above a navigator would unmount it and lose the route.
class ErrorBoundary extends React.Component<
  ErrorBoundaryProps,
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  reset = () => {
    this.setState({ failed: false });
  };

  render() {
    if (this.state.failed) return <Fallback onRetry={this.reset} />;

    return this.props.children;
  }
}

export default ErrorBoundary;
