// @ts-nocheck
import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Float, Grid, Environment } from '@react-three/drei';

// Corporate Color Palette for ONGC Theme
const COLORS = {
  navy: '#071B2E',
  midnight: '#0B2740',
  teal: '#1E40AF', // Deep Blue (Visible)
  cyan: '#3B82F6', // Blue (Visible)
  glow: '#E6F7FF',
};

// 1. Flowing Energy Waves (Offshore/Pipeline flows)
function EnergyWaves() {
  const lineCount = 40;
  const pointsPerLine = 200;
  const linesRef = useRef<THREE.LineSegments>(null);

  // Pre-calculate positions and colors once to prevent garbage collection
  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(lineCount * pointsPerLine * 3);
    const col = new Float32Array(lineCount * pointsPerLine * 3);
    
    const color1 = new THREE.Color(COLORS.teal);
    const color2 = new THREE.Color(COLORS.cyan);
    const tempColor = new THREE.Color();
    
    for (let i = 0; i < lineCount; i++) {
      for (let j = 0; j < pointsPerLine; j++) {
        const idx = (i * pointsPerLine + j) * 3;
        pos[idx] = (j / pointsPerLine) * 120 - 60; // X spread
        pos[idx + 1] = 0; // Y (calculated in useFrame)
        pos[idx + 2] = (i / lineCount) * 50 - 25; // Z depth
        
        // Gradient effect
        tempColor.lerpColors(color1, color2, j / pointsPerLine);
        tempColor.toArray(col, idx);
      }
    }
    return { positions: pos, colors: col };
  }, []);

  useFrame((state) => {
    if (!linesRef.current) return;
    const time = state.clock.getElapsedTime();
    const pos = linesRef.current.geometry.attributes.position.array as Float32Array;
    
    for (let i = 0; i < lineCount; i++) {
      for (let j = 0; j < pointsPerLine; j++) {
        const idx = (i * pointsPerLine + j) * 3;
        const x = pos[idx];
        const z = pos[idx + 2];
        
        // Smooth sinusoidal flowing energy wave
        pos[idx + 1] = 
          Math.sin(x * 0.05 + time * 0.4 + i) * 2 + 
          Math.cos(z * 0.1 - time * 0.2) * 1.5 - 5;
      }
    }
    linesRef.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <lineSegments ref={linesRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={positions.length / 3} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-color" count={colors.length / 3} array={colors} itemSize={3} />
      </bufferGeometry>
      <lineBasicMaterial vertexColors transparent opacity={0.8} blending={THREE.AdditiveBlending} />
    </lineSegments>
  );
}

// 2. 3D Network Infrastructure
function NetworkInfrastructure({ isLightMode }: { isLightMode: boolean }) {
  const nodeCount = 350; // Increased density for more squares and lines
  const maxDistance = 14;
  const pointsRef = useRef<THREE.Points>(null);
  const linesRef = useRef<THREE.LineSegments>(null);
  
  const { positions, velocities } = useMemo(() => {
    const pos = new Float32Array(nodeCount * 3);
    const vel = new Float32Array(nodeCount * 3);
    for (let i = 0; i < nodeCount * 3; i++) {
      pos[i] = (Math.random() - 0.5) * 80; // Spread wider for large screens
      vel[i] = (Math.random() - 0.5) * 0.015; // Slow, drifting nodes
    }
    return { positions: pos, velocities: vel };
  }, []);

  const linePositions = useMemo(() => new Float32Array(nodeCount * nodeCount * 3), []);

  useFrame(() => {
    if (!pointsRef.current || !linesRef.current) return;
    
    const pos = pointsRef.current.geometry.attributes.position.array as Float32Array;
    let lineIdx = 0;
    
    // Update node positions with slow drift
    for (let i = 0; i < nodeCount; i++) {
      const idx = i * 3;
      pos[idx] += velocities[idx];
      pos[idx + 1] += velocities[idx + 1];
      pos[idx + 2] += velocities[idx + 2];
      
      // Soft boundaries
      if (Math.abs(pos[idx]) > 40) velocities[idx] *= -1;
      if (Math.abs(pos[idx + 1]) > 25) velocities[idx + 1] *= -1;
      if (Math.abs(pos[idx + 2]) > 30) velocities[idx + 2] *= -1;
      
      // Connect nearby nodes dynamically
      for (let j = i + 1; j < nodeCount; j++) {
        const jdx = j * 3;
        const dx = pos[idx] - pos[jdx];
        const dy = pos[idx + 1] - pos[jdx + 1];
        const dz = pos[idx + 2] - pos[jdx + 2];
        const distSq = dx * dx + dy * dy + dz * dz;
        
        if (distSq < maxDistance * maxDistance) {
          linePositions[lineIdx++] = pos[idx];
          linePositions[lineIdx++] = pos[idx + 1];
          linePositions[lineIdx++] = pos[idx + 2];
          linePositions[lineIdx++] = pos[jdx];
          linePositions[lineIdx++] = pos[jdx + 1];
          linePositions[lineIdx++] = pos[jdx + 2];
        }
      }
    }
    
    pointsRef.current.geometry.attributes.position.needsUpdate = true;
    
    linesRef.current.geometry.setAttribute('position', new THREE.BufferAttribute(linePositions.slice(0, lineIdx), 3));
    linesRef.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <group>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" count={nodeCount} array={positions} itemSize={3} />
        </bufferGeometry>
        <pointsMaterial color={isLightMode ? "#00008B" : COLORS.glow} size={0.3} transparent opacity={1} sizeAttenuation />
      </points>
      <lineSegments ref={linesRef}>
        <bufferGeometry />
        <lineBasicMaterial color={isLightMode ? "#000000" : COLORS.cyan} transparent opacity={isLightMode ? 0.3 : 0.6} blending={isLightMode ? THREE.NormalBlending : THREE.AdditiveBlending} />
      </lineSegments>
    </group>
  );
}

// 3. Glassmorphism Layers (Floating translucent panels)
function FloatingPanels() {
  return (
    <group>
      {/* Background depth panel */}
      <Float speed={1} rotationIntensity={0.1} floatIntensity={0.5} position={[-20, 5, -15]}>
        <mesh>
          <boxGeometry args={[10, 15, 0.2]} />
          <meshPhysicalMaterial color={COLORS.midnight} transmission={0.9} opacity={1} roughness={0.4} thickness={2} />
        </mesh>
      </Float>
      {/* Midground panel */}
      <Float speed={1.5} rotationIntensity={0.05} floatIntensity={0.8} position={[15, -2, -8]}>
        <mesh>
          <boxGeometry args={[12, 8, 0.2]} />
          <meshPhysicalMaterial color={COLORS.teal} transmission={0.9} opacity={0.8} roughness={0.2} thickness={1} />
        </mesh>
      </Float>
      {/* Foreground panel */}
      <Float speed={0.8} rotationIntensity={0.15} floatIntensity={0.3} position={[0, -10, -5]}>
        <mesh>
          <boxGeometry args={[20, 5, 0.2]} />
          <meshPhysicalMaterial color={COLORS.cyan} transmission={0.8} opacity={0.3} roughness={0.1} thickness={0.5} />
        </mesh>
      </Float>
    </group>
  );
}

// Main Scene Component
export default function ParticleBackground({ isLightMode }: { isLightMode: boolean }) {
  const bgColor = isLightMode ? '#FCFBF4' : COLORS.navy;
  const gridColor = isLightMode ? '#CBD5E1' : COLORS.midnight;
  const gridLines = isLightMode ? '#94A3B8' : COLORS.teal;

  return (
    <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden bg-transparent">
      <Canvas camera={{ position: [0, 0, 30], fov: 60 }} gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}>
        <color attach="background" args={[bgColor]} />
        <fog attach="fog" args={[bgColor, 15, 60]} />
        
        {/* Soft lighting */}
        <ambientLight intensity={isLightMode ? 1.5 : 0.8} color={COLORS.glow} />
        <spotLight position={[0, 20, 0]} angle={0.5} penumbra={1} intensity={1.5} color={COLORS.cyan} />
        
        <NetworkInfrastructure isLightMode={isLightMode} />
        

        
        {/* Required for MeshPhysicalMaterial transmission (Glassmorphism) */}
        <Environment preset="city" />
      </Canvas>
    </div>
  );
}
