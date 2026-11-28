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
    return { hasError: true, message: error.message || 'Unexpected UI error' };
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="main-content" id="main-content" tabIndex={-1}>
          <section className="card state-panel" role="alert">
            <h1>GreenDash — Runtime Recovery</h1>
            <p className="page-subtitle">{this.state.message}</p>
            <button
              type="button"
              className="btn-primary"
              onClick={() => this.setState({ hasError: false, message: '' })}
            >
              Reload View
            </button>
          </section>
        </main>
      );
    }

    return this.props.children;
  }
}
