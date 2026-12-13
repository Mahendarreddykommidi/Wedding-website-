import React from 'react';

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
    return { hasError: true, message: error.message };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#FAF7F2] flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-white border border-[#B68A2D]/35 rounded-2xl p-8 text-center shadow-sm">
            <h2 className="font-display-en text-2xl font-semibold text-[#6B1D2F] mb-3">
              Something went wrong · ఏదో లోపం జరిగింది
            </h2>
            <p className="text-sm text-[#61524B] mb-6">
              Please refresh the page to continue celebrating with us.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-5 py-2.5 rounded-lg bg-[#6B1D2F] text-white text-sm font-medium hover:bg-[#4E1220] transition-colors"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
