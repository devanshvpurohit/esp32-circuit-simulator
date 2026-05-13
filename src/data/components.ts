import type { ComponentDefinition } from '@/types';

// Basic Components
export const led: ComponentDefinition = {
  type: 'led',
  category: 'basic',
  name: 'LED',
  description: 'Light Emitting Diode',
  icon: '💡',
  defaultSize: { width: 30, height: 50 },
  pins: [
    { label: 'Anode', type: 'digital', position: { x: 15, y: 0 } },
    { label: 'Cathode', type: 'digital', position: { x: 15, y: 50 } },
  ],
  defaultProperties: {
    color: 'red',
    brightness: 255,
    forwardVoltage: 2.0,
    current: 20,
  },
  render: () => null,
};

export const rgbLed: ComponentDefinition = {
  type: 'rgb-led',
  category: 'basic',
  name: 'RGB LED',
  description: 'Red, Green, Blue LED',
  icon: '🌈',
  defaultSize: { width: 40, height: 60 },
  pins: [
    { label: 'R', type: 'digital', position: { x: 0, y: 30 } },
    { label: 'G', type: 'digital', position: { x: 20, y: 0 } },
    { label: 'B', type: 'digital', position: { x: 40, y: 30 } },
    { label: 'GND', type: 'ground', position: { x: 20, y: 60 } },
  ],
  defaultProperties: {
    commonCathode: true,
  },
  render: () => null,
};

export const resistor: ComponentDefinition = {
  type: 'resistor',
  category: 'basic',
  name: 'Resistor',
  description: 'Fixed resistor',
  icon: '⚡',
  defaultSize: { width: 60, height: 20 },
  pins: [
    { label: 'Pin1', type: 'digital', position: { x: 0, y: 10 } },
    { label: 'Pin2', type: 'digital', position: { x: 60, y: 10 } },
  ],
  defaultProperties: {
    resistance: 220,
    tolerance: 5,
    power: 0.25,
  },
  render: () => null,
};

export const pushButton: ComponentDefinition = {
  type: 'push-button',
  category: 'basic',
  name: 'Push Button',
  description: 'Momentary push button',
  icon: '🔘',
  defaultSize: { width: 40, height: 40 },
  pins: [
    { label: 'Pin1', type: 'digital', position: { x: 0, y: 10 } },
    { label: 'Pin2', type: 'digital', position: { x: 40, y: 10 } },
    { label: 'Pin3', type: 'digital', position: { x: 0, y: 30 } },
    { label: 'Pin4', type: 'digital', position: { x: 40, y: 30 } },
  ],
  defaultProperties: {
    pressed: false,
    bounceTime: 50,
  },
  render: () => null,
};

export const potentiometer: ComponentDefinition = {
  type: 'potentiometer',
  category: 'basic',
  name: 'Potentiometer',
  description: 'Variable resistor',
  icon: '🎚️',
  defaultSize: { width: 50, height: 60 },
  pins: [
    { label: 'VCC', type: 'power', position: { x: 0, y: 30 } },
    { label: 'OUT', type: 'analog', position: { x: 25, y: 60 } },
    { label: 'GND', type: 'ground', position: { x: 50, y: 30 } },
  ],
  defaultProperties: {
    maxResistance: 10000,
    position: 50,
  },
  render: () => null,
};

// Sensors
export const dht22: ComponentDefinition = {
  type: 'dht22',
  category: 'sensors',
  name: 'DHT22',
  description: 'Temperature and Humidity Sensor',
  icon: '🌡️',
  defaultSize: { width: 60, height: 80 },
  pins: [
    { label: 'VCC', type: 'power', position: { x: 15, y: 0 } },
    { label: 'DATA', type: 'digital', position: { x: 30, y: 0 } },
    { label: 'NC', type: 'digital', position: { x: 45, y: 0 } },
    { label: 'GND', type: 'ground', position: { x: 60, y: 0 } },
  ],
  defaultProperties: {
    temperature: 25,
    humidity: 50,
    updateInterval: 2000,
  },
  render: () => null,
};

export const hcsr04: ComponentDefinition = {
  type: 'hc-sr04',
  category: 'sensors',
  name: 'HC-SR04',
  description: 'Ultrasonic Distance Sensor',
  icon: '📡',
  defaultSize: { width: 80, height: 60 },
  pins: [
    { label: 'VCC', type: 'power', position: { x: 10, y: 60 } },
    { label: 'TRIG', type: 'digital', position: { x: 30, y: 60 } },
    { label: 'ECHO', type: 'digital', position: { x: 50, y: 60 } },
    { label: 'GND', type: 'ground', position: { x: 70, y: 60 } },
  ],
  defaultProperties: {
    distance: 100,
    maxDistance: 400,
  },
  render: () => null,
};

export const pir: ComponentDefinition = {
  type: 'pir',
  category: 'sensors',
  name: 'PIR Sensor',
  description: 'Passive Infrared Motion Sensor',
  icon: '👁️',
  defaultSize: { width: 60, height: 60 },
  pins: [
    { label: 'VCC', type: 'power', position: { x: 0, y: 30 } },
    { label: 'OUT', type: 'digital', position: { x: 30, y: 60 } },
    { label: 'GND', type: 'ground', position: { x: 60, y: 30 } },
  ],
  defaultProperties: {
    motionDetected: false,
    sensitivity: 50,
  },
  render: () => null,
};

// Displays
export const oledSSD1306: ComponentDefinition = {
  type: 'oled-ssd1306',
  category: 'displays',
  name: 'OLED SSD1306',
  description: '128x64 OLED Display (I2C)',
  icon: '📺',
  defaultSize: { width: 100, height: 80 },
  pins: [
    { label: 'GND', type: 'ground', position: { x: 20, y: 80 } },
    { label: 'VCC', type: 'power', position: { x: 40, y: 80 } },
    { label: 'SCL', type: 'i2c', position: { x: 60, y: 80 } },
    { label: 'SDA', type: 'i2c', position: { x: 80, y: 80 } },
  ],
  defaultProperties: {
    width: 128,
    height: 64,
    i2cAddress: '0x3C',
  },
  render: () => null,
};

export const lcd16x2: ComponentDefinition = {
  type: 'lcd-16x2',
  category: 'displays',
  name: 'LCD 16x2',
  description: '16x2 Character LCD Display',
  icon: '📟',
  defaultSize: { width: 120, height: 60 },
  pins: [
    { label: 'VSS', type: 'ground', position: { x: 0, y: 60 } },
    { label: 'VDD', type: 'power', position: { x: 10, y: 60 } },
    { label: 'V0', type: 'analog', position: { x: 20, y: 60 } },
    { label: 'RS', type: 'digital', position: { x: 30, y: 60 } },
    { label: 'RW', type: 'digital', position: { x: 40, y: 60 } },
    { label: 'E', type: 'digital', position: { x: 50, y: 60 } },
    { label: 'D4', type: 'digital', position: { x: 60, y: 60 } },
    { label: 'D5', type: 'digital', position: { x: 70, y: 60 } },
    { label: 'D6', type: 'digital', position: { x: 80, y: 60 } },
    { label: 'D7', type: 'digital', position: { x: 90, y: 60 } },
  ],
  defaultProperties: {
    columns: 16,
    rows: 2,
  },
  render: () => null,
};

export const neopixelStrip: ComponentDefinition = {
  type: 'neopixel-strip',
  category: 'displays',
  name: 'NeoPixel Strip',
  description: 'WS2812B LED Strip',
  icon: '🎨',
  defaultSize: { width: 150, height: 30 },
  pins: [
    { label: 'VCC', type: 'power', position: { x: 0, y: 15 } },
    { label: 'DIN', type: 'digital', position: { x: 75, y: 0 } },
    { label: 'GND', type: 'ground', position: { x: 150, y: 15 } },
  ],
  defaultProperties: {
    numLeds: 8,
    brightness: 128,
  },
  render: () => null,
};

// Motors
export const servoMotor: ComponentDefinition = {
  type: 'servo-motor',
  category: 'motors',
  name: 'Servo Motor',
  description: 'SG90 Servo Motor',
  icon: '⚙️',
  defaultSize: { width: 60, height: 80 },
  pins: [
    { label: 'GND', type: 'ground', position: { x: 15, y: 80 } },
    { label: 'VCC', type: 'power', position: { x: 30, y: 80 } },
    { label: 'PWM', type: 'digital', position: { x: 45, y: 80 } },
  ],
  defaultProperties: {
    angle: 90,
    minAngle: 0,
    maxAngle: 180,
  },
  render: () => null,
};

export const dcMotor: ComponentDefinition = {
  type: 'dc-motor',
  category: 'motors',
  name: 'DC Motor',
  description: 'DC Motor with driver',
  icon: '🔄',
  defaultSize: { width: 60, height: 60 },
  pins: [
    { label: 'IN1', type: 'digital', position: { x: 0, y: 20 } },
    { label: 'IN2', type: 'digital', position: { x: 0, y: 40 } },
    { label: 'VCC', type: 'power', position: { x: 60, y: 20 } },
    { label: 'GND', type: 'ground', position: { x: 60, y: 40 } },
  ],
  defaultProperties: {
    speed: 0,
    direction: 'forward',
  },
  render: () => null,
};

// Communication
export const wifiModule: ComponentDefinition = {
  type: 'wifi-module',
  category: 'communication',
  name: 'WiFi Module',
  description: 'WiFi connectivity simulation',
  icon: '📶',
  defaultSize: { width: 80, height: 60 },
  pins: [],
  defaultProperties: {
    ssid: 'ESP32-Network',
    connected: false,
    ipAddress: '192.168.1.100',
  },
  render: () => null,
};

export const bluetoothLE: ComponentDefinition = {
  type: 'bluetooth-le',
  category: 'communication',
  name: 'Bluetooth LE',
  description: 'Bluetooth Low Energy',
  icon: '🔵',
  defaultSize: { width: 80, height: 60 },
  pins: [],
  defaultProperties: {
    deviceName: 'ESP32-BLE',
    connected: false,
  },
  render: () => null,
};

export const breadboard: ComponentDefinition = {
  type: 'breadboard',
  category: 'basic',
  name: 'Breadboard',
  description: 'Solderless breadboard',
  icon: '⬜',
  defaultSize: { width: 400, height: 200 },
  pins: [],
  defaultProperties: {
    rows: 30,
    columns: 10,
  },
  render: () => null,
};

// Export all components grouped by category
export const allComponents: ComponentDefinition[] = [
  // Basic
  led,
  rgbLed,
  resistor,
  pushButton,
  potentiometer,
  breadboard,
  
  // Sensors
  dht22,
  hcsr04,
  pir,
  
  // Displays
  oledSSD1306,
  lcd16x2,
  neopixelStrip,
  
  // Motors
  servoMotor,
  dcMotor,
  
  // Communication
  wifiModule,
  bluetoothLE,
];

export const componentsByCategory = {
  basic: [led, rgbLed, resistor, pushButton, potentiometer, breadboard],
  sensors: [dht22, hcsr04, pir],
  displays: [oledSSD1306, lcd16x2, neopixelStrip],
  motors: [servoMotor, dcMotor],
  communication: [wifiModule, bluetoothLE],
};
