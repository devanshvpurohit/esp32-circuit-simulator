import { useRef, useState, useCallback } from 'react';
import { useSimulatorStore } from '@/store/useSimulatorStore';
import { allESP32Boards } from '@/data/esp32Boards';
import { allComponents } from '@/data/components';
import { WireRenderer } from './WireRenderer';
import { PinConnector } from './PinConnector';
import { ComponentRenderer } from './ComponentRenderer';
import type { Position } from '@/types';

export default function Canvas() {
  const canvasRef = useRef<HTMLDivElement>(null);
  const [isPanning, setIsPanning] = useState(false);
  const [lastMousePos, setLastMousePos] = useState<Position>({ x: 0, y: 0 });
  const [tool, setTool] = useState<'select' | 'wire'>('select');
  
  const { canvas, setPan, setZoom, addComponent, clearSelection } = useSimulatorStore();

  const handleWheel = useCallback((e: React.WheelEvent) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? -0.1 : 0.1;
    setZoom(canvas.zoom + delta);
  }, [canvas.zoom, setZoom]);

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    if (e.button === 1 || (e.button === 0 && e.shiftKey)) {
      setIsPanning(true);
      setLastMousePos({ x: e.clientX, y: e.clientY });
    } else if (e.button === 0 && e.target === e.currentTarget) {
      // Clicked on empty canvas
      clearSelection();
    }
  }, [clearSelection]);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (isPanning) {
      const dx = e.clientX - lastMousePos.x;
      const dy = e.clientY - lastMousePos.y;
      setPan({
        x: canvas.pan.x + dx,
        y: canvas.pan.y + dy,
      });
      setLastMousePos({ x: e.clientX, y: e.clientY });
    }
  }, [isPanning, lastMousePos, canvas.pan, setPan]);

  const handleMouseUp = useCallback(() => {
    setIsPanning(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    const componentType = e.dataTransfer.getData('componentType');
    
    if (!componentType || !canvasRef.current) return;

    const rect = canvasRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - canvas.pan.x) / canvas.zoom;
    const y = (e.clientY - rect.top - canvas.pan.y) / canvas.zoom;

    // Find component definition
    const allDefs = [...allESP32Boards, ...allComponents];
    const componentDef = allDefs.find(c => c.type === componentType);
    
    if (!componentDef) return;

    // Snap to grid if enabled
    let finalX = x;
    let finalY = y;
    if (canvas.snapToGrid) {
      finalX = Math.round(x / canvas.gridSize) * canvas.gridSize;
      finalY = Math.round(y / canvas.gridSize) * canvas.gridSize;
    }

    // Create component
    addComponent({
      type: componentDef.type,
      category: componentDef.category,
      position: { x: finalX, y: finalY },
      rotation: 0,
      size: componentDef.defaultSize,
      pins: componentDef.pins.map((pin, idx) => ({
        ...pin,
        id: `pin-${idx}`,
        state: {
          mode: 'input',
          value: 0,
        },
      })),
      properties: { ...componentDef.defaultProperties },
    });
  }, [canvas, addComponent]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'copy';
  }, []);

  return (
    <div
      ref={canvasRef}
      className="w-full h-full relative overflow-hidden bg-slate-950"
      onWheel={handleWheel}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      style={{ cursor: isPanning ? 'grabbing' : tool === 'wire' ? 'crosshair' : 'default' }}
    >
      {/* Grid */}
      {canvas.showGrid && (
        <svg
          className="absolute inset-0 pointer-events-none"
          style={{
            transform: `translate(${canvas.pan.x}px, ${canvas.pan.y}px) scale(${canvas.zoom})`,
            transformOrigin: '0 0',
          }}
        >
          <defs>
            <pattern
              id="grid"
              width={canvas.gridSize}
              height={canvas.gridSize}
              patternUnits="userSpaceOnUse"
            >
              <circle cx="0" cy="0" r="1" fill="#334155" opacity="0.5" />
            </pattern>
          </defs>
          <rect width="10000" height="10000" fill="url(#grid)" />
        </svg>
      )}

      {/* Wires */}
      <WireRenderer zoom={canvas.zoom} pan={canvas.pan} />

      {/* Canvas Content */}
      <div
        className="absolute"
        style={{
          transform: `translate(${canvas.pan.x}px, ${canvas.pan.y}px) scale(${canvas.zoom})`,
          transformOrigin: '0 0',
        }}
      >
        {/* Components will be rendered here */}
        <ComponentRenderer />
      </div>

      {/* Pin Connector */}
      {tool === 'wire' && <PinConnector zoom={canvas.zoom} pan={canvas.pan} />}

      {/* Canvas Info Overlay */}
      <div className="absolute bottom-4 right-4 bg-slate-900/90 backdrop-blur-sm px-3 py-2 rounded-lg text-xs text-gray-400 pointer-events-none">
        <div>Zoom: {Math.round(canvas.zoom * 100)}%</div>
        <div>Pan: {Math.round(canvas.pan.x)}, {Math.round(canvas.pan.y)}</div>
        <div>Tool: {tool === 'wire' ? '🔌 Wire' : '🖱️ Select'}</div>
      </div>

      {/* Tool Switcher */}
      <div className="absolute top-4 left-4 bg-slate-900/90 backdrop-blur-sm rounded-lg p-2 flex gap-2">
        <button
          onClick={() => setTool('select')}
          className={`px-3 py-2 rounded transition-colors ${
            tool === 'select' ? 'bg-blue-600 text-white' : 'bg-slate-800 text-gray-300 hover:bg-slate-700'
          }`}
          title="Select Tool (V)"
        >
          🖱️ Select
        </button>
        <button
          onClick={() => setTool('wire')}
          className={`px-3 py-2 rounded transition-colors ${
            tool === 'wire' ? 'bg-blue-600 text-white' : 'bg-slate-800 text-gray-300 hover:bg-slate-700'
          }`}
          title="Wire Tool (W)"
        >
          🔌 Wire
        </button>
      </div>
    </div>
  );
}
