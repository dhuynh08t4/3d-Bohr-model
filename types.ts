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
  shells: number[]; // e.g., Carbon [2, 4]
  color: string;
}