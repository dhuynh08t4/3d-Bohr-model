import React, { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, ContactShadows, OrbitControls, useGLTF, Html, Center, Stars } from '@react-three/drei';
import * as THREE from 'three';
import { HandState, InteractionMode, ModelSettings, ChemicalElement, AtomViewMode } from '../types';
import { AtomModel } from './AtomModel';

// Default model component (TorusKnot) if no custom model is loaded
const DefaultModel = ({ color, metalness, roughness, ...props }: any) => {
  return (
    <mesh {...props} castShadow receiveShadow>
      <torusKnotGeometry args={[1, 0.3, 128, 16]} />
      <meshStandardMaterial 
        color={color} 
        metalness={metalness} 
        roughness={roughness} 
      />
    </mesh>
  );
};

// Component to handle uploaded GLB/GLTF models
const UploadedModel = ({ url, color, metalness, roughness, ...props }: any) => {
  const { scene } = useGLTF(url) as any;
  
  // Clone scene to avoid mutation issues if reused
  const clone = React.useMemo(() => scene.clone(), [scene]);

  useEffect(() => {
    clone.traverse((child: any) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        // Optionally apply custom material properties to the existing material
        if (mesh.material instanceof THREE.MeshStandardMaterial) {
           mesh.material.color = new THREE.Color(color);
           mesh.material.metalness = metalness;
           mesh.material.roughness = roughness;
        }
      }
    });
  }, [clone, color, metalness, roughness]);

  return <primitive object={clone} {...props} />;
};

interface ControlledModelProps {
  handStateRef: React.MutableRefObject<HandState>;
  interactionMode: InteractionMode;
  modelUrl: string | null;
  selectedElement: ChemicalElement | null;
  settings: ModelSettings;
  enableHandControl: boolean;
  viewMode: AtomViewMode;
}

const ControlledModel: React.FC<ControlledModelProps> = ({ 
  handStateRef, 
  interactionMode, 
  modelUrl, 
  selectedElement,
  settings,
  enableHandControl,
  viewMode
}) => {
  const groupRef = useRef<THREE.Group>(null);
  
  // Targets for smoothing (Lerp)
  const targetPosition = useRef(new THREE.Vector3(0, 0, 0));
  const targetRotation = useRef(new THREE.Euler(0, 0, 0));
  const targetScale = useRef(new THREE.Vector3(1, 1, 1));

  // Store previous pinch position to calculate deltas
  const prevCursor = useRef<{ x: number, y: number } | null>(null);

  // Initialize scale target from settings
  useEffect(() => {
      targetScale.current.setScalar(settings.scale);
  }, [settings.scale]);

  // Reset transform when model/element changes
  useEffect(() => {
      targetPosition.current.set(0, 0, 0);
      targetRotation.current.set(0, 0, 0);
      targetScale.current.setScalar(settings.scale);
      
      // Immediate reset of the group to avoid lerp catch-up visual artifact on switch
      if (groupRef.current) {
          groupRef.current.position.set(0, 0, 0);
          groupRef.current.rotation.set(0, 0, 0);
          groupRef.current.scale.setScalar(settings.scale);
      }
  }, [modelUrl, selectedElement]); // Don't depend on settings.scale here to avoid reset on slide

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    
    // 1. UPDATE TARGETS BASED ON INPUT OR AUTO-ROTATION
    if (enableHandControl) {
       const hand = handStateRef.current;
       
       if (hand.isDetected && hand.isPinching) {
         if (prevCursor.current) {
           const dx = hand.cursorX - prevCursor.current.x;
           const dy = hand.cursorY - prevCursor.current.y;
           
           const ROTATION_SENSITIVITY = 4;
           const MOVE_SENSITIVITY = 8;
           const SCALE_SENSITIVITY = 3;

           if (interactionMode === InteractionMode.ROTATE) {
             targetRotation.current.y += dx * ROTATION_SENSITIVITY;
             targetRotation.current.x += dy * ROTATION_SENSITIVITY;
           } else if (interactionMode === InteractionMode.SCALE) {
             const scaleFactor = 1 + dy * SCALE_SENSITIVITY;
             targetScale.current.multiplyScalar(scaleFactor);
             targetScale.current.clampScalar(0.2, 5);
           } else if (interactionMode === InteractionMode.MOVE) {
              targetPosition.current.x += dx * MOVE_SENSITIVITY;
              targetPosition.current.y -= dy * MOVE_SENSITIVITY;
           }
         }
         // Update reference
         prevCursor.current = { x: hand.cursorX, y: hand.cursorY };
       } else {
         // Reset reference when not pinching
         prevCursor.current = null;
         
         // Idle float when detected but not interacting
         if (hand.isDetected) {
            targetRotation.current.y += delta * 0.2;
         }
       }
    } else {
        // Auto-rotation if idle (only if not an atom, atoms manage their own animation mostly)
        // We still rotate the whole atom group slightly for better 3D effect
        if (!selectedElement) {
           targetRotation.current.y += delta * settings.rotationSpeed * 0.5;
        } else {
           // Slower rotation for atoms
           targetRotation.current.y += delta * 0.1;
        }
    }

    // 2. SMOOTH INTERPOLATION (LERP)
    // The damping factor determines smoothness. Lower = smoother/slower.
    const damping = enableHandControl ? 0.1 : 0.05; 
    
    groupRef.current.position.lerp(targetPosition.current, damping);
    groupRef.current.scale.lerp(targetScale.current, damping);
    
    // Euler lerp (simple approach)
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotation.current.x, damping);
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotation.current.y, damping);
    groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, targetRotation.current.z, damping);
  });

  // Determine what to render
  const renderContent = () => {
    if (selectedElement) {
        return <AtomModel element={selectedElement} viewMode={viewMode} />;
    }
    if (modelUrl) {
        return (
            <UploadedModel 
                url={modelUrl} 
                color={settings.color}
                metalness={settings.metalness}
                roughness={settings.roughness}
            />
        );
    }
    return (
        <DefaultModel 
            color={settings.color}
            metalness={settings.metalness}
            roughness={settings.roughness}
        />
    );
  };

  return (
    <group ref={groupRef}>
      <Center>
        {renderContent()}
      </Center>
    </group>
  );
};

interface SceneContainerProps {
  handStateRef: React.MutableRefObject<HandState>;
  modelUrl: string | null;
  selectedElement: ChemicalElement | null;
  settings: ModelSettings;
  envPreset: string;
  enableHandControl: boolean;
  interactionMode: InteractionMode;
  viewMode: AtomViewMode;
}

export const SceneContainer: React.FC<SceneContainerProps> = ({
  handStateRef,
  modelUrl,
  selectedElement,
  settings,
  envPreset,
  enableHandControl,
  interactionMode,
  viewMode
}) => {
  return (
    <Canvas shadows camera={{ position: [0, 0, 6], fov: 50 }}>
      {/* Add Stars if it's an atom for better vibe */}
      {selectedElement && <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />}
      
      <Environment preset={envPreset as any} />
      <ambientLight intensity={0.5} />
      <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} castShadow intensity={1} />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="blue" />
      
      <ControlledModel 
        handStateRef={handStateRef}
        interactionMode={interactionMode}
        modelUrl={modelUrl}
        selectedElement={selectedElement}
        settings={settings}
        enableHandControl={enableHandControl}
        viewMode={viewMode}
      />

      <ContactShadows position={[0, -2, 0]} opacity={0.4} scale={10} blur={2.5} far={4} />
      
      {/* Enable OrbitControls as fallback or when Hand Control is disabled */}
      <OrbitControls enabled={!enableHandControl} makeDefault />
    </Canvas>
  );
};