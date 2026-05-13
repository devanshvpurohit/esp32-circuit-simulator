import type { Component } from '@/types';

export function ESP32Visual({ component }: { component: Component }) {
  const variant = component.properties.variant as string || 'ESP32';
  
  return (
    <div className="w-full h-full bg-gradient-to-br from-blue-900 to-blue-700 rounded-lg border-2 border-blue-600 shadow-lg relative overflow-hidden">
      {/* Board label */}
      <div className="absolute top-2 left-1/2 transform -translate-x-1/2 bg-white text-blue-900 px-2 py-0.5 rounded text-xs font-bold">
        {variant}
      </div>
      
      {/* Chip representation */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-slate-900 rounded border border-slate-700">
        <div className="w-full h-full flex items-center justify-center text-xs text-gray-400">
          🔷
        </div>
      </div>

      {/* USB port */}
      <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-8 h-3 bg-slate-300 rounded-sm border border-slate-400" />
      
      {/* Pin indicators */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-yellow-500 opacity-50" />
      <div className="absolute right-0 top-0 bottom-0 w-1 bg-yellow-500 opacity-50" />
    </div>
  );
}

export function LEDVisual({ component }: { component: Component }) {
  const brightness = (component.properties.brightness as number) || 0;
  const color = (component.properties.color as string) || 'red';
  const isOn = brightness > 0;

  const colorMap: Record<string, string> = {
    red: '#ef4444',
    green: '#22c55e',
    blue: '#3b82f6',
    yellow: '#eab308',
    white: '#f3f4f6',
  };

  return (
    <div className="w-full h-full flex flex-col items-center justify-center">
      {/* LED body */}
      <div className="relative">
        <div
          className={`w-8 h-8 rounded-full border-2 transition-all ${
            isOn ? 'border-transparent' : 'border-gray-600'
          }`}
          style={{
            backgroundColor: isOn ? colorMap[color] : '#374151',
            boxShadow: isOn ? `0 0 20px ${colorMap[color]}` : 'none',
          }}
        />
        {isOn && (
          <div
            className="absolute inset-0 rounded-full animate-ping opacity-75"
            style={{ backgroundColor: colorMap[color] }}
          />
        )}
      </div>
      
      {/* LED legs */}
      <div className="flex gap-2 mt-1">
        <div className="w-0.5 h-3 bg-gray-400" />
        <div className="w-0.5 h-3 bg-gray-400" />
      </div>
    </div>
  );
}

export function ButtonVisual({ component }: { component: Component }) {
  const pressed = component.properties.pressed as boolean;

  return (
    <div className="w-full h-full bg-slate-700 rounded-lg border-2 border-slate-600 flex items-center justify-center relative">
      {/* Button cap */}
      <div
        className={`w-6 h-6 rounded-full transition-all ${
          pressed
            ? 'bg-red-600 shadow-inner translate-y-0.5'
            : 'bg-red-500 shadow-lg hover:bg-red-400'
        }`}
      />
      
      {/* Button pins */}
      <div className="absolute -left-1 top-2 w-2 h-1 bg-gray-400" />
      <div className="absolute -right-1 top-2 w-2 h-1 bg-gray-400" />
      <div className="absolute -left-1 bottom-2 w-2 h-1 bg-gray-400" />
      <div className="absolute -right-1 bottom-2 w-2 h-1 bg-gray-400" />
    </div>
  );
}

export function ResistorVisual({ component }: { component: Component }) {
  const resistance = component.properties.resistance as number;

  return (
    <div className="w-full h-full flex items-center justify-center">
      <div className="relative w-full h-4 bg-gradient-to-r from-gray-400 via-amber-100 to-gray-400 rounded-full">
        {/* Color bands */}
        <div className="absolute left-2 top-0 bottom-0 w-1 bg-red-600" />
        <div className="absolute left-4 top-0 bottom-0 w-1 bg-red-600" />
        <div className="absolute right-4 top-0 bottom-0 w-1 bg-brown-600" />
        <div className="absolute right-2 top-0 bottom-0 w-1 bg-yellow-600" />
        
        {/* Value label */}
        <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 text-xs text-gray-400 whitespace-nowrap">
          {resistance}Ω
        </div>
      </div>
    </div>
  );
}

export function DHT22Visual({ component }: { component: Component }) {
  const temp = component.properties.temperature as number;
  const humidity = component.properties.humidity as number;

  return (
    <div className="w-full h-full bg-white rounded border-2 border-blue-400 flex flex-col items-center justify-center p-2">
      <div className="text-blue-600 text-xl font-bold mb-1">DHT22</div>
      <div className="text-xs text-gray-600 text-center">
        <div>{temp.toFixed(1)}°C</div>
        <div>{humidity.toFixed(0)}%</div>
      </div>
      
      {/* Sensor grid */}
      <div className="mt-2 grid grid-cols-4 gap-0.5">
        {Array.from({ length: 16 }).map((_, i) => (
          <div key={i} className="w-1 h-1 bg-blue-300 rounded-full" />
        ))}
      </div>
    </div>
  );
}

export function OLEDVisual({ component }: { component: Component }) {
  const width = component.properties.width as number || 128;
  const height = component.properties.height as number || 64;
  
  return (
    <div className="w-full h-full bg-slate-800 rounded border-2 border-slate-700 flex flex-col">
      {/* OLED screen */}
      <div className="flex-1 bg-black m-2 rounded flex items-center justify-center text-blue-400 text-xs font-mono">
        <div className="text-center">
          <div>OLED Display</div>
          <div className="text-[8px] mt-1">{width}x{height}</div>
        </div>
      </div>
      
      {/* Pins */}
      <div className="flex justify-around p-1 text-[8px] text-gray-400">
        <span>GND</span>
        <span>VCC</span>
        <span>SCL</span>
        <span>SDA</span>
      </div>
    </div>
  );
}

export function ServoVisual({ component }: { component: Component }) {
  const angle = component.properties.angle as number;

  return (
    <div className="w-full h-full bg-gradient-to-br from-orange-600 to-orange-800 rounded-lg border-2 border-orange-700 flex flex-col items-center justify-center relative">
      {/* Servo body */}
      <div className="text-white text-xs font-bold mb-1">SERVO</div>
      
      {/* Servo horn */}
      <div className="relative w-8 h-8">
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{ transform: `rotate(${angle}deg)` }}
        >
          <div className="w-1 h-6 bg-white rounded" />
        </div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-3 h-3 bg-gray-300 rounded-full border-2 border-gray-400" />
        </div>
      </div>
      
      {/* Angle indicator */}
      <div className="text-white text-[10px] mt-1">{angle}°</div>
      
      {/* Wires */}
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 flex gap-1">
        <div className="w-1 h-2 bg-black" />
        <div className="w-1 h-2 bg-red-500" />
        <div className="w-1 h-2 bg-yellow-500" />
      </div>
    </div>
  );
}

export function DefaultVisual({ component }: { component: Component }) {
  const componentType = component.type;
  const icons: Record<string, string> = {
    'esp32-devkit-v1': '🔷',
    'esp32-s3': '🔷',
    'esp32-c3': '🔷',
    'led': '💡',
    'rgb-led': '🌈',
    'resistor': '⚡',
    'push-button': '🔘',
    'potentiometer': '🎚️',
    'dht22': '🌡️',
    'hc-sr04': '📡',
    'pir': '👁️',
    'oled-ssd1306': '📺',
    'lcd-16x2': '📟',
    'neopixel-strip': '🎨',
    'servo-motor': '⚙️',
    'dc-motor': '🔄',
    'wifi-module': '📶',
    'bluetooth-le': '🔵',
  };

  return (
    <div className="w-full h-full bg-slate-800 border-2 border-slate-600 rounded-lg flex items-center justify-center text-xs">
      <div className="text-center">
        <div className="text-2xl mb-1">{icons[componentType] || '⚡'}</div>
        <div className="font-medium text-gray-300">{componentType}</div>
      </div>
    </div>
  );
}
