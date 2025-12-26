import React, { useRef, useEffect } from 'react';
import { HandState, InteractionMode, ModelSettings, ChemicalElement, AtomViewMode } from '../types';
import { CHEMICAL_ELEMENTS } from '../data/elements';
import { 
  Camera, 
  Upload, 
  Rotate3D, 
  Maximize, 
  Move, 
  MousePointer2, 
  Hand,
  Settings2,
  AlertCircle,
  Atom,
  Orbit,
  CircleDot
} from 'lucide-react';

interface UIOverlayProps {
  isReady: boolean;
  error: string | null;
  isTracking: boolean;
  onStartTracking: () => void;
  handStateRef: React.MutableRefObject<HandState>;
  settings: ModelSettings;
  onSettingsChange: (newSettings: Partial<ModelSettings>) => void;
  interactionMode: InteractionMode;
  onInteractionModeChange: (mode: InteractionMode) => void;
  onFileUpload: (file: File) => void;
  enableHandControl: boolean;
  onToggleHandControl: (enabled: boolean) => void;
  envPreset: string;
  onEnvChange: (preset: string) => void;
  selectedElement: ChemicalElement | null;
  onElementSelect: (element: ChemicalElement | null) => void;
  viewMode: AtomViewMode;
  onViewModeChange: (mode: AtomViewMode) => void;
}

export const UIOverlay: React.FC<UIOverlayProps> = ({
  isReady,
  error,
  isTracking,
  onStartTracking,
  handStateRef,
  settings,
  onSettingsChange,
  interactionMode,
  onInteractionModeChange,
  onFileUpload,
  enableHandControl,
  onToggleHandControl,
  envPreset,
  onEnvChange,
  selectedElement,
  onElementSelect,
  viewMode,
  onViewModeChange
}) => {
  const cursorRef = useRef<HTMLDivElement>(null);

  // Animate custom cursor based on hand position
  useEffect(() => {
    let animationFrameId: number;
    
    const updateCursor = () => {
      if (cursorRef.current && enableHandControl && handStateRef.current.isDetected) {
        const { cursorX, cursorY, isPinching } = handStateRef.current;
        const x = cursorX * window.innerWidth;
        const y = cursorY * window.innerHeight;
        
        cursorRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        cursorRef.current.style.opacity = '1';
        cursorRef.current.style.backgroundColor = isPinching ? '#10b981' : 'rgba(255, 255, 255, 0.5)';
        cursorRef.current.style.border = isPinching ? '2px solid white' : '2px solid #10b981';
      } else if (cursorRef.current) {
        cursorRef.current.style.opacity = '0';
      }
      animationFrameId = requestAnimationFrame(updateCursor);
    };
    
    animationFrameId = requestAnimationFrame(updateCursor);
    return () => cancelAnimationFrame(animationFrameId);
  }, [enableHandControl, handStateRef]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onFileUpload(e.target.files[0]);
    }
  };

  return (
    <>
      {/* Hand Cursor */}
      <div 
        ref={cursorRef} 
        className="fixed top-0 left-0 w-8 h-8 rounded-full pointer-events-none z-50 transition-colors duration-100 flex items-center justify-center -ml-4 -mt-4 shadow-lg backdrop-blur-sm"
        style={{ opacity: 0 }}
      >
        <div className="w-1 h-1 bg-white rounded-full"></div>
      </div>

      {/* Main Control Panel */}
      <div className="absolute top-4 left-4 z-40 w-80 max-h-[90vh] overflow-y-auto bg-slate-900/80 backdrop-blur-md rounded-2xl border border-slate-700 p-4 shadow-xl text-sm">
        <h1 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
          <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">Gesture3D</span> Studio
        </h1>

        {/* Camera Status */}
        <div className="mb-6 bg-slate-800/50 p-3 rounded-lg border border-slate-700">
          <div className="flex justify-between items-center mb-2">
            <span className="text-slate-400 flex items-center gap-2">
              <Camera size={16} /> Tracking
            </span>
            <div className={`px-2 py-0.5 rounded-full text-xs font-medium ${isTracking ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'}`}>
              {isTracking ? 'Active' : 'Inactive'}
            </div>
          </div>
          
          {error && (
            <div className="text-rose-400 text-xs mb-2 flex items-center gap-1">
              <AlertCircle size={12} /> {error}
            </div>
          )}

          {!isTracking && (
            <button 
              onClick={onStartTracking}
              disabled={!isReady}
              className={`w-full py-2 rounded-lg font-medium transition-colors ${
                isReady 
                  ? 'bg-emerald-600 hover:bg-emerald-500 text-white' 
                  : 'bg-slate-700 text-slate-400 cursor-not-allowed'
              }`}
            >
              {isReady ? 'Enable Camera & Gestures' : 'Loading Models...'}
            </button>
          )}

          {isTracking && (
            <div className="flex gap-2 mt-2">
              <button
                onClick={() => onToggleHandControl(true)}
                className={`flex-1 py-1.5 rounded-md flex items-center justify-center gap-1 transition-colors ${enableHandControl ? 'bg-emerald-600 text-white' : 'bg-slate-700 text-slate-400 hover:bg-slate-600'}`}
              >
                <Hand size={14} /> Hands
              </button>
              <button
                onClick={() => onToggleHandControl(false)}
                className={`flex-1 py-1.5 rounded-md flex items-center justify-center gap-1 transition-colors ${!enableHandControl ? 'bg-emerald-600 text-white' : 'bg-slate-700 text-slate-400 hover:bg-slate-600'}`}
              >
                <MousePointer2 size={14} /> Mouse
              </button>
            </div>
          )}
        </div>

        {/* Interaction Modes */}
        {enableHandControl && (
          <div className="mb-6">
            <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Gesture Mode</h3>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: InteractionMode.ROTATE, icon: Rotate3D, label: 'Rotate' },
                { id: InteractionMode.SCALE, icon: Maximize, label: 'Scale' },
                { id: InteractionMode.MOVE, icon: Move, label: 'Move' },
              ].map((mode) => (
                <button
                  key={mode.id}
                  onClick={() => onInteractionModeChange(mode.id)}
                  className={`flex flex-col items-center justify-center p-2 rounded-lg transition-colors border ${
                    interactionMode === mode.id
                      ? 'bg-indigo-600 border-indigo-500 text-white'
                      : 'bg-slate-800 border-slate-700 text-slate-400 hover:bg-slate-750'
                  }`}
                >
                  <mode.icon size={20} className="mb-1" />
                  <span className="text-[10px]">{mode.label}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Atomic Models Selection */}
        <div className="mb-6">
            <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-2">
                <Atom size={14} /> Chemical Elements
            </h3>
            <div className="grid grid-cols-4 gap-2 mb-2 h-[300px] overflow-auto">
                <button
                    onClick={() => onElementSelect(null)}
                    className={`p-2 rounded-lg text-xs font-bold border transition-all ${!selectedElement ? 'bg-emerald-600 border-emerald-500 text-white' : 'bg-slate-800 border-slate-700 text-slate-400 hover:bg-slate-700'}`}
                >
                    None
                </button>
                {CHEMICAL_ELEMENTS.map(el => (
                    <button
                        key={el.atomicNumber}
                        onClick={() => onElementSelect(el)}
                        className={`p-2 rounded-lg text-xs font-bold border transition-all flex flex-col items-center justify-center ${
                            selectedElement?.atomicNumber === el.atomicNumber 
                            ? 'bg-indigo-600 border-indigo-500 text-white shadow-[0_0_10px_rgba(79,70,229,0.5)]' 
                            : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'
                        }`}
                        title={el.name}
                    >
                        <span>{el.symbol}</span>
                        <span className="text-[8px] opacity-60">{el.atomicNumber}</span>
                    </button>
                ))}
            </div>
            {selectedElement && (
                <div className="bg-slate-800/80 p-3 rounded-lg border border-slate-600 mt-2 space-y-2">
                    <div className="flex justify-between items-baseline">
                        <span className="text-lg font-bold text-white">{selectedElement.name}</span>
                        <span className="text-xs text-slate-400">Atomic #{selectedElement.atomicNumber}</span>
                    </div>
                    
                    {/* VIEW MODE TOGGLE */}
                    <div className="flex bg-slate-900 rounded-lg p-1 border border-slate-700">
                        <button 
                            onClick={() => onViewModeChange(AtomViewMode.BOHR)}
                            className={`flex-1 py-1 px-2 rounded flex items-center justify-center gap-1 text-[10px] transition-colors ${viewMode === AtomViewMode.BOHR ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'}`}
                        >
                            <Orbit size={12} /> Bohr
                        </button>
                         <button 
                            onClick={() => onViewModeChange(AtomViewMode.ORBITAL)}
                            className={`flex-1 py-1 px-2 rounded flex items-center justify-center gap-1 text-[10px] transition-colors ${viewMode === AtomViewMode.ORBITAL ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'}`}
                        >
                            <CircleDot size={12} /> Orbital
                        </button>
                    </div>

                    <div className="text-xs text-slate-400">
                       <div className="flex justify-between border-b border-slate-700 pb-1 mb-1">
                           <span>Config:</span>
                           <span className="font-mono text-emerald-400">{selectedElement.electronConfiguration}</span>
                       </div>
                    </div>
                </div>
            )}
        </div>

        {/* Basic Settings (Only show if not an element or if needed) */}
        {!selectedElement && (
            <div className="mb-6">
            <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-2">
                <Settings2 size={14} /> Material
            </h3>
            
            <div className="space-y-4">
                <div>
                <label className="text-xs text-slate-400 mb-1 block">Base Color</label>
                <div className="flex gap-2">
                    <input 
                    type="color" 
                    value={settings.color}
                    onChange={(e) => onSettingsChange({ color: e.target.value })}
                    className="w-8 h-8 rounded cursor-pointer bg-transparent border-none p-0"
                    />
                    <span className="text-xs bg-slate-800 px-2 py-1 rounded text-slate-300 font-mono self-center">
                    {settings.color}
                    </span>
                </div>
                </div>

                <div>
                <label className="text-xs text-slate-400 mb-1 block flex justify-between">
                    <span>Metalness</span> <span>{settings.metalness.toFixed(1)}</span>
                </label>
                <input 
                    type="range" min="0" max="1" step="0.1" 
                    value={settings.metalness}
                    onChange={(e) => onSettingsChange({ metalness: parseFloat(e.target.value) })}
                    className="w-full accent-emerald-500 h-1 bg-slate-700 rounded-lg appearance-none cursor-pointer"
                />
                </div>
            </div>
            </div>
        )}
        
        {/* Scale Setting (Always visible) */}
        <div className="mb-6">
             <label className="text-xs text-slate-400 mb-1 block flex justify-between">
                <span>Scale</span> <span>{settings.scale.toFixed(1)}</span>
            </label>
            <input 
                type="range" min="0.2" max="5" step="0.1" 
                value={settings.scale}
                onChange={(e) => onSettingsChange({ scale: parseFloat(e.target.value) })}
                className="w-full accent-emerald-500 h-1 bg-slate-700 rounded-lg appearance-none cursor-pointer"
            />
        </div>

        {/* Environment */}
        <div className="mb-6">
           <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Environment</h3>
           <select 
            value={envPreset}
            onChange={(e) => onEnvChange(e.target.value)}
            className="w-full bg-slate-800 border border-slate-700 text-slate-300 text-xs rounded-lg p-2 focus:ring-2 focus:ring-emerald-500 outline-none"
           >
             <option value="city">City</option>
             <option value="sunset">Sunset</option>
             <option value="dawn">Dawn</option>
             <option value="night">Night</option>
             <option value="warehouse">Warehouse</option>
             <option value="forest">Forest</option>
             <option value="studio">Studio</option>
           </select>
        </div>

        {/* File Upload (Only if no element selected) */}
        {!selectedElement && (
            <div>
            <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Upload Custom Model</h3>
            <label className="flex flex-col items-center justify-center w-full h-20 border-2 border-slate-700 border-dashed rounded-lg cursor-pointer bg-slate-800/50 hover:bg-slate-800 transition-colors">
                <div className="flex flex-col items-center justify-center pt-2 pb-3">
                <Upload className="w-5 h-5 mb-1 text-slate-400" />
                <p className="text-[10px] text-slate-500"><span className="font-semibold">Click to upload</span> (.glb)</p>
                </div>
                <input 
                type="file" 
                className="hidden" 
                accept=".glb,.gltf"
                onChange={handleFileChange}
                />
            </label>
            </div>
        )}
      </div>

      {/* Instructions Overlay (Bottom) */}
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-30 bg-slate-900/90 backdrop-blur rounded-full px-6 py-3 border border-slate-700 shadow-lg hidden md:flex items-center gap-4">
         <div className="flex items-center gap-2 text-xs text-slate-300">
           <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
           {enableHandControl 
             ? <span><strong>Hand Mode:</strong> Pinch to grab {selectedElement ? 'the atom' : 'the model'}.</span> 
             : <span><strong>Mouse Mode:</strong> Drag to rotate. Scroll to zoom.</span>
           }
           <i> dữ liệu chưa được xác minh </i>
         </div>
      </div>
    </>
  );
};