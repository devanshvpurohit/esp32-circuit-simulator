import { Play, Pause, Square, RotateCcw, Save, FolderOpen, Settings, Code, Terminal, Layers, Info } from 'lucide-react';
import { useSimulatorStore } from '@/store/useSimulatorStore';

interface TopBarProps {
  onToggleComponentLibrary: () => void;
  onTogglePropertiesPanel: () => void;
  onToggleCodeEditor: () => void;
  onToggleSerialMonitor: () => void;
}

export default function TopBar({
  onToggleComponentLibrary,
  onTogglePropertiesPanel,
  onToggleCodeEditor,
  onToggleSerialMonitor,
}: TopBarProps) {
  const { simulation, project, startSimulation, stopSimulation, pauseSimulation, resetSimulation } = useSimulatorStore();

  return (
    <div className="h-14 bg-slate-900 border-b border-slate-700 flex items-center justify-between px-4 no-select">
      {/* Left: Logo and Project Name */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center font-bold text-white">
            E32
          </div>
          <span className="font-semibold text-lg">ESP32 Simulator</span>
        </div>
        <div className="h-6 w-px bg-slate-700" />
        <span className="text-gray-400 text-sm">{project.name}</span>
      </div>

      {/* Center: Simulation Controls */}
      <div className="flex items-center gap-2">
        {!simulation.isRunning ? (
          <button
            onClick={startSimulation}
            className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 rounded-lg transition-colors"
          >
            <Play size={18} />
            <span>Start</span>
          </button>
        ) : (
          <>
            <button
              onClick={pauseSimulation}
              className="flex items-center gap-2 px-4 py-2 bg-yellow-600 hover:bg-yellow-700 rounded-lg transition-colors"
            >
              <Pause size={18} />
              <span>{simulation.isPaused ? 'Resume' : 'Pause'}</span>
            </button>
            <button
              onClick={stopSimulation}
              className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg transition-colors"
            >
              <Square size={18} />
              <span>Stop</span>
            </button>
          </>
        )}
        <button
          onClick={resetSimulation}
          className="p-2 hover:bg-slate-700 rounded-lg transition-colors"
          title="Reset Simulation"
        >
          <RotateCcw size={18} />
        </button>
        <div className="text-sm text-gray-400 ml-2">
          {simulation.isRunning ? `${(simulation.time / 1000).toFixed(1)}s` : 'Ready'}
        </div>
      </div>

      {/* Right: View Controls and Actions */}
      <div className="flex items-center gap-2">
        <button
          onClick={onToggleComponentLibrary}
          className="p-2 hover:bg-slate-700 rounded-lg transition-colors"
          title="Toggle Component Library"
        >
          <Layers size={18} />
        </button>
        <button
          onClick={onToggleCodeEditor}
          className="p-2 hover:bg-slate-700 rounded-lg transition-colors"
          title="Toggle Code Editor"
        >
          <Code size={18} />
        </button>
        <button
          onClick={onToggleSerialMonitor}
          className="p-2 hover:bg-slate-700 rounded-lg transition-colors"
          title="Toggle Serial Monitor"
        >
          <Terminal size={18} />
        </button>
        <button
          onClick={onTogglePropertiesPanel}
          className="p-2 hover:bg-slate-700 rounded-lg transition-colors"
          title="Toggle Properties Panel"
        >
          <Info size={18} />
        </button>
        
        <div className="h-6 w-px bg-slate-700 mx-2" />
        
        <button
          className="p-2 hover:bg-slate-700 rounded-lg transition-colors"
          title="Open Project"
        >
          <FolderOpen size={18} />
        </button>
        <button
          className="p-2 hover:bg-slate-700 rounded-lg transition-colors"
          title="Save Project"
        >
          <Save size={18} />
        </button>
        <button
          className="p-2 hover:bg-slate-700 rounded-lg transition-colors"
          title="Settings"
        >
          <Settings size={18} />
        </button>
      </div>
    </div>
  );
}
