import { useState } from 'react';
import { useSimulatorStore } from '@/store/useSimulatorStore';
import type { Position } from '@/types';

interface PinConnectorProps {
  zoom: number;
  pan: Position;
}

export function PinConnector({ zoom, pan }: PinConnectorProps) {
  const [connecting, setConnecting] = useState<{
    componentId: string;
    pinId: string;
    position: Position;
  } | null>(null);
  const [mousePos, setMousePos] = useState<Position>({ x: 0, y: 0 });

  const { addWire, project } = useSimulatorStore();

  const handlePinClick = (componentId: string, pinId: string, position: Position) => {
    if (!connecting) {
      // Start connection
      setConnecting({ componentId, pinId, position });
    } else {
      // Complete connection
      if (connecting.componentId !== componentId) {
        // Don't connect to same component
        addWire({
          fromComponentId: connecting.componentId,
          fromPinId: connecting.pinId,
          toComponentId: componentId,
          toPinId: pinId,
          color: getWireColor(connecting.pinId, pinId),
          points: [],
          isActive: false,
        });
      }
      setConnecting(null);
    }
  };

  const getWireColor = (fromPinId: string, toPinId: string): string => {
    // Determine wire color based on pin types
    if (fromPinId.includes('VCC') || fromPinId.includes('3V3') || fromPinId.includes('5V')) {
      return '#ef4444'; // Red for power
    }
    if (fromPinId.includes('GND')) {
      return '#000000'; // Black for ground
    }
    if (fromPinId.includes('GPIO') || toPinId.includes('GPIO')) {
      return '#3b82f6'; // Blue for GPIO
    }
    return '#fbbf24'; // Yellow for others
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (connecting) {
      const rect = e.currentTarget.getBoundingClientRect();
      setMousePos({
        x: (e.clientX - rect.left - pan.x) / zoom,
        y: (e.clientY - rect.top - pan.y) / zoom,
      });
    }
  };

  const handleCancel = () => {
    setConnecting(null);
  };

  return (
    <div
      className="absolute inset-0 pointer-events-none"
      onMouseMove={handleMouseMove}
      onClick={handleCancel}
    >
      {/* Temporary wire while connecting */}
      {connecting && (
        <svg
          className="absolute inset-0"
          style={{
            transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
            transformOrigin: '0 0',
          }}
        >
          <line
            x1={connecting.position.x}
            y1={connecting.position.y}
            x2={mousePos.x}
            y2={mousePos.y}
            stroke="#3b82f6"
            strokeWidth="2"
            strokeDasharray="5,5"
            className="animate-pulse"
          />
        </svg>
      )}

      {/* Pin connection points */}
      {project.components.map((component) =>
        component.pins.map((pin) => {
          const pinPos = {
            x: component.position.x + pin.position.x,
            y: component.position.y + pin.position.y,
          };

          const isConnecting = connecting?.componentId === component.id && connecting?.pinId === pin.id;

          return (
            <div
              key={`${component.id}-${pin.id}`}
              className="absolute pointer-events-auto cursor-crosshair group"
              style={{
                left: pinPos.x * zoom + pan.x - 8,
                top: pinPos.y * zoom + pan.y - 8,
                width: 16,
                height: 16,
              }}
              onClick={(e) => {
                e.stopPropagation();
                handlePinClick(component.id, pin.id, pinPos);
              }}
              title={`${component.type} - ${pin.label}`}
            >
              <div
                className={`w-full h-full rounded-full border-2 transition-all ${
                  isConnecting
                    ? 'bg-blue-500 border-blue-300 scale-125'
                    : 'bg-yellow-500 border-yellow-300 group-hover:scale-125 group-hover:bg-yellow-400'
                }`}
              />
            </div>
          );
        })
      )}

      {/* Connection hint */}
      {connecting && (
        <div
          className="absolute top-4 left-1/2 transform -translate-x-1/2 bg-blue-600 text-white px-4 py-2 rounded-lg shadow-lg pointer-events-none"
          style={{ zIndex: 1000 }}
        >
          Click on another pin to connect, or click anywhere to cancel
        </div>
      )}
    </div>
  );
}
