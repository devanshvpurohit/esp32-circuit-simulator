import { useState } from 'react';
import { useSimulatorStore } from '@/store/useSimulatorStore';
import type { Position, Component } from '@/types';
import {
  ESP32Visual,
  LEDVisual,
  ButtonVisual,
  ResistorVisual,
  DHT22Visual,
  OLEDVisual,
  ServoVisual,
  DefaultVisual,
} from './ComponentVisuals';

export function ComponentRenderer() {
  const { project, selection, selectComponent, moveComponent } = useSimulatorStore();
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [dragOffset, setDragOffset] = useState<Position>({ x: 0, y: 0 });

  const handleComponentMouseDown = (e: React.MouseEvent, componentId: string) => {
    e.stopPropagation();
    const component = project.components.find(c => c.id === componentId);
    if (!component) return;

    setDraggingId(componentId);
    setDragOffset({
      x: e.clientX - component.position.x,
      y: e.clientY - component.position.y,
    });
    selectComponent(componentId, e.shiftKey);
  };

  const handleComponentMouseMove = (e: React.MouseEvent) => {
    if (draggingId) {
      const newX = e.clientX - dragOffset.x;
      const newY = e.clientY - dragOffset.y;
      moveComponent(draggingId, { x: newX, y: newY });
    }
  };

  const handleComponentMouseUp = () => {
    setDraggingId(null);
  };

  const getComponentVisual = (component: Component) => {
    // ESP32 boards
    if (component.type.startsWith('esp32')) {
      return <ESP32Visual component={component} />;
    }

    // Basic components
    switch (component.type) {
      case 'led':
        return <LEDVisual component={component} />;
      case 'push-button':
        return <ButtonVisual component={component} />;
      case 'resistor':
        return <ResistorVisual component={component} />;
      
      // Sensors
      case 'dht22':
      case 'dht11':
        return <DHT22Visual component={component} />;
      
      // Displays
      case 'oled-ssd1306':
        return <OLEDVisual component={component} />;
      
      // Motors
      case 'servo-motor':
        return <ServoVisual component={component} />;
      
      default:
        return <DefaultVisual component={component} />;
    }
  };

  return (
    <div
      onMouseMove={handleComponentMouseMove}
      onMouseUp={handleComponentMouseUp}
    >
      {project.components.map((component) => {
        const isSelected = selection.selectedComponentIds.includes(component.id);
        
        return (
          <div
            key={component.id}
            className={`absolute cursor-move transition-shadow ${
              isSelected ? 'ring-2 ring-blue-500 ring-offset-2 ring-offset-slate-950' : ''
            } hover:shadow-xl`}
            style={{
              left: component.position.x,
              top: component.position.y,
              width: component.size.width,
              height: component.size.height,
              transform: `rotate(${component.rotation}deg)`,
            }}
            onMouseDown={(e) => handleComponentMouseDown(e, component.id)}
          >
            {/* Component Visual */}
            {getComponentVisual(component)}
            
            {/* Component Label */}
            {component.label && (
              <div className="absolute -top-6 left-0 text-xs text-gray-400 bg-slate-900/80 px-2 py-0.5 rounded whitespace-nowrap">
                {component.label}
              </div>
            )}
            
            {/* Pins */}
            {component.pins.map((pin) => (
              <div
                key={pin.id}
                className="absolute w-2 h-2 bg-yellow-500 rounded-full border border-yellow-300 opacity-0 hover:opacity-100 transition-opacity"
                style={{
                  left: pin.position.x - 4,
                  top: pin.position.y - 4,
                }}
                title={pin.label}
              />
            ))}
          </div>
        );
      })}
    </div>
  );
}
