import { Component } from "react";

class AppErrorBoundary extends Component {
  state = {
    hasError: false,
  };

  static getDerivedStateFromError() {
    return {
      hasError: true,
    };
  }

  componentDidCatch(error, errorInfo) {
    console.error("HireFlow encountered a rendering error.", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <main
          role="alert"
          className="grid min-h-[70vh] place-content-center gap-4 px-5 py-12 text-center"
        >
          <div>
            <h1 className="text-2xl font-semibold text-slate-950">
              Something went wrong
            </h1>
            <p className="mt-2 max-w-md text-sm leading-6 text-slate-600">
              HireFlow could not display this page. Reload the app to try again.
            </p>
          </div>

          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mx-auto inline-flex min-h-10 items-center justify-center rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
          >
            Reload HireFlow
          </button>
        </main>
      );
    }

    return this.props.children;
  }
}

export default AppErrorBoundary;
