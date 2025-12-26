import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Line, Sphere, Icosahedron } from '@react-three/drei';
import { ChemicalElement } from '../types';

interface AtomModelProps {
  element: ChemicalElement;
  baseScale?: number;
}

const Electron = ({ radius, speed, offset, color }: { radius: number; speed: number; offset: number; color: string }) => {
  const ref = useRef<THREE.Mesh>(null);
  
  useFrame((state, delta) => {
    if (ref.current) {
      const time = state.clock.getElapsedTime();
      // Orbit logic
      const angle = time * speed + offset;
      ref.current.position.x = Math.cos(angle) * radius;
      ref.current.position.z = Math.sin(angle) * radius;
      
      // Self rotation to show off the 3D shape (Tạo khối)
      ref.current.rotation.x += delta * 2;
      ref.current.rotation.y += delta * 3;
    }
  });

  return (
    <mesh ref={ref} castShadow receiveShadow>
      {/* Use Icosahedron (low poly sphere) to make it look like a solid gem/block */}
      <icosahedronGeometry args={[0.1, 0]} />
      <meshStandardMaterial 
        color="#22d3ee" // Cyan-400
        emissive="#0891b2" // Cyan-600
        emissiveIntensity={0.5} 
        roughness={0.2}
        metalness={0.8}
      />
    </mesh>
  );
};

const ElectronShell = ({ radius, count, speed }: { radius: number; count: number; speed: number }) => {
  const electrons = useMemo(() => {
    return new Array(count).fill(0).map((_, i) => ({
      offset: (i / count) * Math.PI * 2, // Distribute evenly
      key: i
    }));
  }, [count]);

  const groupRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
      if (groupRef.current) {
          // Add a slight wobble to the shell plane for 3D effect
          groupRef.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.2 + radius) * 0.2;
          groupRef.current.rotation.y = Math.cos(state.clock.getElapsedTime() * 0.1) * 0.1;
      }
  });

  return (
    <group ref={groupRef}>
      {/* Orbital Ring */}
      <Line
        points={new THREE.EllipseCurve(0, 0, radius, radius, 0, 2 * Math.PI, false, 0).getPoints(64)}
        color="rgba(255,255,255,0.2)"
        lineWidth={1}
        rotation={[Math.PI / 2, 0, 0]}
        transparent
        opacity={0.3}
      />
      
      {/* Electrons */}
      {electrons.map((e) => (
        <Electron key={e.key} radius={radius} speed={speed} offset={e.offset} color="#00ffff" />
      ))}
    </group>
  );
};

export const AtomModel: React.FC<AtomModelProps> = ({ element, baseScale = 1 }) => {
  const nucleusRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (nucleusRef.current) {
      // Pulse animation for nucleus
      const scale = 1 + Math.sin(state.clock.getElapsedTime() * 2) * 0.05;
      nucleusRef.current.scale.setScalar(scale);
    }
  });

  return (
    <group>
      {/* Nucleus */}
      <Sphere ref={nucleusRef} args={[0.5, 32, 32]} castShadow receiveShadow>
        <meshStandardMaterial 
            color={element.color} 
            roughness={0.2} 
            metalness={0.8} 
            emissive={element.color}
            emissiveIntensity={0.3}
        />
      </Sphere>

      {/* Electron Shells */}
      {element.shells.map((count, index) => {
        // Radius increases with shell index
        const radius = 1.4 + index * 1.0;
        // Outer shells move slower
        const speed = 1.5 / (index + 1);
        
        return (
            <group key={index} rotation={[Math.random() * Math.PI, Math.random() * Math.PI, 0]}> 
                <ElectronShell radius={radius} count={count} speed={speed} />
            </group>
        );
      })}
    </group>
  );
};