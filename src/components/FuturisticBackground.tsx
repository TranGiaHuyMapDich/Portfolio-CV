'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { useMemo, useRef, useState } from 'react';
import * as THREE from 'three';

function NetworkScene() {
  const groupRef = useRef<THREE.Group>(null);
  const nodesRef = useRef<THREE.Group>(null);
  const linesRef = useRef<THREE.LineSegments>(null);
  
  // Tạo network nodes
  const nodes = useMemo(() => {
    const nodePositions: [number, number, number][] = [];
    const nodeCount = 15;
    for (let i = 0; i < nodeCount; i++) {
      nodePositions.push([
        (Math.random() - 0.5) * 6,
        (Math.random() - 0.5) * 6,
        (Math.random() - 0.5) * 6,
      ]);
    }
    return nodePositions;
  }, []);

  // Tạo đường kết nối giữa nodes
  const lineGeometry = useMemo(() => {
    const geometry = new THREE.BufferGeometry();
    const positions: number[] = [];
    
    nodes.forEach((node, i) => {
      // Kết nối mỗi node với 3-4 nodes gần nhất
      const distances = nodes.map((other, j) => ({
        distance: Math.hypot(
          node[0] - other[0],
          node[1] - other[1],
          node[2] - other[2]
        ),
        index: j,
      }));
      
      distances
        .sort((a, b) => a.distance - b.distance)
        .slice(1, 4)
        .forEach(({ index: j }) => {
          positions.push(node[0], node[1], node[2]);
          positions.push(nodes[j][0], nodes[j][1], nodes[j][2]);
        });
    });
    
    geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(positions), 3));
    return geometry;
  }, [nodes]);

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.08;
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.15;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Network connections */}
      <lineSegments ref={linesRef} geometry={lineGeometry}>
        <lineBasicMaterial color="#38bdf8" transparent opacity={0.5} linewidth={2} />
      </lineSegments>

      {/* Network nodes */}
      <group ref={nodesRef}>
        {nodes.map((position, i) => (
          <mesh key={i} position={position as [number, number, number]}>
            <sphereGeometry args={[0.15, 16, 16]} />
            <meshStandardMaterial
              color={i === 0 ? '#06b6d4' : '#38bdf8'}
              emissive={i === 0 ? '#164e63' : '#0f766e'}
              metalness={0.9}
              roughness={0.1}
            />
          </mesh>
        ))}
      </group>

      {/* Center core node */}
      <mesh position={[0, 0, 0]}>
        <octahedronGeometry args={[0.3, 2]} />
        <meshStandardMaterial
          color="#06b6d4"
          emissive="#164e63"
          metalness={1}
          roughness={0}
        />
      </mesh>

      {/* Lights */}
      <pointLight position={[2, 2, 2]} intensity={2} color="#38bdf8" />
      <pointLight position={[-2, -2, -2]} intensity={1.5} color="#06b6d4" />
      <pointLight position={[0, 0, 0]} intensity={1} color="#0f766e" />
    </group>
  );
}

export default function FuturisticBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[3, 3, 3]} intensity={1} />
        <NetworkScene />
      </Canvas>
    </div>
  );
}
