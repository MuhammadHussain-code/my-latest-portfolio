import { Component, Suspense, lazy, type ReactNode } from "react";

const Spline = lazy(() => import("@splinetool/react-spline"));

interface SplineSceneProps {
  scene: string;
  className?: string;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class SplineErrorBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }

    return this.props.children;
  }
}

function SplineFallback() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-slate-900/70 px-6 text-center">
      <span className="loader" aria-hidden="true" />
      <p className="text-sm text-slate-300">Loading interactive 3D scene...</p>
    </div>
  );
}

function SplineError() {
  return (
    <div className="flex h-full w-full items-center justify-center bg-slate-900/70 px-6 text-center">
      <p className="max-w-sm text-sm text-slate-300">
        3D preview is unavailable right now. You can still browse projects and contact details below.
      </p>
    </div>
  );
}

export function SplineScene({ scene, className }: SplineSceneProps) {
  return (
    <SplineErrorBoundary fallback={<SplineError />}>
      <Suspense fallback={<SplineFallback />}>
        <Spline scene={scene} className={className} />
      </Suspense>
    </SplineErrorBoundary>
  );
}
