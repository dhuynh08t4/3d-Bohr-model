import React, { useState, useRef, useEffect } from 'react';
import { useHandTracking } from './hooks/useHandTracking';
import { SceneContainer } from './components/SceneContainer';
import { UIOverlay } from './components/UIOverlay';
import { InteractionMode, ModelSettings, ChemicalElement, AtomViewMode } from './types';

const App: React.FC = () => {
  // Video ref for MediaPipe (hidden)
  const videoRef = useRef<HTMLVideoElement>(null);
  
  // Hand tracking hook
  const { isReady, error, handStateRef, startTracking } = useHandTracking(videoRef);
  
  // App State
  const [isTracking, setIsTracking] = useState(false);
  const [enableHandControl, setEnableHandControl] = useState(false);
  const [modelUrl, setModelUrl] = useState<string | null>(null);
  const [interactionMode, setInteractionMode] = useState<InteractionMode>(InteractionMode.ROTATE);
  const [envPreset, setEnvPreset] = useState<string>('city');
  const [selectedElement, setSelectedElement] = useState<ChemicalElement | null>(null);
  
  // New state for Atom View Mode
  const [viewMode, setViewMode] = useState<AtomViewMode>(AtomViewMode.BOHR);
  
  const [settings, setSettings] = useState<ModelSettings>({
    color: '#6366f1', // Indigo-500
    metalness: 0.5,
    roughness: 0.2,
    scale: 1,
    rotationSpeed: 0.5
  });

  const handleStartTracking = async () => {
    await startTracking();
    setIsTracking(true);
    setEnableHandControl(true);
  };

  const handleFileUpload = (file: File) => {
    // Revoke old URL to free memory if exists
    if (modelUrl) URL.revokeObjectURL(modelUrl);
    
    const url = URL.createObjectURL(file);
    setModelUrl(url);
    // Deselect element if uploading a file
    setSelectedElement(null);
  };

  const handleElementSelect = (element: ChemicalElement | null) => {
    setSelectedElement(element);
    // Reset scale to 1 when switching elements for better default view
    if (element) {
        setSettings(prev => ({ ...prev, scale: 1 }));
    }
  };

  // Cleanup object URL on unmount
  useEffect(() => {
    return () => {
      if (modelUrl) URL.revokeObjectURL(modelUrl);
    };
  }, [modelUrl]);

  return (
    <div className="relative w-full h-screen bg-slate-950 overflow-hidden">
      {/* Hidden Video for MediaPipe */}
      <video 
        ref={videoRef} 
        className="absolute top-0 left-0 w-px h-px opacity-0 pointer-events-none" 
        playsInline 
        autoPlay 
        muted
      />
      
      {/* 3D Scene */}
      <SceneContainer 
        handStateRef={handStateRef}
        modelUrl={modelUrl}
        selectedElement={selectedElement}
        settings={settings}
        envPreset={envPreset}
        enableHandControl={enableHandControl}
        interactionMode={interactionMode}
        viewMode={viewMode}
      />

      {/* UI Overlay */}
      <UIOverlay 
        isReady={isReady}
        error={error}
        isTracking={isTracking}
        onStartTracking={handleStartTracking}
        handStateRef={handStateRef}
        settings={settings}
        onSettingsChange={(newSettings) => setSettings(prev => ({ ...prev, ...newSettings }))}
        interactionMode={interactionMode}
        onInteractionModeChange={setInteractionMode}
        onFileUpload={handleFileUpload}
        enableHandControl={enableHandControl}
        onToggleHandControl={setEnableHandControl}
        envPreset={envPreset}
        onEnvChange={setEnvPreset}
        selectedElement={selectedElement}
        onElementSelect={handleElementSelect}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
      />
    </div>
  );
};

export default App;