import React from "react";

export default class ErrorBoundary extends React.Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error("[ErrorBoundary]", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="mx-auto max-w-2xl p-4 my-6 rounded-xl border bg-white">
          <h2 className="text-lg font-bold text-red-600">Something broke, but we caught it.</h2>
          <p className="text-sm text-neutral-700 mt-1">
            Check the console for details.
          </p>
        </div>
      );
    }
    return this.props.children;
  }
}
