'use client';

import React from 'react';
import * as THREE from 'three';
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
        <div className="absolute inset-0 bg-[#07101E] bg-architectural-grid" />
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
        camera={{ fov: 40, near: 0.1, far: 140, position: [-2.2, 2.8, 8.2] }}
        gl={{
          antialias: true,
          powerPreference: 'high-performance',
          alpha: false,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.15,
        }}
        className="h-full w-full"
      >
        <DestinyScene scrollProgressRef={scrollProgressRef} isPaused={isPaused} />
      </Canvas>
    </CanvasErrorBoundary>
  );
}
