'use client';

import React, { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame, useThree } from '@react-three/fiber';
import { Environment, Float, Lightformer } from '@react-three/drei';
import { DIORAMA_STOPS } from '@/data/content';

interface DestinySceneProps {
  scrollProgressRef: React.MutableRefObject<number>;
  isPaused: boolean;
}

const GOLD_COLOR = '#E5B94C';
const CHAMPAGNE_COLOR = '#F5D67B';
const NAVY_MATTE = '#0E1B30';
const NAVY_DEEP = '#07101E';

function createBillboardTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    // Deep navy gradient backdrop
    const grad = ctx.createLinearGradient(0, 0, 1024, 512);
    grad.addColorStop(0, '#07101E');
    grad.addColorStop(0.55, '#0E1B30');
    grad.addColorStop(1, '#07101E');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1024, 512);

    // Architectural gold border lines
    ctx.strokeStyle = 'rgba(229, 185, 76, 0.55)';
    ctx.lineWidth = 3;
    ctx.strokeRect(24, 24, 976, 464);

    // Subtle grid lines
    ctx.strokeStyle = 'rgba(229, 185, 76, 0.08)';
    ctx.lineWidth = 1;
    for (let x = 96; x < 1024; x += 96) {
      ctx.beginPath();
      ctx.moveTo(x, 24);
      ctx.lineTo(x, 488);
      ctx.stroke();
    }

    // Gold accent pill
    ctx.fillStyle = '#E5B94C';
    ctx.fillRect(72, 92, 88, 4);

    ctx.fillStyle = '#F5D67B';
    ctx.font = '600 22px sans-serif';
    ctx.fillText('DESTINY ADVERTISING  //  NAIROBI · KENYA', 72, 138);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 62px serif';
    ctx.fillText('MAKE YOUR ADVERTISING', 72, 240);
    ctx.fillStyle = '#E5B94C';
    ctx.fillText('MOVE ACROSS KENYA.', 72, 318);

    ctx.fillStyle = '#94A3B8';
    ctx.font = '400 24px sans-serif';
    ctx.fillText('OUT OF HOME  ·  ROADSHOWS  ·  HIGH-RECALL ACTIVATIONS', 72, 396);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function createAnalyticsTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#07101E';
    ctx.fillRect(0, 0, 512, 256);

    ctx.strokeStyle = 'rgba(229, 185, 76, 0.45)';
    ctx.lineWidth = 2;
    ctx.strokeRect(10, 10, 492, 236);

    ctx.fillStyle = '#94A3B8';
    ctx.font = '600 18px sans-serif';
    ctx.fillText('POST-CAMPAIGN ROI TELEMETRY', 32, 48);

    ctx.fillStyle = '#F5D67B';
    ctx.font = 'bold 48px sans-serif';
    ctx.fillText('+340% REACH', 32, 112);

    // Mini sparkline
    ctx.strokeStyle = '#E5B94C';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(32, 200);
    ctx.lineTo(120, 182);
    ctx.lineTo(205, 190);
    ctx.lineTo(295, 145);
    ctx.lineTo(385, 125);
    ctx.lineTo(475, 78);
    ctx.stroke();

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '500 18px sans-serif';
    ctx.fillText('LIVE MONITORING · CONVERSION ATTRIBUTION', 32, 224);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/** Stop 01: Brushed-Gold Chess King on Illuminated Tactical Grid */
function ChessBriefZone({ isPaused }: { isPaused: boolean }) {
  const kingRef = useRef<THREE.Group>(null);
  const gridRef = useRef<THREE.InstancedMesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  // Sculpted chess king silhouette via LatheGeometry
  const kingGeometry = useMemo(() => {
    const pts = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.72, 0.0),
      new THREE.Vector2(0.74, 0.14),
      new THREE.Vector2(0.62, 0.24),
      new THREE.Vector2(0.66, 0.34),
      new THREE.Vector2(0.46, 0.52),
      new THREE.Vector2(0.32, 1.05),
      new THREE.Vector2(0.24, 1.65),
      new THREE.Vector2(0.38, 1.82),
      new THREE.Vector2(0.26, 1.94),
      new THREE.Vector2(0.42, 2.28),
      new THREE.Vector2(0.34, 2.46),
      new THREE.Vector2(0.18, 2.54),
      new THREE.Vector2(0.0, 2.58),
    ];
    return new THREE.LatheGeometry(pts, 40);
  }, []);

  useEffect(() => {
    return () => {
      kingGeometry.dispose();
    };
  }, [kingGeometry]);

  // Populate 8x8 tactical grid via InstancedMesh
  useEffect(() => {
    const mesh = gridRef.current;
    if (!mesh) return;
    const dummy = new THREE.Object3D();
    const color = new THREE.Color();
    let idx = 0;
    const size = 8;
    const spacing = 0.92;
    const offset = ((size - 1) * spacing) / 2;

    for (let x = 0; x < size; x++) {
      for (let z = 0; z < size; z++) {
        dummy.position.set(x * spacing - offset, -0.06, z * spacing - offset);
        dummy.updateMatrix();
        mesh.setMatrixAt(idx, dummy.matrix);

        const isDark = (x + z) % 2 === 0;
        if (x >= 3 && x <= 4 && z >= 3 && z <= 4) {
          color.set(isDark ? '#162744' : '#1E355A');
        } else {
          color.set(isDark ? '#091324' : '#0F1E36');
        }
        mesh.setColorAt(idx, color);
        idx++;
      }
    }
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (!isPaused && kingRef.current) {
      kingRef.current.rotation.y = t * 0.28;
    }
    if (ringRef.current) {
      const pulse = 1 + Math.sin(t * 1.8) * 0.035;
      ringRef.current.scale.set(pulse, pulse, 1);
    }
  });

  return (
    <group position={[0, 0, 0]}>
      {/* Tactical Base Plinth */}
      <mesh position={[0, -0.22, 0]} receiveShadow>
        <boxGeometry args={[8.2, 0.22, 8.2]} />
        <meshStandardMaterial color={NAVY_DEEP} metalness={0.5} roughness={0.6} />
      </mesh>
      {/* Gold Border Trim */}
      <mesh position={[0, -0.11, 0]}>
        <boxGeometry args={[8.28, 0.04, 8.28]} />
        <meshStandardMaterial color={GOLD_COLOR} metalness={0.9} roughness={0.25} />
      </mesh>

      {/* 8x8 Instanced Tactical Grid */}
      <instancedMesh ref={gridRef} args={[undefined, undefined, 64]} receiveShadow>
        <boxGeometry args={[0.84, 0.1, 0.84]} />
        <meshStandardMaterial metalness={0.45} roughness={0.45} />
      </instancedMesh>

      {/* Illuminated Center Halo */}
      <mesh ref={ringRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.015, 0]}>
        <ringGeometry args={[1.05, 1.15, 48]} />
        <meshBasicMaterial color={CHAMPAGNE_COLOR} transparent opacity={0.75} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, 0]}>
        <ringGeometry args={[2.1, 2.13, 64]} />
        <meshBasicMaterial color={GOLD_COLOR} transparent opacity={0.3} />
      </mesh>

      {/* Sculpted Brushed-Gold Chess King */}
      <Float speed={isPaused ? 0 : 1.4} rotationIntensity={0} floatIntensity={isPaused ? 0 : 0.18}>
        <group ref={kingRef} position={[0, 0.08, 0]}>
          <mesh geometry={kingGeometry} castShadow>
            <meshStandardMaterial
              color={GOLD_COLOR}
              metalness={0.92}
              roughness={0.18}
              envMapIntensity={1.4}
            />
          </mesh>
          {/* Cross Finial */}
          <mesh position={[0, 2.74, 0]} castShadow>
            <boxGeometry args={[0.11, 0.42, 0.11]} />
            <meshStandardMaterial color={CHAMPAGNE_COLOR} metalness={0.94} roughness={0.16} />
          </mesh>
          <mesh position={[0, 2.8, 0]} castShadow>
            <boxGeometry args={[0.32, 0.1, 0.1]} />
            <meshStandardMaterial color={CHAMPAGNE_COLOR} metalness={0.94} roughness={0.16} />
          </mesh>
        </group>
      </Float>
    </group>
  );
}

/** Stop 02: Broadcast Tower with Pulsing Gold Signal Rings + Cinema Camera Rig */
function BroadcastProductionZone({ isPaused }: { isPaused: boolean }) {
  const ringsRef = useRef<(THREE.Mesh | null)[]>([]);
  const cameraRigRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    ringsRef.current.forEach((ring, idx) => {
      if (!ring) return;
      const phase = ((t * 0.45 + idx * 0.33) % 1);
      const scale = 0.4 + phase * 3.8;
      ring.scale.set(scale, scale, scale);
      const mat = ring.material as THREE.MeshBasicMaterial;
      mat.opacity = (1 - phase) * 0.78;
    });
    if (!isPaused && cameraRigRef.current) {
      cameraRigRef.current.rotation.y = -0.35 + Math.sin(t * 0.5) * 0.18;
    }
  });

  return (
    <group position={[16, 0, -10]}>
      {/* Architectural Platform */}
      <mesh position={[0, -0.15, 0]} receiveShadow>
        <cylinderGeometry args={[4.4, 4.7, 0.3, 48]} />
        <meshStandardMaterial color={NAVY_MATTE} metalness={0.5} roughness={0.5} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}>
        <ringGeometry args={[4.15, 4.25, 64]} />
        <meshBasicMaterial color={GOLD_COLOR} transparent opacity={0.5} />
      </mesh>

      {/* Broadcast Tower */}
      <group position={[-1.1, 0, -0.4]}>
        {/* Tapered Lattice Mast */}
        <mesh position={[0, 2.2, 0]} castShadow>
          <cylinderGeometry args={[0.08, 0.52, 4.4, 4]} />
          <meshStandardMaterial
            color={GOLD_COLOR}
            metalness={0.85}
            roughness={0.28}
            wireframe
          />
        </mesh>
        {/* Solid Inner Core */}
        <mesh position={[0, 2.2, 0]}>
          <cylinderGeometry args={[0.04, 0.12, 4.4, 16]} />
          <meshStandardMaterial color={NAVY_DEEP} metalness={0.7} roughness={0.3} />
        </mesh>
        {/* Structural Horizontal Collars */}
        {[1.1, 2.2, 3.3].map((y, idx) => (
          <mesh key={idx} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.42 - idx * 0.1, 0.03, 12, 24]} />
            <meshStandardMaterial color={GOLD_COLOR} metalness={0.9} roughness={0.2} />
          </mesh>
        ))}
        {/* Top Emitter Beacon */}
        <mesh position={[0, 4.55, 0]}>
          <sphereGeometry args={[0.16, 20, 20]} />
          <meshBasicMaterial color={CHAMPAGNE_COLOR} />
        </mesh>

        {/* 3 Pulsing Concentric Gold Signal Rings */}
        {[0, 1, 2].map((idx) => (
          <mesh
            key={idx}
            ref={(el) => {
              ringsRef.current[idx] = el;
            }}
            position={[0, 4.55, 0]}
            rotation={[Math.PI / 2.4, 0.15, 0]}
          >
            <torusGeometry args={[0.9, 0.028, 12, 48]} />
            <meshBasicMaterial color={CHAMPAGNE_COLOR} transparent opacity={0.7} />
          </mesh>
        ))}
      </group>

      {/* Minimalist Cinema Camera Rig */}
      <group ref={cameraRigRef} position={[1.7, 0, 1.0]} rotation={[0, -0.35, 0]}>
        {/* Tripod Legs */}
        {[0, 2.1, 4.2].map((ang, i) => (
          <mesh
            key={i}
            position={[Math.cos(ang) * 0.42, 0.72, Math.sin(ang) * 0.42]}
            rotation={[Math.sin(ang) * 0.25, 0, -Math.cos(ang) * 0.25]}
          >
            <cylinderGeometry args={[0.035, 0.03, 1.55, 10]} />
            <meshStandardMaterial color={GOLD_COLOR} metalness={0.85} roughness={0.25} />
          </mesh>
        ))}
        {/* Fluid Head */}
        <mesh position={[0, 1.48, 0]}>
          <cylinderGeometry args={[0.22, 0.24, 0.18, 20]} />
          <meshStandardMaterial color={NAVY_DEEP} metalness={0.6} roughness={0.4} />
        </mesh>
        {/* Camera Body */}
        <mesh position={[0, 1.82, 0]} castShadow>
          <boxGeometry args={[0.56, 0.46, 0.88]} />
          <meshStandardMaterial color={NAVY_MATTE} metalness={0.65} roughness={0.35} />
        </mesh>
        {/* Brushed Gold Matte Box */}
        <mesh position={[0, 1.82, 0.62]}>
          <boxGeometry args={[0.48, 0.38, 0.24]} />
          <meshStandardMaterial color={GOLD_COLOR} metalness={0.9} roughness={0.2} />
        </mesh>
        {/* Cinema Lens Barrel */}
        <mesh position={[0, 1.82, 0.45]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.16, 0.16, 0.32, 24]} />
          <meshStandardMaterial color="#1D3354" metalness={0.85} roughness={0.2} />
        </mesh>
        {/* Dual Film Magazines / Reels */}
        <mesh position={[0, 2.24, -0.18]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.22, 0.22, 0.16, 24]} />
          <meshStandardMaterial color={GOLD_COLOR} metalness={0.9} roughness={0.22} />
        </mesh>
        <mesh position={[0, 2.24, 0.26]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.22, 0.22, 0.16, 24]} />
          <meshStandardMaterial color={GOLD_COLOR} metalness={0.9} roughness={0.22} />
        </mesh>
        {/* Glowing Tally Light */}
        <mesh position={[0, 2.1, 0.42]}>
          <sphereGeometry args={[0.045, 12, 12]} />
          <meshBasicMaterial color={CHAMPAGNE_COLOR} />
        </mesh>
      </group>
    </group>
  );
}

/** Stop 03: Architectural Highway, Illuminated Gold-Framed Billboard & Branded Roadshow Truck */
function OohActivationZone({ isPaused }: { isPaused: boolean }) {
  const truckRef = useRef<THREE.Group>(null);
  const billboardTexture = useMemo(() => createBillboardTexture(), []);

  useEffect(() => {
    return () => {
      billboardTexture.dispose();
    };
  }, [billboardTexture]);

  useFrame((state) => {
    if (!isPaused && truckRef.current) {
      const t = state.clock.elapsedTime;
      truckRef.current.position.x = -0.6 + Math.sin(t * 0.55) * 1.1;
    }
  });

  return (
    <group position={[32, 0, -2]}>
      {/* Sleek Architectural Highway Deck */}
      <mesh position={[0, -0.16, 0]} receiveShadow>
        <boxGeometry args={[12.5, 0.32, 4.6]} />
        <meshStandardMaterial color={NAVY_DEEP} metalness={0.45} roughness={0.65} />
      </mesh>
      {/* Highway Curb Gold Trim */}
      <mesh position={[0, 0.02, 2.26]}>
        <boxGeometry args={[12.5, 0.04, 0.08]} />
        <meshStandardMaterial color={GOLD_COLOR} metalness={0.9} roughness={0.25} />
      </mesh>
      <mesh position={[0, 0.02, -2.26]}>
        <boxGeometry args={[12.5, 0.04, 0.08]} />
        <meshStandardMaterial color={GOLD_COLOR} metalness={0.9} roughness={0.25} />
      </mesh>
      {/* Dashed Gold Lane Dividers */}
      {[-4.5, -2.7, -0.9, 0.9, 2.7, 4.5].map((x, idx) => (
        <mesh key={idx} position={[x, 0.015, 0]}>
          <boxGeometry args={[1.0, 0.02, 0.09]} />
          <meshBasicMaterial color={CHAMPAGNE_COLOR} />
        </mesh>
      ))}

      {/* Towering 3D Gold-Framed Billboard */}
      <group position={[1.1, 0, -1.55]} rotation={[0, -0.18, 0]}>
        {/* Twin Architectural Pylons */}
        <mesh position={[-1.4, 1.5, 0]}>
          <boxGeometry args={[0.24, 3.0, 0.24]} />
          <meshStandardMaterial color={NAVY_MATTE} metalness={0.7} roughness={0.3} />
        </mesh>
        <mesh position={[1.4, 1.5, 0]}>
          <boxGeometry args={[0.24, 3.0, 0.24]} />
          <meshStandardMaterial color={NAVY_MATTE} metalness={0.7} roughness={0.3} />
        </mesh>
        {/* Brushed Gold Frame */}
        <mesh position={[0, 3.15, 0]}>
          <boxGeometry args={[5.4, 2.65, 0.22]} />
          <meshStandardMaterial color={GOLD_COLOR} metalness={0.92} roughness={0.2} />
        </mesh>
        {/* Illuminated Canvas Screen */}
        <mesh position={[0, 3.15, 0.12]}>
          <planeGeometry args={[5.06, 2.34]} />
          <meshBasicMaterial map={billboardTexture} />
        </mesh>
        {/* Uplight Bars */}
        {[-1.6, 0, 1.6].map((x, i) => (
          <mesh key={i} position={[x, 1.72, 0.35]}>
            <boxGeometry args={[0.35, 0.06, 0.14]} />
            <meshBasicMaterial color={CHAMPAGNE_COLOR} />
          </mesh>
        ))}
      </group>

      {/* Branded Roadshow Activation Truck */}
      <group ref={truckRef} position={[-0.6, 0.02, 0.92]}>
        {/* Trailer Box */}
        <mesh position={[-0.55, 0.92, 0]} castShadow>
          <boxGeometry args={[2.3, 1.24, 1.05]} />
          <meshStandardMaterial color={NAVY_MATTE} metalness={0.55} roughness={0.35} />
        </mesh>
        {/* Illuminated Side Activation Display */}
        <mesh position={[-0.55, 0.94, 0.535]}>
          <planeGeometry args={[1.9, 0.82]} />
          <meshBasicMaterial color={GOLD_COLOR} />
        </mesh>
        <mesh position={[-0.55, 0.94, 0.54]}>
          <planeGeometry args={[1.76, 0.68]} />
          <meshBasicMaterial color={NAVY_DEEP} />
        </mesh>
        <mesh position={[-0.55, 0.94, 0.545]}>
          <planeGeometry args={[1.25, 0.14]} />
          <meshBasicMaterial color={CHAMPAGNE_COLOR} />
        </mesh>
        {/* Truck Cab */}
        <mesh position={[1.02, 0.72, 0]} castShadow>
          <boxGeometry args={[0.82, 0.88, 0.98]} />
          <meshStandardMaterial color={GOLD_COLOR} metalness={0.88} roughness={0.22} />
        </mesh>
        {/* Cab Windshield */}
        <mesh position={[1.44, 0.86, 0]}>
          <boxGeometry args={[0.04, 0.36, 0.84]} />
          <meshBasicMaterial color="#1E3A5F" />
        </mesh>
        {/* Wheels */}
        {[
          [-1.35, 0.22, 0.52],
          [-1.35, 0.22, -0.52],
          [-0.1, 0.22, 0.52],
          [-0.1, 0.22, -0.52],
          [1.08, 0.22, 0.52],
          [1.08, 0.22, -0.52],
        ].map(([wx, wy, wz], idx) => (
          <mesh key={idx} position={[wx, wy, wz]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.22, 0.22, 0.14, 18]} />
            <meshStandardMaterial color="#050B14" metalness={0.4} roughness={0.7} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

/** Stop 04: Ascending Analytics Monoliths & Interconnected Digital Nodes */
function DigitalRoiZone({ isPaused }: { isPaused: boolean }) {
  const monolithsRef = useRef<(THREE.Mesh | null)[]>([]);
  const nodeGroupRef = useRef<THREE.Group>(null);
  const analyticsTexture = useMemo(() => createAnalyticsTexture(), []);

  useEffect(() => {
    return () => {
      analyticsTexture.dispose();
    };
  }, [analyticsTexture]);

  const bars = useMemo(
    () => [
      { x: -2.4, h: 1.1 },
      { x: -1.6, h: 1.6 },
      { x: -0.8, h: 2.05 },
      { x: 0.0, h: 2.65 },
      { x: 0.8, h: 3.35 },
      { x: 1.6, h: 4.15 },
      { x: 2.4, h: 5.0 },
    ],
    []
  );

  const nodes = useMemo(
    () =>
      [
        [-2.8, 2.2, 1.4],
        [-1.3, 3.3, -1.5],
        [0.1, 4.1, 1.7],
        [1.5, 4.8, -1.4],
        [2.7, 5.4, 1.2],
        [0.8, 2.4, 2.1],
      ] as [number, number, number][],
    []
  );

  const lineGeometry = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i < nodes.length - 1; i++) {
      pts.push(new THREE.Vector3(...nodes[i]), new THREE.Vector3(...nodes[i + 1]));
    }
    pts.push(new THREE.Vector3(...nodes[0]), new THREE.Vector3(...nodes[3]));
    pts.push(new THREE.Vector3(...nodes[2]), new THREE.Vector3(...nodes[5]));
    return new THREE.BufferGeometry().setFromPoints(pts);
  }, [nodes]);

  useEffect(() => {
    return () => {
      lineGeometry.dispose();
    };
  }, [lineGeometry]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    monolithsRef.current.forEach((bar, idx) => {
      if (!bar || isPaused) return;
      const scaleY = 1 + Math.sin(t * 1.6 + idx * 0.55) * 0.045;
      bar.scale.y = scaleY;
    });
    if (!isPaused && nodeGroupRef.current) {
      nodeGroupRef.current.rotation.y = Math.sin(t * 0.35) * 0.14;
    }
  });

  return (
    <group position={[48, 0, -14]}>
      {/* Dark Reflective Pedestal */}
      <mesh position={[0, -0.15, 0]} receiveShadow>
        <cylinderGeometry args={[4.8, 5.1, 0.3, 48]} />
        <meshStandardMaterial color={NAVY_MATTE} metalness={0.6} roughness={0.4} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.015, 0]}>
        <ringGeometry args={[4.5, 4.6, 64]} />
        <meshBasicMaterial color={GOLD_COLOR} transparent opacity={0.55} />
      </mesh>

      {/* 7 Ascending Analytics Monoliths */}
      {bars.map((bar, idx) => (
        <group key={idx} position={[bar.x, 0, 0]}>
          <mesh
            ref={(el) => {
              monolithsRef.current[idx] = el;
            }}
            position={[0, bar.h / 2, 0]}
            castShadow
          >
            <boxGeometry args={[0.56, bar.h, 0.56]} />
            <meshStandardMaterial
              color={idx >= 4 ? GOLD_COLOR : '#172A4A'}
              metalness={idx >= 4 ? 0.92 : 0.65}
              roughness={idx >= 4 ? 0.18 : 0.3}
              emissive={idx >= 4 ? GOLD_COLOR : '#0E1B30'}
              emissiveIntensity={idx >= 4 ? 0.22 : 0.15}
            />
          </mesh>
          {/* Glowing Cap */}
          <mesh position={[0, bar.h + 0.05, 0]}>
            <boxGeometry args={[0.6, 0.06, 0.6]} />
            <meshBasicMaterial color={CHAMPAGNE_COLOR} />
          </mesh>
        </group>
      ))}

      {/* Floating Telemetry Screen */}
      <mesh position={[-1.4, 3.65, 1.35]} rotation={[0, 0.25, 0]}>
        <planeGeometry args={[2.7, 1.35]} />
        <meshBasicMaterial map={analyticsTexture} />
      </mesh>

      {/* Interconnected Digital Nodes */}
      <group ref={nodeGroupRef}>
        <lineSegments geometry={lineGeometry}>
          <lineBasicMaterial color={GOLD_COLOR} transparent opacity={0.55} />
        </lineSegments>
        {nodes.map((pos, idx) => (
          <mesh key={idx} position={pos}>
            <octahedronGeometry args={[0.16, 0]} />
            <meshStandardMaterial
              color={CHAMPAGNE_COLOR}
              emissive={GOLD_COLOR}
              emissiveIntensity={0.65}
              metalness={0.8}
              roughness={0.2}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}

/** Instanced Ambient Gold Dust Motes */
function GoldDustField({ isPaused }: { isPaused: boolean }) {
  const count = 140;
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const particles = useMemo(() => {
    const arr: { x: number; y: number; z: number; s: number }[] = [];
    for (let i = 0; i < count; i++) {
      // Deterministic pseudo-random spread across the 4-zone corridor
      const seed = (i * 9301 + 49297) % 233280;
      const r1 = seed / 233280;
      const r2 = ((i * 4513 + 12791) % 233280) / 233280;
      const r3 = ((i * 7919 + 31337) % 233280) / 233280;
      arr.push({
        x: -6 + r1 * 62,
        y: 0.4 + r2 * 7.5,
        z: -20 + r3 * 28,
        s: 0.03 + (i % 4) * 0.012,
      });
    }
    return arr;
  }, []);

  useEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const dummy = new THREE.Object3D();
    particles.forEach((p, i) => {
      dummy.position.set(p.x, p.y, p.z);
      dummy.scale.setScalar(p.s);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  }, [particles]);

  useFrame((state) => {
    if (!isPaused && meshRef.current) {
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.35) * 0.25;
    }
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <octahedronGeometry args={[1, 0]} />
      <meshBasicMaterial color={CHAMPAGNE_COLOR} transparent opacity={0.55} />
    </instancedMesh>
  );
}

/** Connecting Gold Spine Guiding the 4 Diorama Zones */
function ConnectingSpine() {
  const curveGeo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.04, 0),
      new THREE.Vector3(8, 0.04, -5),
      new THREE.Vector3(16, 0.04, -10),
      new THREE.Vector3(24, 0.04, -6),
      new THREE.Vector3(32, 0.04, -2),
      new THREE.Vector3(40, 0.04, -8),
      new THREE.Vector3(48, 0.04, -14),
    ]);
    return new THREE.TubeGeometry(curve, 96, 0.04, 8, false);
  }, []);

  useEffect(() => {
    return () => {
      curveGeo.dispose();
    };
  }, [curveGeo]);

  return (
    <mesh geometry={curveGeo}>
      <meshBasicMaterial color={GOLD_COLOR} transparent opacity={0.45} />
    </mesh>
  );
}

export function DestinyScene({ scrollProgressRef, isPaused }: DestinySceneProps) {
  const { camera, size } = useThree();
  const targetLookAt = useRef(new THREE.Vector3(...DIORAMA_STOPS[0].lookAt));
  const desiredPos = useRef(new THREE.Vector3(...DIORAMA_STOPS[0].cameraPos));
  const desiredLook = useRef(new THREE.Vector3(...DIORAMA_STOPS[0].lookAt));

  // Snap camera on mount
  useEffect(() => {
    camera.position.set(...DIORAMA_STOPS[0].cameraPos);
    camera.lookAt(...DIORAMA_STOPS[0].lookAt);
  }, [camera]);

  useFrame((state, delta) => {
    const p = THREE.MathUtils.clamp(scrollProgressRef.current, 0, 1);
    const totalSegments = DIORAMA_STOPS.length - 1;
    const scaled = p * totalSegments;
    const idx = Math.min(Math.floor(scaled), totalSegments - 1);
    const rawT = scaled - idx;
    // Smoothstep easing between stops
    const t = rawT * rawT * (3 - 2 * rawT);

    const from = DIORAMA_STOPS[idx];
    const to = DIORAMA_STOPS[idx + 1];

    desiredPos.current.set(
      THREE.MathUtils.lerp(from.cameraPos[0], to.cameraPos[0], t),
      THREE.MathUtils.lerp(from.cameraPos[1], to.cameraPos[1], t),
      THREE.MathUtils.lerp(from.cameraPos[2], to.cameraPos[2], t)
    );

    // Responsive zoom pull-back on portrait viewports
    const isPortrait = size.width / Math.max(size.height, 1) < 0.9;
    if (isPortrait) {
      desiredPos.current.z += 2.6;
      desiredPos.current.y += 0.6;
    }

    // Subtle ambient camera breathing when active
    if (!isPaused) {
      const time = state.clock.elapsedTime;
      desiredPos.current.x += Math.sin(time * 0.45) * 0.22;
      desiredPos.current.y += Math.cos(time * 0.38) * 0.12;
    }

    desiredLook.current.set(
      THREE.MathUtils.lerp(from.lookAt[0], to.lookAt[0], t),
      THREE.MathUtils.lerp(from.lookAt[1], to.lookAt[1], t),
      THREE.MathUtils.lerp(from.lookAt[2], to.lookAt[2], t)
    );

    const damp = 1 - Math.exp(-5.5 * Math.min(delta, 0.05));
    camera.position.lerp(desiredPos.current, damp);
    targetLookAt.current.lerp(desiredLook.current, damp);
    camera.lookAt(targetLookAt.current);
  });

  return (
    <>
      <color attach="background" args={[NAVY_DEEP]} />
      <fog attach="fog" args={[NAVY_DEEP, 18, 52]} />

      {/* Studio Rim & Key Lighting */}
      <ambientLight intensity={0.45} color="#9BB6DF" />
      <directionalLight position={[12, 18, 10]} intensity={1.8} color="#FFF3D6" castShadow />
      <directionalLight position={[-10, 8, -12]} intensity={0.95} color="#4E79B8" />
      <pointLight position={[0, 5, 2]} intensity={18} distance={16} color={CHAMPAGNE_COLOR} />
      <pointLight position={[16, 6, -9]} intensity={18} distance={16} color={GOLD_COLOR} />
      <pointLight position={[32, 6, 0]} intensity={18} distance={16} color={CHAMPAGNE_COLOR} />
      <pointLight position={[48, 7, -12]} intensity={20} distance={18} color={GOLD_COLOR} />

      {/* Procedural Studio Reflection Environment (zero external HDR fetches) */}
      <Environment resolution={256}>
        <Lightformer
          form="rect"
          intensity={2.4}
          color="#FFF2CC"
          position={[0, 8, 6]}
          scale={[16, 4, 1]}
          rotation={[Math.PI / 3, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.6}
          color="#5B86C5"
          position={[-12, 4, -8]}
          scale={[12, 6, 1]}
          rotation={[0, Math.PI / 3, 0]}
        />
        <Lightformer
          form="ring"
          intensity={1.8}
          color="#E5B94C"
          position={[12, 6, -6]}
          scale={8}
        />
      </Environment>

      {/* Infinite Ground Architectural Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[24, -0.35, -6]} receiveShadow>
        <planeGeometry args={[140, 90]} />
        <meshStandardMaterial color="#050B16" metalness={0.5} roughness={0.75} />
      </mesh>

      <ConnectingSpine />
      <GoldDustField isPaused={isPaused} />
      <ChessBriefZone isPaused={isPaused} />
      <BroadcastProductionZone isPaused={isPaused} />
      <OohActivationZone isPaused={isPaused} />
      <DigitalRoiZone isPaused={isPaused} />
    </>
  );
}
