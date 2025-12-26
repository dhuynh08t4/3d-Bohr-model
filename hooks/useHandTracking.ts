import React, { useEffect, useRef, useState, useCallback } from 'react';
import { FilesetResolver, HandLandmarker } from '@mediapipe/tasks-vision';
import { HandState } from '../types';

export const useHandTracking = (videoRef: React.RefObject<HTMLVideoElement>) => {
  const [isReady, setIsReady] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  // We use a ref for the state to allow direct access in the animation loop without re-renders
  const handStateRef = useRef<HandState>({
    isDetected: false,
    isPinching: false,
    pinchDistance: 0,
    cursorX: 0.5,
    cursorY: 0.5,
    handedness: 'Unknown'
  });

  const landmarkerRef = useRef<HandLandmarker | null>(null);
  const requestRef = useRef<number | null>(null);

  const PINCH_THRESHOLD = 0.05; // Distance threshold for pinch detection

  const initializeLandmarker = useCallback(async () => {
    try {
      const vision = await FilesetResolver.forVisionTasks(
        "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.0/wasm"
      );
      
      const landmarker = await HandLandmarker.createFromOptions(vision, {
        baseOptions: {
          modelAssetPath: `https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task`,
          delegate: "GPU"
        },
        runningMode: "VIDEO",
        numHands: 1
      });

      landmarkerRef.current = landmarker;
      setIsReady(true);
    } catch (e) {
      console.error("Error initializing hand landmarker:", e);
      setError("Failed to load hand tracking model.");
    }
  }, []);

  const predict = useCallback(() => {
    if (!landmarkerRef.current || !videoRef.current || videoRef.current.readyState !== 4) {
      requestRef.current = requestAnimationFrame(predict);
      return;
    }

    const video = videoRef.current;
    const startTimeMs = performance.now();
    const results = landmarkerRef.current.detectForVideo(video, startTimeMs);

    if (results.landmarks && results.landmarks.length > 0) {
      const landmarks = results.landmarks[0];
      
      // Index finger tip (8) and Thumb tip (4)
      const indexTip = landmarks[8];
      const thumbTip = landmarks[4];

      // Calculate distance between index and thumb
      const distance = Math.sqrt(
        Math.pow(indexTip.x - thumbTip.x, 2) +
        Math.pow(indexTip.y - thumbTip.y, 2)
      );

      // Determine pinch state
      const isPinching = distance < PINCH_THRESHOLD;

      // Calculate cursor position (midpoint between fingers or just index tip)
      // Mirror X because webcam is mirrored
      const cursorX = 1 - indexTip.x; 
      const cursorY = indexTip.y;

      handStateRef.current = {
        isDetected: true,
        isPinching,
        pinchDistance: distance,
        cursorX,
        cursorY,
        handedness: results.handedness[0][0].categoryName as 'Left' | 'Right'
      };
    } else {
      handStateRef.current = {
        ...handStateRef.current,
        isDetected: false,
        isPinching: false
      };
    }

    requestRef.current = requestAnimationFrame(predict);
  }, [videoRef]);

  useEffect(() => {
    initializeLandmarker();
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
      landmarkerRef.current?.close();
    };
  }, [initializeLandmarker]);

  const startTracking = useCallback(async () => {
    if (!videoRef.current || !isReady) return;

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { 
          width: 640,
          height: 480,
          facingMode: "user"
        } 
      });
      
      videoRef.current.srcObject = stream;
      videoRef.current.addEventListener('loadeddata', predict);
    } catch (e) {
      console.error("Error accessing camera:", e);
      setError("Camera permission denied or not available.");
    }
  }, [isReady, videoRef, predict]);

  return { isReady, error, handStateRef, startTracking };
};