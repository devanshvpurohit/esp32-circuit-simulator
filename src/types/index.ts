// Core Types for ESP32 Circuit Simulator

export type ESP32Variant = 
  | 'ESP32-DevKit-V1'
  | 'ESP32-WROOM-32'
  | 'ESP32-S3'
  | 'ESP32-C3'
  | 'ESP32-C6'
  | 'ESP32-WROVER'
  | 'ESP32-CAM'
  | 'ESP32-PICO'
  | 'NodeMCU-32S';

export type ComponentCategory =
  | 'boards'
  | 'basic'
  | 'sensors'
  | 'displays'
  | 'communication'
  | 'motors';

export type ComponentType =
  // Boards
  | 'esp32-devkit-v1'
  | 'esp32-wroom-32'
  | 'esp32-s3'
  | 'esp32-c3'
  | 'esp32-c6'
  | 'esp32-wrover'
  | 'esp32-cam'
  | 'esp32-pico'
  | 'nodemcu-32s'
  // Basic Components
  | 'led'
  | 'rgb-led'
  | 'resistor'
  | 'capacitor'
  | 'potentiometer'
  | 'push-button'
  | 'switch'
  | 'breadboard'
  | 'buzzer'
  | 'relay'
  // Sensors
  | 'dht11'
  | 'dht22'
  | 'hc-sr04'
  | 'pir'
  | 'ldr'
  | 'soil-moisture'
  | 'mpu6050'
  | 'bmp280'
  | 'mq-gas'
  // Displays
  | 'oled-ssd1306'
  | 'lcd-16x2'
  | 'tft-display'
  | '7-segment'
  | 'neopixel-strip'
  // Communication
  | 'wifi-module'
  | 'bluetooth-le'
  | 'lora-module'
  | 'rfid'
  | 'gps'
  // Motors
  | 'servo-motor'
  | 'stepper-motor'
  | 'dc-motor';

export interface Position {
  x: number;
  y: number;
}

export interface Size {
  width: number;
  height: number;
}

export interface Pin {
  id: string;
  label: string;
  type: 'gpio' | 'power' | 'ground' | 'analog' | 'digital' | 'i2c' | 'spi' | 'uart';
  position: Position;
  gpioNumber?: number;
  capabilities?: ('pwm' | 'adc' | 'dac' | 'touch' | 'interrupt' | 'i2c' | 'spi' | 'uart')[];
  state?: PinState;
}

export interface PinState {
  mode: 'input' | 'output' | 'pwm' | 'analog' | 'disabled';
  value: number; // 0-1 for digital, 0-4095 for ADC, 0-255 for PWM
  voltage?: number;
  current?: number;
}

export interface Wire {
  id: string;
  fromComponentId: string;
  fromPinId: string;
  toComponentId: string;
  toPinId: string;
  color: string;
  points: Position[];
  isActive?: boolean;
}

export interface ComponentProperties {
  [key: string]: string | number | boolean;
}

export interface Component {
  id: string;
  type: ComponentType;
  category: ComponentCategory;
  position: Position;
  rotation: number; // 0, 90, 180, 270
  size: Size;
  pins: Pin[];
  properties: ComponentProperties;
  label?: string;
}

export interface ComponentDefinition {
  type: ComponentType;
  category: ComponentCategory;
  name: string;
  description: string;
  icon: string;
  defaultSize: Size;
  pins: Omit<Pin, 'id' | 'state'>[];
  defaultProperties: ComponentProperties;
  render: (component: Component) => React.ReactNode;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  components: Component[];
  wires: Wire[];
  code: string;
  createdAt: number;
  updatedAt: number;
}

export interface SimulationState {
  isRunning: boolean;
  isPaused: boolean;
  time: number; // milliseconds
  frequency: number; // Hz
  serialOutput: string[];
}

export interface CanvasState {
  zoom: number;
  pan: Position;
  gridSize: number;
  snapToGrid: boolean;
  showGrid: boolean;
}

export interface SelectionState {
  selectedComponentIds: string[];
  selectedWireIds: string[];
  hoveredComponentId: string | null;
  hoveredWireId: string | null;
}

export interface HistoryState {
  past: Project[];
  present: Project;
  future: Project[];
}

export interface ESP32PinMap {
  [key: string]: {
    gpio: number;
    capabilities: ('pwm' | 'adc' | 'dac' | 'touch' | 'interrupt' | 'i2c' | 'spi' | 'uart')[];
    defaultFunction?: string;
  };
}
