'use client';

import React from 'react';
import { Canvas } from '@react-three/fiber';
import { DestinyScene } from './DestinyScene';

interface DioramaCanvasProps {
  scrollProgressRef: React.MutableRefObject<number>;
  isPaused: boolean;
}

class CanvasErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="absolute inset-0 bg-[#07101E] bg-architectural-grid flex items-center justify-center">
          <div className="h-64 w-64 rounded-full border border-[#E5B94C]/30 bg-[#0E1B30]/60 blur-2xl" />
        </div>
      );
    }
    return this.props.children;
  }
}

export default function DioramaCanvas({
  scrollProgressRef,
  isPaused,
}: DioramaCanvasProps) {
  return (
    <CanvasErrorBoundary>
      <Canvas
        dpr={[1, 1.5]}
        shadows
        camera={{ fov: 42, near: 0.1, far: 160, position: [0, 3.2, 8.6] }}
        gl={{
          antialias: true,
          powerPreference: 'high-performance',
          alpha: false,
        }}
        className="h-full w-full"
      >
        <DestinyScene scrollProgressRef={scrollProgressRef} isPaused={isPaused} />
      </Canvas>
    </CanvasErrorBoundary>
  );
}
