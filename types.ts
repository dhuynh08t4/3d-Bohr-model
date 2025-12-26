export interface HandLandmark {
  x: number;
  y: number;
  z: number;
}

export interface HandResult {
  landmarks: HandLandmark[][];
  worldLandmarks: HandLandmark[][];
}

export interface HandState {
  isDetected: boolean;
  isPinching: boolean;
  pinchDistance: number;
  cursorX: number; // Normalized 0-1
  cursorY: number; // Normalized 0-1
  handedness: 'Left' | 'Right' | 'Unknown';
}

export enum InteractionMode {
  ROTATE = 'ROTATE',
  SCALE = 'SCALE',
  MOVE = 'MOVE'
}

export enum AtomViewMode {
  BOHR = 'BOHR', // Classical planetary model
  ORBITAL = 'ORBITAL' // Quantum mechanical cloud model
}

export interface ModelSettings {
  color: string;
  metalness: number;
  roughness: number;
  scale: number;
  rotationSpeed: number;
}

export interface EnvironmentSettings {
  preset: string;
  background: string;
  intensity: number;
}

export interface ChemicalElement {
  atomicNumber: number;
  symbol: string;
  name: string;
  shells: number[]; 
  electronConfiguration: string; // e.g., "[He] 2s2 2p4"
  color: string;
}