import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Line, Sphere, Icosahedron } from '@react-three/drei';
import { ChemicalElement, AtomViewMode } from '../types';
import { parseElectronConfiguration, OrbitalData } from '../utils/chemistry';

interface AtomModelProps {
  element: ChemicalElement;
  viewMode: AtomViewMode;
}

// --- BOHR MODEL COMPONENTS ---

const BohrElectron = ({ radius, speed, offset }: { radius: number; speed: number; offset: number }) => {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state, delta) => {
    if (ref.current) {
      const time = state.clock.getElapsedTime();
      const angle = time * speed + offset;
      ref.current.position.x = Math.cos(angle) * radius;
      ref.current.position.z = Math.sin(angle) * radius;
      ref.current.rotation.x += delta * 2;
      ref.current.rotation.y += delta * 3;
    }
  });
  return (
    <mesh ref={ref} castShadow receiveShadow>
      <icosahedronGeometry args={[0.08, 0]} />
      <meshStandardMaterial color="#22d3ee" emissive="#0891b2" emissiveIntensity={0.5} roughness={0.2} metalness={0.8} />
    </mesh>
  );
};

const BohrShell = ({ radius, count, speed }: { radius: number; count: number; speed: number }) => {
  const electrons = useMemo(() => new Array(count).fill(0).map((_, i) => ({
    offset: (i / count) * Math.PI * 2, key: i
  })), [count]);
  
  const groupRef = useRef<THREE.Group>(null);
  useFrame((state) => {
      if (groupRef.current) {
          groupRef.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.2 + radius) * 0.2;
          groupRef.current.rotation.y = Math.cos(state.clock.getElapsedTime() * 0.1) * 0.1;
      }
  });

  return (
    <group ref={groupRef}>
      <Line points={new THREE.EllipseCurve(0, 0, radius, radius, 0, 2 * Math.PI, false, 0).getPoints(64)} color="rgba(255,255,255,0.2)" lineWidth={1} rotation={[Math.PI / 2, 0, 0]} transparent opacity={0.3} />
      {electrons.map((e) => <BohrElectron key={e.key} radius={radius} speed={speed} offset={e.offset} />)}
    </group>
  );
};

// --- ORBITAL MODEL COMPONENTS ---

// Shared material for orbitals (Glassy/Holographic look)
const orbitalMaterial = new THREE.MeshPhysicalMaterial({
    color: '#60a5fa', // Blue-400
    roughness: 0.1,
    metalness: 0.1,
    transmission: 0.6, // Glass-like
    thickness: 0.5,
    transparent: true,
    opacity: 0.4,
    side: THREE.DoubleSide,
    depthWrite: false, // Allow seeing through multiple layers
    blending: THREE.AdditiveBlending
});

const SOrbital = ({ size, color }: { size: number, color: string }) => {
    // S orbital is a simple sphere
    return (
        <mesh scale={size}>
            <sphereGeometry args={[1, 32, 32]} />
            <primitive object={orbitalMaterial} attach="material" color={color} />
        </mesh>
    );
};

const POrbital = ({ size, axis, color }: { size: number, axis: 'x' | 'y' | 'z', color: string }) => {
    // P orbital is a dumbbell shape (two lobes)
    const groupRef = useRef<THREE.Group>(null);
    
    const rotation: [number, number, number] = 
        axis === 'x' ? [0, 0, Math.PI / 2] :
        axis === 'y' ? [0, 0, 0] :
        [Math.PI / 2, 0, 0];

    return (
        <group ref={groupRef} rotation={rotation} scale={size}>
            {/* Top Lobe */}
            <mesh position={[0, 0.7, 0]} scale={[0.6, 0.8, 0.6]}>
                <sphereGeometry args={[1, 32, 32]} />
                <primitive object={orbitalMaterial} attach="material" color={color} />
            </mesh>
            {/* Bottom Lobe */}
            <mesh position={[0, -0.7, 0]} scale={[0.6, 0.8, 0.6]}>
                <sphereGeometry args={[1, 32, 32]} />
                <primitive object={orbitalMaterial} attach="material" color={color} />
            </mesh>
        </group>
    );
};

const DOrbital = ({ size, color }: { size: number, color: string }) => {
    // Simplified D orbital (Clover shape / 4 lobes)
    return (
        <group scale={size}>
             <group rotation={[0, 0, Math.PI/4]}>
                <POrbital size={0.8} axis="y" color={color} />
                <POrbital size={0.8} axis="x" color={color} />
             </group>
        </group>
    )
}

const OrbitalVisualizer = ({ config }: { config: OrbitalData[] }) => {
    return (
        <group>
            {config.map((orb, index) => {
                // Determine scale based on Principal Quantum Number (n)
                const scale = 0.5 + (orb.n * 0.8);
                
                // Color mapping based on subshell type
                const color = 
                    orb.type === 's' ? '#f472b6' : // Pink
                    orb.type === 'p' ? '#60a5fa' : // Blue
                    orb.type === 'd' ? '#fbbf24' : // Amber
                    '#a78bfa'; // Violet (f)

                return (
                    <group key={`${orb.n}${orb.type}-${index}`}>
                        {orb.type === 's' && <SOrbital size={scale} color={color} />}
                        
                        {orb.type === 'p' && (
                            <group>
                                {/* P orbitals always come in sets of 3 (px, py, pz) */}
                                {/* We visualize them all to show the full subshell */}
                                <POrbital size={scale} axis="x" color={color} />
                                <POrbital size={scale} axis="y" color={color} />
                                <POrbital size={scale} axis="z" color={color} />
                            </group>
                        )}
                         
                        {orb.type === 'd' && (
                             <group rotation={[Math.random(), Math.random(), 0]}>
                                 <DOrbital size={scale} color={color} />
                                 <DOrbital size={scale} color={color} />
                             </group>
                        )}
                        
                        {/* F-orbitals are complex, treat as a larger spherical cloud for visual simplicity */}
                        {orb.type === 'f' && (
                             <mesh scale={scale * 1.2}>
                                <sphereGeometry args={[1, 16, 16]} />
                                <primitive object={orbitalMaterial} attach="material" color={color} wireframe />
                            </mesh>
                        )}
                    </group>
                );
            })}
        </group>
    );
};

export const AtomModel: React.FC<AtomModelProps> = ({ element, viewMode }) => {
  const nucleusRef = useRef<THREE.Mesh>(null);

  // Parse configuration for orbital view
  const orbitalConfig = useMemo(() => {
      if (viewMode === AtomViewMode.ORBITAL) {
          return parseElectronConfiguration(element.electronConfiguration);
      }
      return [];
  }, [element, viewMode]);

  useFrame((state) => {
    if (nucleusRef.current) {
      const scale = 0.5 + Math.sin(state.clock.getElapsedTime() * 3) * 0.02;
      nucleusRef.current.scale.setScalar(scale);
    }
  });

  return (
    <group>
      {/* Nucleus (Common to both) */}
      <Sphere ref={nucleusRef} args={[0.3, 32, 32]} castShadow receiveShadow>
        <meshStandardMaterial 
            color={element.color} 
            roughness={0.2} 
            metalness={0.8} 
            emissive={element.color}
            emissiveIntensity={0.5}
        />
      </Sphere>

      {/* BOHR VIEW */}
      {viewMode === AtomViewMode.BOHR && element.shells.map((count, index) => {
        const radius = 1.4 + index * 1.0;
        const speed = 1.5 / (index + 1);
        return (
            <group key={`bohr-${index}`} rotation={[Math.random() * Math.PI * 0.1, Math.random() * Math.PI * 0.1, 0]}> 
                <BohrShell radius={radius} count={count} speed={speed} />
            </group>
        );
      })}

      {/* ORBITAL VIEW */}
      {viewMode === AtomViewMode.ORBITAL && (
          <OrbitalVisualizer config={orbitalConfig} />
      )}
    </group>
  );
};