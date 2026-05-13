import { MousePointer2, Hand, Trash2, Copy, RotateCw, ZoomIn, ZoomOut, Grid3x3, Maximize2 } from 'lucide-react';
import { useSimulatorStore } from '@/store/useSimulatorStore';
import { useState } from 'react';

export default function Toolbar() {
  const [tool, setTool] = useState<'select' | 'pan'>('select');
  const { canvas, setZoom, toggleGrid, toggleSnapToGrid, resetView, selection, removeComponent, removeWire, duplicateComponent } = useSimulatorStore();

  const handleZoomIn = () => setZoom(canvas.zoom + 0.1);
  const handleZoomOut = () => setZoom(canvas.zoom - 0.1);

  const handleDelete = () => {
    selection.selectedComponentIds.forEach(id => removeComponent(id));
    selection.selectedWireIds.forEach(id => removeWire(id));
  };

  const handleDuplicate = () => {
    selection.selectedComponentIds.forEach(id => duplicateComponent(id));
  };

  const hasSelection = selection.selectedComponentIds.length > 0 || selection.selectedWireIds.length > 0;

  return (
    <div className="h-12 bg-slate-900 border-b border-slate-700 flex items-center justify-between px-4 no-select">
      {/* Left: Tools */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => setTool('select')}
          className={`p-2 rounded-lg transition-colors ${
            tool === 'select' ? 'bg-blue-600' : 'hover:bg-slate-700'
          }`}
          title="Select Tool (V)"
        >
          <MousePointer2 size={18} />
        </button>
        <button
          onClick={() => setTool('pan')}
          className={`p-2 rounded-lg transition-colors ${
            tool === 'pan' ? 'bg-blue-600' : 'hover:bg-slate-700'
          }`}
          title="Pan Tool (H)"
        >
          <Hand size={18} />
        </button>

        <div className="h-6 w-px bg-slate-700 mx-2" />

        <button
          onClick={handleDelete}
          disabled={!hasSelection}
          className={`p-2 rounded-lg transition-colors ${
            hasSelection ? 'hover:bg-red-600' : 'opacity-50 cursor-not-allowed'
          }`}
          title="Delete (Del)"
        >
          <Trash2 size={18} />
        </button>
        <button
          onClick={handleDuplicate}
          disabled={selection.selectedComponentIds.length === 0}
          className={`p-2 rounded-lg transition-colors ${
            selection.selectedComponentIds.length > 0 ? 'hover:bg-slate-700' : 'opacity-50 cursor-not-allowed'
          }`}
          title="Duplicate (Ctrl+D)"
        >
          <Copy size={18} />
        </button>
        <button
          className="p-2 hover:bg-slate-700 rounded-lg transition-colors"
          title="Rotate (R)"
        >
          <RotateCw size={18} />
        </button>
      </div>

      {/* Center: Zoom Controls */}
      <div className="flex items-center gap-2">
        <button
          onClick={handleZoomOut}
          className="p-2 hover:bg-slate-700 rounded-lg transition-colors"
          title="Zoom Out (-)"
        >
          <ZoomOut size={18} />
        </button>
        <span className="text-sm text-gray-400 min-w-[60px] text-center">
          {Math.round(canvas.zoom * 100)}%
        </span>
        <button
          onClick={handleZoomIn}
          className="p-2 hover:bg-slate-700 rounded-lg transition-colors"
          title="Zoom In (+)"
        >
          <ZoomIn size={18} />
        </button>
        <button
          onClick={resetView}
          className="p-2 hover:bg-slate-700 rounded-lg transition-colors"
          title="Reset View (0)"
        >
          <Maximize2 size={18} />
        </button>
      </div>

      {/* Right: View Options */}
      <div className="flex items-center gap-2">
        <button
          onClick={toggleGrid}
          className={`p-2 rounded-lg transition-colors ${
            canvas.showGrid ? 'bg-blue-600' : 'hover:bg-slate-700'
          }`}
          title="Toggle Grid (G)"
        >
          <Grid3x3 size={18} />
        </button>
        <label className="flex items-center gap-2 text-sm cursor-pointer hover:text-white transition-colors">
          <input
            type="checkbox"
            checked={canvas.snapToGrid}
            onChange={toggleSnapToGrid}
            className="w-4 h-4 rounded"
          />
          <span>Snap to Grid</span>
        </label>
      </div>
    </div>
  );
}
