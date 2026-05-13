import { useSimulatorStore } from '@/store/useSimulatorStore';
import type { Wire, Position } from '@/types';

interface WireRendererProps {
  zoom: number;
  pan: Position;
}

export function WireRenderer({ zoom, pan }: WireRendererProps) {
  const { project, selection, selectWire, removeWire } = useSimulatorStore();

  const getComponentPinPosition = (componentId: string, pinId: string): Position | null => {
    const component = project.components.find(c => c.id === componentId);
    if (!component) return null;

    const pin = component.pins.find(p => p.id === pinId);
    if (!pin) return null;

    return {
      x: component.position.x + pin.position.x,
      y: component.position.y + pin.position.y,
    };
  };

  const generateWirePath = (wire: Wire): string => {
    const fromPos = getComponentPinPosition(wire.fromComponentId, wire.fromPinId);
    const toPos = getComponentPinPosition(wire.toComponentId, wire.toPinId);

    if (!fromPos || !toPos) return '';

    // Simple curved path
    const dx = toPos.x - fromPos.x;
    const dy = toPos.y - fromPos.y;
    const distance = Math.sqrt(dx * dx + dy * dy);
    
    // Control point for bezier curve
    const controlOffset = Math.min(distance * 0.3, 50);
    
    if (Math.abs(dx) > Math.abs(dy)) {
      // Horizontal wire
      return `M ${fromPos.x} ${fromPos.y} 
              C ${fromPos.x + controlOffset} ${fromPos.y}, 
                ${toPos.x - controlOffset} ${toPos.y}, 
                ${toPos.x} ${toPos.y}`;
    } else {
      // Vertical wire
      return `M ${fromPos.x} ${fromPos.y} 
              C ${fromPos.x} ${fromPos.y + controlOffset}, 
                ${toPos.x} ${toPos.y - controlOffset}, 
                ${toPos.x} ${toPos.y}`;
    }
  };

  return (
    <svg
      className="absolute inset-0 pointer-events-none"
      style={{
        transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
        transformOrigin: '0 0',
        overflow: 'visible',
      }}
    >
      {project.wires.map((wire) => {
        const isSelected = selection.selectedWireIds.includes(wire.id);
        const isHovered = selection.hoveredWireId === wire.id;
        const path = generateWirePath(wire);

        if (!path) return null;

        return (
          <g key={wire.id}>
            {/* Invisible thick path for easier clicking */}
            <path
              d={path}
              stroke="transparent"
              strokeWidth="12"
              fill="none"
              className="pointer-events-auto cursor-pointer"
              onClick={(e) => {
                e.stopPropagation();
                selectWire(wire.id);
              }}
              onContextMenu={(e) => {
                e.preventDefault();
                e.stopPropagation();
                if (window.confirm('Delete this wire?')) {
                  removeWire(wire.id);
                }
              }}
            />
            
            {/* Visible wire */}
            <path
              d={path}
              stroke={isSelected ? '#3b82f6' : isHovered ? '#60a5fa' : wire.color}
              strokeWidth={isSelected ? '3' : '2'}
              fill="none"
              strokeLinecap="round"
              className={`pointer-events-none transition-all ${
                wire.isActive ? 'animate-flow' : ''
              }`}
              style={{
                filter: wire.isActive ? 'drop-shadow(0 0 4px currentColor)' : 'none',
              }}
            />

            {/* Connection dots */}
            {[getComponentPinPosition(wire.fromComponentId, wire.fromPinId),
              getComponentPinPosition(wire.toComponentId, wire.toPinId)].map((pos, idx) => 
              pos && (
                <circle
                  key={idx}
                  cx={pos.x}
                  cy={pos.y}
                  r="3"
                  fill={wire.color}
                  className="pointer-events-none"
                />
              )
            )}
          </g>
        );
      })}
    </svg>
  );
}
