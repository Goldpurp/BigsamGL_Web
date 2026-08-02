import React from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';

interface State {
  hasError: boolean;
}

export class AppErrorBoundary extends React.Component<React.PropsWithChildren, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <main className="min-h-screen grid place-items-center bg-bg-app px-5 text-center">
        <div className="surface-card max-w-lg p-8 sm:p-10">
          <AlertTriangle className="mx-auto mb-5 h-9 w-9 text-amber-300" aria-hidden="true" />
          <h1 className="text-2xl font-bold">We could not load this screen.</h1>
          <p className="mt-3 text-text-secondary">
            Your information is safe. Refresh the page and try again.
          </p>
          <button className="button-primary mt-7 w-full" onClick={() => window.location.reload()}>
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            Refresh page
          </button>
        </div>
      </main>
    );
  }
}
