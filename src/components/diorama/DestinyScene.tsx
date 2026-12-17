'use client';

import React, { Suspense, useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer } from '@react-three/drei';
import { DIORAMA_STOPS } from '@/data/content';

interface DestinySceneProps {
  scrollProgressRef: React.MutableRefObject<number>;
  isPaused: boolean;
}

const GOLD_COLOR = '#E5B94C';
const CHAMPAGNE_COLOR = '#F5D67B';
const OBSIDIAN = '#080E1A';
const OBSIDIAN_ELEVATED = '#0D1729';
const NAVY_BG = '#07101E';

class EnvErrorBoundary extends React.Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode; fallback: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function ProceduralStudioEnv() {
  return (
    <Environment resolution={256}>
      <Lightformer
        form="rect"
        intensity={2.8}
        color="#FFF3D1"
        position={[4, 9, 6]}
        scale={[14, 4, 1]}
        rotation={[Math.PI / 3, 0, 0]}
      />
      <Lightformer
        form="rect"
        intensity={1.5}
        color="#5A82BA"
        position={[-10, 4, -6]}
        scale={[12, 6, 1]}
        rotation={[0, Math.PI / 3, 0]}
      />
      <Lightformer
        form="ring"
        intensity={2.0}
        color="#E5B94C"
        position={[10, 5, -4]}
        scale={7}
      />
    </Environment>
  );
}

function createBillboardTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 1024, 512);
    grad.addColorStop(0, '#07101E');
    grad.addColorStop(0.55, '#0D1729');
    grad.addColorStop(1, '#07101E');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1024, 512);

    ctx.strokeStyle = 'rgba(229, 185, 76, 0.45)';
    ctx.lineWidth = 2;
    ctx.strokeRect(28, 28, 968, 456);

    ctx.fillStyle = '#E5B94C';
    ctx.fillRect(72, 92, 64, 3);

    ctx.fillStyle = '#F5D67B';
    ctx.font = '600 20px sans-serif';
    ctx.fillText('DESTINY ADVERTISING  —  NAIROBI · KENYA', 72, 134);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 60px serif';
    ctx.fillText('MAKE YOUR ADVERTISING', 72, 238);
    ctx.fillStyle = '#E5B94C';
    ctx.fillText('MOVE ACROSS KENYA.', 72, 314);

    ctx.fillStyle = '#94A3B8';
    ctx.font = '500 20px sans-serif';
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

    ctx.strokeStyle = 'rgba(229, 185, 76, 0.4)';
    ctx.lineWidth = 2;
    ctx.strokeRect(10, 10, 492, 236);

    ctx.fillStyle = '#94A3B8';
    ctx.font = '600 16px sans-serif';
    ctx.fillText('POST-CAMPAIGN ROI TELEMETRY', 32, 46);

    ctx.fillStyle = '#F5D67B';
    ctx.font = 'bold 46px sans-serif';
    ctx.fillText('+340% REACH', 32, 110);

    ctx.strokeStyle = '#E5B94C';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(32, 198);
    ctx.lineTo(120, 182);
    ctx.lineTo(205, 190);
    ctx.lineTo(295, 145);
    ctx.lineTo(385, 125);
    ctx.lineTo(475, 78);
    ctx.stroke();

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '500 16px sans-serif';
    ctx.fillText('LIVE MONITORING · CONVERSION ATTRIBUTION', 32, 224);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/** Stop 01: Sculpted Architectural Brushed-Gold Chess King on Tactical Grid */
function ChessBriefZone({ isPaused }: { isPaused: boolean }) {
  const kingRef = useRef<THREE.Group>(null);
  const gridRef = useRef<THREE.InstancedMesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  // Sleek industrial-design Chess King profile
  const kingGeometry = useMemo(() => {
    const pts = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.76, 0.0),
      new THREE.Vector2(0.76, 0.08),
      new THREE.Vector2(0.68, 0.14),
      new THREE.Vector2(0.68, 0.24),
      new THREE.Vector2(0.54, 0.34),
      new THREE.Vector2(0.58, 0.42),
      new THREE.Vector2(0.42, 0.56),
      new THREE.Vector2(0.28, 1.12),
      new THREE.Vector2(0.21, 1.72),
      new THREE.Vector2(0.39, 1.84),
      new THREE.Vector2(0.25, 1.94),
      new THREE.Vector2(0.36, 2.02),
      new THREE.Vector2(0.26, 2.1),
      new THREE.Vector2(0.46, 2.48),
      new THREE.Vector2(0.38, 2.64),
      new THREE.Vector2(0.2, 2.7),
      new THREE.Vector2(0.0, 2.74),
    ];
    return new THREE.LatheGeometry(pts, 48);
  }, []);

  useEffect(() => {
    return () => {
      kingGeometry.dispose();
    };
  }, [kingGeometry]);

  // Populate 8x8 matte obsidian tactical grid via InstancedMesh
  useEffect(() => {
    const mesh = gridRef.current;
    if (!mesh) return;
    const dummy = new THREE.Object3D();
    const color = new THREE.Color();
    let idx = 0;
    const size = 8;
    const spacing = 0.9;
    const offset = ((size - 1) * spacing) / 2;

    for (let x = 0; x < size; x++) {
      for (let z = 0; z < size; z++) {
        dummy.position.set(x * spacing - offset, -0.08, z * spacing - offset);
        dummy.updateMatrix();
        mesh.setMatrixAt(idx, dummy.matrix);

        const isDark = (x + z) % 2 === 0;
        if (x >= 3 && x <= 4 && z >= 3 && z <= 4) {
          color.set(isDark ? '#132038' : '#1A2B4A');
        } else {
          color.set(isDark ? '#080E1A' : '#0E1728');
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
      kingRef.current.rotation.y = t * 0.22;
    }
    if (ringRef.current) {
      const mat = ringRef.current.material as THREE.MeshStandardMaterial;
      mat.emissiveIntensity = 0.9 + Math.sin(t * 1.6) * 0.25;
    }
  });

  return (
    <group position={[0, 0, 0]}>
      {/* Matte Obsidian Tactical Plinth */}
      <mesh position={[0, -0.22, 0]} receiveShadow>
        <boxGeometry args={[7.8, 0.2, 7.8]} />
        <meshStandardMaterial color={OBSIDIAN} metalness={0.35} roughness={0.65} />
      </mesh>
      {/* Razor-Thin Brushed Gold Perimeter Frame */}
      <mesh position={[0, -0.11, 0]}>
        <boxGeometry args={[7.84, 0.025, 7.84]} />
        <meshStandardMaterial color={GOLD_COLOR} metalness={0.92} roughness={0.18} />
      </mesh>

      {/* 8x8 Instanced Tactical Grid */}
      <instancedMesh ref={gridRef} args={[undefined, undefined, 64]} receiveShadow>
        <boxGeometry args={[0.84, 0.08, 0.84]} />
        <meshStandardMaterial metalness={0.35} roughness={0.5} />
      </instancedMesh>

      {/* Glowing Gold Architectural Base Ring */}
      <mesh ref={ringRef} rotation={[Math.PI / 2, 0, 0]} position={[0, 0.015, 0]}>
        <torusGeometry args={[0.96, 0.022, 16, 64]} />
        <meshStandardMaterial
          color={CHAMPAGNE_COLOR}
          emissive={GOLD_COLOR}
          emissiveIntensity={1.0}
          metalness={0.9}
          roughness={0.18}
        />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, 0]}>
        <ringGeometry args={[1.95, 1.97, 64]} />
        <meshBasicMaterial color={GOLD_COLOR} transparent opacity={0.32} />
      </mesh>

      {/* Grounded Sculpted Brushed-Gold Chess King */}
      <group ref={kingRef} position={[0, 0.02, 0]}>
        <mesh geometry={kingGeometry} castShadow>
          <meshStandardMaterial
            color={GOLD_COLOR}
            metalness={0.92}
            roughness={0.18}
            envMapIntensity={1.35}
          />
        </mesh>
        {/* Collar Accent */}
        <mesh position={[0, 1.88, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.37, 0.025, 12, 36]} />
          <meshStandardMaterial color={CHAMPAGNE_COLOR} metalness={0.95} roughness={0.14} />
        </mesh>
        {/* Architectural Cross Finial */}
        <mesh position={[0, 2.94, 0]} castShadow>
          <boxGeometry args={[0.095, 0.44, 0.095]} />
          <meshStandardMaterial color={CHAMPAGNE_COLOR} metalness={0.94} roughness={0.16} />
        </mesh>
        <mesh position={[0, 3.01, 0]} castShadow>
          <boxGeometry args={[0.32, 0.09, 0.09]} />
          <meshStandardMaterial color={CHAMPAGNE_COLOR} metalness={0.94} roughness={0.16} />
        </mesh>
      </group>
    </group>
  );
}

/** Stop 02: Industrial Broadcast Tower & Cinema Camera Rig Maquette */
function BroadcastProductionZone({ isPaused }: { isPaused: boolean }) {
  const ringsRef = useRef<(THREE.Mesh | null)[]>([]);
  const cameraRigRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    ringsRef.current.forEach((ring, idx) => {
      if (!ring) return;
      const phase = (t * 0.42 + idx * 0.33) % 1;
      const scale = 0.4 + phase * 3.6;
      ring.scale.set(scale, scale, scale);
      const mat = ring.material as THREE.MeshBasicMaterial;
      mat.opacity = (1 - phase) * 0.72;
    });
    if (!isPaused && cameraRigRef.current) {
      cameraRigRef.current.rotation.y = -0.35 + Math.sin(t * 0.45) * 0.14;
    }
  });

  const strutAngles = [0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2];

  return (
    <group position={[16, 0, -10]}>
      {/* Matte Obsidian Architectural Plinth */}
      <mesh position={[0, -0.15, 0]} receiveShadow>
        <cylinderGeometry args={[4.3, 4.5, 0.3, 64]} />
        <meshStandardMaterial color={OBSIDIAN} metalness={0.35} roughness={0.65} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}>
        <ringGeometry args={[4.15, 4.19, 64]} />
        <meshBasicMaterial color={GOLD_COLOR} transparent opacity={0.48} />
      </mesh>

      {/* Industrial Broadcast Tower */}
      <group position={[-1.05, 0, -0.4]}>
        {/* Matte Obsidian Base Collar */}
        <mesh position={[0, 0.14, 0]}>
          <cylinderGeometry args={[0.62, 0.74, 0.28, 32]} />
          <meshStandardMaterial color={OBSIDIAN_ELEVATED} metalness={0.5} roughness={0.45} />
        </mesh>

        {/* 4 Precision Brushed-Gold Corner Struts */}
        {strutAngles.map((ang, idx) => (
          <mesh
            key={idx}
            position={[Math.cos(ang) * 0.26, 2.25, Math.sin(ang) * 0.26]}
            rotation={[Math.sin(ang) * 0.09, 0, -Math.cos(ang) * 0.09]}
            castShadow
          >
            <cylinderGeometry args={[0.024, 0.04, 4.4, 12]} />
            <meshStandardMaterial color={GOLD_COLOR} metalness={0.92} roughness={0.18} />
          </mesh>
        ))}

        {/* Tapered Matte Obsidian Core */}
        <mesh position={[0, 2.25, 0]}>
          <cylinderGeometry args={[0.05, 0.15, 4.4, 24]} />
          <meshStandardMaterial color={OBSIDIAN} metalness={0.6} roughness={0.4} />
        </mesh>

        {/* Machined Horizontal Collars */}
        {[1.1, 2.2, 3.3, 4.1].map((y, idx) => (
          <mesh key={idx} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.38 - idx * 0.075, 0.026, 12, 32]} />
            <meshStandardMaterial color={GOLD_COLOR} metalness={0.92} roughness={0.18} />
          </mesh>
        ))}

        {/* Top Emitter Beacon */}
        <mesh position={[0, 4.58, 0]}>
          <sphereGeometry args={[0.14, 24, 24]} />
          <meshStandardMaterial
            color={CHAMPAGNE_COLOR}
            emissive={GOLD_COLOR}
            emissiveIntensity={1.6}
          />
        </mesh>

        {/* 3 Pulsing Concentric Gold Signal Rings */}
        {[0, 1, 2].map((idx) => (
          <mesh
            key={idx}
            ref={(el) => {
              ringsRef.current[idx] = el;
            }}
            position={[0, 4.58, 0]}
            rotation={[Math.PI / 2.4, 0.15, 0]}
          >
            <torusGeometry args={[0.9, 0.022, 12, 48]} />
            <meshBasicMaterial color={CHAMPAGNE_COLOR} transparent opacity={0.7} />
          </mesh>
        ))}
      </group>

      {/* Industrial Cinema Camera Rig */}
      <group ref={cameraRigRef} position={[1.7, 0, 1.0]} rotation={[0, -0.35, 0]}>
        {[0, 2.1, 4.2].map((ang, i) => (
          <mesh
            key={i}
            position={[Math.cos(ang) * 0.42, 0.72, Math.sin(ang) * 0.42]}
            rotation={[Math.sin(ang) * 0.25, 0, -Math.cos(ang) * 0.25]}
          >
            <cylinderGeometry args={[0.03, 0.026, 1.55, 12]} />
            <meshStandardMaterial color={GOLD_COLOR} metalness={0.9} roughness={0.2} />
          </mesh>
        ))}
        <mesh position={[0, 1.48, 0]}>
          <cylinderGeometry args={[0.22, 0.24, 0.18, 24]} />
          <meshStandardMaterial color={OBSIDIAN} metalness={0.6} roughness={0.4} />
        </mesh>
        <mesh position={[0, 1.82, 0]} castShadow>
          <boxGeometry args={[0.56, 0.46, 0.88]} />
          <meshStandardMaterial color={OBSIDIAN_ELEVATED} metalness={0.6} roughness={0.35} />
        </mesh>
        <mesh position={[0, 1.82, 0.62]}>
          <boxGeometry args={[0.48, 0.38, 0.24]} />
          <meshStandardMaterial color={GOLD_COLOR} metalness={0.92} roughness={0.18} />
        </mesh>
        <mesh position={[0, 1.82, 0.45]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.16, 0.16, 0.32, 24]} />
          <meshStandardMaterial color="#182C4A" metalness={0.85} roughness={0.15} />
        </mesh>
        <mesh position={[0, 2.24, -0.18]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.22, 0.22, 0.16, 24]} />
          <meshStandardMaterial color={GOLD_COLOR} metalness={0.92} roughness={0.18} />
        </mesh>
        <mesh position={[0, 2.24, 0.26]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.22, 0.22, 0.16, 24]} />
          <meshStandardMaterial color={GOLD_COLOR} metalness={0.92} roughness={0.18} />
        </mesh>
        <mesh position={[0, 2.1, 0.42]}>
          <sphereGeometry args={[0.04, 12, 12]} />
          <meshBasicMaterial color={CHAMPAGNE_COLOR} />
        </mesh>
      </group>
    </group>
  );
}

/** Stop 03: Architectural Highway, Gold-Framed Billboard & Roadshow Maquette */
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
      truckRef.current.position.x = -0.6 + Math.sin(t * 0.5) * 1.05;
    }
  });

  return (
    <group position={[32, 0, -2]}>
      {/* Matte Obsidian Highway Deck */}
      <mesh position={[0, -0.16, 0]} receiveShadow>
        <boxGeometry args={[12.5, 0.32, 4.6]} />
        <meshStandardMaterial color={OBSIDIAN} metalness={0.35} roughness={0.68} />
      </mesh>
      <mesh position={[0, 0.015, 2.26]}>
        <boxGeometry args={[12.5, 0.03, 0.06]} />
        <meshStandardMaterial color={GOLD_COLOR} metalness={0.92} roughness={0.18} />
      </mesh>
      <mesh position={[0, 0.015, -2.26]}>
        <boxGeometry args={[12.5, 0.03, 0.06]} />
        <meshStandardMaterial color={GOLD_COLOR} metalness={0.92} roughness={0.18} />
      </mesh>
      {[-4.5, -2.7, -0.9, 0.9, 2.7, 4.5].map((x, idx) => (
        <mesh key={idx} position={[x, 0.01, 0]}>
          <boxGeometry args={[1.0, 0.015, 0.07]} />
          <meshBasicMaterial color={CHAMPAGNE_COLOR} />
        </mesh>
      ))}

      {/* Sculptural Gold-Framed Billboard */}
      <group position={[1.1, 0, -1.55]} rotation={[0, -0.18, 0]}>
        <mesh position={[-1.4, 1.5, 0]}>
          <boxGeometry args={[0.22, 3.0, 0.22]} />
          <meshStandardMaterial color={OBSIDIAN_ELEVATED} metalness={0.65} roughness={0.35} />
        </mesh>
        <mesh position={[1.4, 1.5, 0]}>
          <boxGeometry args={[0.22, 3.0, 0.22]} />
          <meshStandardMaterial color={OBSIDIAN_ELEVATED} metalness={0.65} roughness={0.35} />
        </mesh>
        <mesh position={[0, 3.15, 0]} castShadow>
          <boxGeometry args={[5.4, 2.65, 0.22]} />
          <meshStandardMaterial color={GOLD_COLOR} metalness={0.92} roughness={0.18} />
        </mesh>
        <mesh position={[0, 3.15, 0.12]}>
          <planeGeometry args={[5.06, 2.34]} />
          <meshBasicMaterial map={billboardTexture} />
        </mesh>
        {[-1.6, 0, 1.6].map((x, i) => (
          <mesh key={i} position={[x, 1.72, 0.35]}>
            <boxGeometry args={[0.35, 0.05, 0.12]} />
            <meshBasicMaterial color={CHAMPAGNE_COLOR} />
          </mesh>
        ))}
      </group>

      {/* Roadshow Activation Truck Maquette */}
      <group ref={truckRef} position={[-0.6, 0.02, 0.92]}>
        <mesh position={[-0.55, 0.92, 0]} castShadow>
          <boxGeometry args={[2.3, 1.24, 1.05]} />
          <meshStandardMaterial color={OBSIDIAN_ELEVATED} metalness={0.55} roughness={0.38} />
        </mesh>
        <mesh position={[-0.55, 0.94, 0.535]}>
          <planeGeometry args={[1.9, 0.82]} />
          <meshBasicMaterial color={GOLD_COLOR} />
        </mesh>
        <mesh position={[-0.55, 0.94, 0.54]}>
          <planeGeometry args={[1.76, 0.68]} />
          <meshBasicMaterial color={OBSIDIAN} />
        </mesh>
        <mesh position={[-0.55, 0.94, 0.545]}>
          <planeGeometry args={[1.25, 0.12]} />
          <meshBasicMaterial color={CHAMPAGNE_COLOR} />
        </mesh>
        <mesh position={[1.02, 0.72, 0]} castShadow>
          <boxGeometry args={[0.82, 0.88, 0.98]} />
          <meshStandardMaterial color={GOLD_COLOR} metalness={0.92} roughness={0.18} />
        </mesh>
        <mesh position={[1.44, 0.86, 0]}>
          <boxGeometry args={[0.04, 0.36, 0.84]} />
          <meshBasicMaterial color="#182C4A" />
        </mesh>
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
            <meshStandardMaterial color="#050912" metalness={0.4} roughness={0.7} />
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
      const scaleY = 1 + Math.sin(t * 1.4 + idx * 0.55) * 0.04;
      bar.scale.y = scaleY;
    });
    if (!isPaused && nodeGroupRef.current) {
      nodeGroupRef.current.rotation.y = Math.sin(t * 0.35) * 0.12;
    }
  });

  return (
    <group position={[48, 0, -14]}>
      <mesh position={[0, -0.15, 0]} receiveShadow>
        <cylinderGeometry args={[4.8, 5.0, 0.3, 64]} />
        <meshStandardMaterial color={OBSIDIAN} metalness={0.45} roughness={0.55} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.015, 0]}>
        <ringGeometry args={[4.5, 4.55, 64]} />
        <meshBasicMaterial color={GOLD_COLOR} transparent opacity={0.5} />
      </mesh>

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
              color={idx >= 4 ? GOLD_COLOR : OBSIDIAN_ELEVATED}
              metalness={idx >= 4 ? 0.92 : 0.55}
              roughness={idx >= 4 ? 0.18 : 0.35}
            />
          </mesh>
          <mesh position={[0, bar.h + 0.04, 0]}>
            <boxGeometry args={[0.58, 0.045, 0.58]} />
            <meshBasicMaterial color={CHAMPAGNE_COLOR} />
          </mesh>
        </group>
      ))}

      <mesh position={[-1.4, 3.65, 1.35]} rotation={[0, 0.25, 0]}>
        <planeGeometry args={[2.7, 1.35]} />
        <meshBasicMaterial map={analyticsTexture} />
      </mesh>

      <group ref={nodeGroupRef}>
        <lineSegments geometry={lineGeometry}>
          <lineBasicMaterial color={GOLD_COLOR} transparent opacity={0.48} />
        </lineSegments>
        {nodes.map((pos, idx) => (
          <mesh key={idx} position={pos}>
            <octahedronGeometry args={[0.14, 0]} />
            <meshStandardMaterial
              color={CHAMPAGNE_COLOR}
              emissive={GOLD_COLOR}
              emissiveIntensity={0.7}
              metalness={0.9}
              roughness={0.18}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}

/** Connecting Gold Spine Guiding the 4 Diorama Zones */
function ConnectingSpine() {
  const curveGeo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.02, 0),
      new THREE.Vector3(8, 0.02, -5),
      new THREE.Vector3(16, 0.02, -10),
      new THREE.Vector3(24, 0.02, -6),
      new THREE.Vector3(32, 0.02, -2),
      new THREE.Vector3(40, 0.02, -8),
      new THREE.Vector3(48, 0.02, -14),
    ]);
    return new THREE.TubeGeometry(curve, 96, 0.028, 8, false);
  }, []);

  useEffect(() => {
    return () => {
      curveGeo.dispose();
    };
  }, [curveGeo]);

  return (
    <mesh geometry={curveGeo}>
      <meshBasicMaterial color={GOLD_COLOR} transparent opacity={0.4} />
    </mesh>
  );
}

export function DestinyScene({ scrollProgressRef, isPaused }: DestinySceneProps) {
  const { camera, size } = useThree();
  const targetLookAt = useRef(new THREE.Vector3(DIORAMA_STOPS[0].lookAt[0] - 2.2, DIORAMA_STOPS[0].lookAt[1], DIORAMA_STOPS[0].lookAt[2]));
  const desiredPos = useRef(new THREE.Vector3(DIORAMA_STOPS[0].cameraPos[0] - 2.2, DIORAMA_STOPS[0].cameraPos[1], DIORAMA_STOPS[0].cameraPos[2]));
  const desiredLook = useRef(new THREE.Vector3(DIORAMA_STOPS[0].lookAt[0] - 2.2, DIORAMA_STOPS[0].lookAt[1], DIORAMA_STOPS[0].lookAt[2]));

  // Snap camera on mount with responsive Rule-of-Thirds offset
  useEffect(() => {
    const aspect = size.width / Math.max(size.height, 1);
    const offsetX = aspect >= 1.0 ? -2.2 : 0;
    camera.position.set(
      DIORAMA_STOPS[0].cameraPos[0] + offsetX,
      DIORAMA_STOPS[0].cameraPos[1],
      DIORAMA_STOPS[0].cameraPos[2]
    );
    camera.lookAt(
      DIORAMA_STOPS[0].lookAt[0] + offsetX,
      DIORAMA_STOPS[0].lookAt[1],
      DIORAMA_STOPS[0].lookAt[2]
    );
  }, [camera, size.width, size.height]);

  useFrame((state, delta) => {
    const p = THREE.MathUtils.clamp(scrollProgressRef.current, 0, 1);
    const totalSegments = DIORAMA_STOPS.length - 1;
    const scaled = p * totalSegments;
    const idx = Math.min(Math.floor(scaled), totalSegments - 1);
    const rawT = scaled - idx;
    const t = rawT * rawT * (3 - 2 * rawT);

    const from = DIORAMA_STOPS[idx];
    const to = DIORAMA_STOPS[idx + 1];

    const aspect = size.width / Math.max(size.height, 1);
    // Rule-of-thirds desktop shift: move camera & lookAt left so 3D subject frames in the right 55%
    const desktopOffsetX = aspect >= 1.0 ? -2.2 : 0;

    desiredPos.current.set(
      THREE.MathUtils.lerp(from.cameraPos[0], to.cameraPos[0], t) + desktopOffsetX,
      THREE.MathUtils.lerp(from.cameraPos[1], to.cameraPos[1], t),
      THREE.MathUtils.lerp(from.cameraPos[2], to.cameraPos[2], t)
    );

    if (aspect < 0.9) {
      desiredPos.current.z += 2.6;
      desiredPos.current.y += 0.6;
    }

    if (!isPaused) {
      const time = state.clock.elapsedTime;
      desiredPos.current.x += Math.sin(time * 0.42) * 0.16;
      desiredPos.current.y += Math.cos(time * 0.35) * 0.08;
    }

    desiredLook.current.set(
      THREE.MathUtils.lerp(from.lookAt[0], to.lookAt[0], t) + desktopOffsetX,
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
      <color attach="background" args={[NAVY_BG]} />
      <fog attach="fog" args={[NAVY_BG, 12, 34]} />

      {/* Crisp Studio Key, Rim & Accent Lighting */}
      <ambientLight intensity={0.35} color="#9BB6DF" />
      <directionalLight position={[10, 16, 10]} intensity={1.7} color="#FFF4D9" castShadow />
      <directionalLight position={[-10, 8, -10]} intensity={0.9} color="#5A82BA" />
      <pointLight position={[1, 4.5, 2.5]} intensity={14} distance={14} color={CHAMPAGNE_COLOR} />
      <pointLight position={[16, 5.5, -9]} intensity={14} distance={14} color={GOLD_COLOR} />
      <pointLight position={[32, 5.5, 0]} intensity={14} distance={14} color={CHAMPAGNE_COLOR} />
      <pointLight position={[48, 6.5, -12]} intensity={16} distance={16} color={GOLD_COLOR} />

      {/* Studio HDRI Reflections with Safe Procedural Fallback */}
      <EnvErrorBoundary fallback={<ProceduralStudioEnv />}>
        <Suspense fallback={<ProceduralStudioEnv />}>
          <Environment preset="studio" environmentIntensity={0.85} />
        </Suspense>
      </EnvErrorBoundary>

      {/* Dark Matte Architectural Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[24, -0.34, -6]} receiveShadow>
        <planeGeometry args={[140, 90]} />
        <meshStandardMaterial color={OBSIDIAN} metalness={0.18} roughness={0.88} />
      </mesh>

      {/* Grounding Contact Shadows Under Each Zone */}
      <ContactShadows position={[0, -0.31, 0]} frames={1} resolution={256} scale={12} blur={2.4} opacity={0.72} far={8} color="#02050B" />
      <ContactShadows position={[16, -0.31, -10]} frames={1} resolution={256} scale={12} blur={2.4} opacity={0.72} far={8} color="#02050B" />
      <ContactShadows position={[32, -0.31, -2]} frames={1} resolution={256} scale={15} blur={2.4} opacity={0.72} far={8} color="#02050B" />
      <ContactShadows position={[48, -0.31, -14]} frames={1} resolution={256} scale={13} blur={2.4} opacity={0.72} far={8} color="#02050B" />

      <ConnectingSpine />
      <ChessBriefZone isPaused={isPaused} />
      <BroadcastProductionZone isPaused={isPaused} />
      <OohActivationZone isPaused={isPaused} />
      <DigitalRoiZone isPaused={isPaused} />
    </>
  );
}
