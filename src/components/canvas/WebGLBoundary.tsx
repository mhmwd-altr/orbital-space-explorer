'use client';

import { Component, useEffect, useState, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  fallback: ReactNode;
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class SceneErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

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

export function detectWebGLSupport(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    const canvas = document.createElement('canvas');
    const gl =
      canvas.getContext('webgl2') ||
      canvas.getContext('webgl') ||
      canvas.getContext('experimental-webgl');
    return Boolean(gl);
  } catch {
    return false;
  }
}

interface CosmicFallbackProps {
  accentColor?: string;
  label?: string;
}

export function CosmicFallback({
  accentColor = '#38D9FF',
  label = 'Interactive 3D Planet Preview',
}: CosmicFallbackProps) {
  return (
    <div
      role="img"
      aria-label={label}
      className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#030509]"
    >
      <div
        aria-hidden="true"
        className="h-64 w-64 rounded-full sm:h-80 sm:w-80"
        style={{
          background: `radial-gradient(circle at 32% 30%, ${accentColor}55 0%, #0D1B38 48%, #030509 85%)`,
          boxShadow: `0 0 80px -12px ${accentColor}66, inset -24px -18px 48px rgba(0,0,0,0.85)`,
        }}
      />
    </div>
  );
}

interface WebGLBoundaryProps {
  accentColor?: string;
  label?: string;
  children: ReactNode;
}

export function WebGLBoundary({
  accentColor,
  label,
  children,
}: WebGLBoundaryProps) {
  const [supported, setSupported] = useState<boolean>(true);

  useEffect(() => {
    setSupported(detectWebGLSupport());
  }, []);

  const fallback = <CosmicFallback accentColor={accentColor} label={label} />;

  if (!supported) {
    return fallback;
  }

  return <SceneErrorBoundary fallback={fallback}>{children}</SceneErrorBoundary>;
}
