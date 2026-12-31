import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

const STORAGE_KEYS = [
  'lets-eat-it:cart:v1',
  'lets-eat-it:orders:v1',
  'lets-eat-it:coupon:v1',
  'lets-eat-it:note:v1',
];

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = {
      hasError: false,
      errorMessage: '',
    };
  }

  static getDerivedStateFromError(error: unknown): ErrorBoundaryState {
    const message =
      error instanceof Error
        ? error.message
        : typeof error === 'string'
        ? error
        : 'An unexpected error occurred while displaying this page.';
    return {
      hasError: true,
      errorMessage: message,
    };
  }

  componentDidCatch(error: unknown, errorInfo: React.ErrorInfo): void {
    console.error('Lets Eat It encountered a rendering error:', error, errorInfo);
  }

  handleReload = (): void => {
    window.location.reload();
  };

  handleResetDataAndReload = (): void => {
    try {
      for (const key of STORAGE_KEYS) {
        window.localStorage.removeItem(key);
      }
    } catch {
      // Ignore storage access errors
    }
    window.location.hash = '#/';
    window.location.reload();
  };

  render(): React.ReactNode {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FAF8F4] px-4 py-12 text-[#1F1D1B]">
        <div className="w-full max-w-lg rounded-2xl border border-[#E5DFD5] bg-white p-8 shadow-soft">
          <p className="text-xs font-medium tracking-wide text-[#C24E1E]">Lets Eat It</p>
          <h1 className="mt-2 font-display text-3xl font-medium tracking-tight text-[#1F1D1B]">
            Something went wrong
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#5C5750]">
            The page ran into an unexpected error and could not finish loading. You can try
            reloading, or reset your saved browser cart and order data if it is outdated.
          </p>

          {this.state.errorMessage && (
            <p className="mt-4 rounded-lg border border-[#ECE6DC] bg-[#FAF8F4] px-3.5 py-2.5 text-xs text-[#766F66] break-words">
              {this.state.errorMessage}
            </p>
          )}

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={this.handleReload}
              className="rounded-lg bg-[#C24E1E] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#A63F15]"
            >
              Reload page
            </button>
            <button
              type="button"
              onClick={this.handleResetDataAndReload}
              className="rounded-lg border border-[#D4CBBD] bg-white px-5 py-2.5 text-sm font-medium text-[#1F1D1B] transition-colors hover:bg-[#F2EEE7]"
            >
              Reset saved data &amp; reload
            </button>
            <a
              href="#/"
              onClick={() => this.setState({ hasError: false, errorMessage: '' })}
              className="inline-flex items-center px-3 py-2.5 text-sm font-medium text-[#5C5750] hover:text-[#C24E1E]"
            >
              Go to Home
            </a>
          </div>
        </div>
      </div>
    );
  }
}
