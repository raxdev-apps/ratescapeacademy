import React from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error?.message || 'Unexpected error',
    };
  }

  componentDidCatch(error: Error) {
    console.error('Ratescape Academy boundary caught:', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-[#F4EFE4] p-6 text-[#161A17] dark:bg-[#0E1311] dark:text-[#F2EFE7]">
          <div className="surface-card max-w-md rounded-2xl p-6 text-center">
            <AlertTriangle className="mx-auto h-10 w-10 text-[#E8700E]" />
            <h1 className="mt-3 font-display text-xl font-bold">
              Prišlo je do nepričakovane napake
            </h1>
            <p className="mt-2 text-sm text-[#5B625D] dark:text-[#A2ACA6]">
              Osvežite stran za nadaljevanje. Vaši podatki ostanejo varno shranjeni.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#14875B] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0F6E49]"
            >
              <RotateCcw className="h-4 w-4" />
              Osveži stran
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
