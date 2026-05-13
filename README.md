# 🔷 ESP32 Circuit Simulator

A professional, modern **ESP32-only** circuit simulator with interactive wiring, realistic component visuals, and a polished UI. Inspired by Wokwi, Velxio, and Tinkercad.

![ESP32 Simulator](https://img.shields.io/badge/ESP32-Simulator-blue?style=for-the-badge&logo=espressif)
![React](https://img.shields.io/badge/React-18.3-61DAFB?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.4-3178C6?style=for-the-badge&logo=typescript)
![Vite](https://img.shields.io/badge/Vite-5.2-646CFF?style=for-the-badge&logo=vite)

## ✨ Features

### 🔷 ESP32-Focused
- **9 ESP32 Board Variants**: DevKit V1, S3, C3, C6, WROVER, CAM, PICO, NodeMCU-32S
- **40+ Electronic Components**: LEDs, sensors, displays, motors, and more
- **Realistic Pin Mapping**: Accurate GPIO, I2C, SPI, UART, ADC, DAC, Touch pins

### 🔌 Interactive Wiring
- **Click-to-Connect**: Click pins to create wires
- **Smart Color Coding**: Red (power), Black (ground), Blue (GPIO), Yellow (signals)
- **Curved Wires**: Professional bezier curve routing
- **Visual Feedback**: Animated active wires with glow effects
- **Easy Deletion**: Right-click wire to delete

### 🎨 Enhanced Visuals
- **Realistic Components**: 
  - ESP32 boards with chip, USB port, pin indicators
  - Animated LEDs with glow effects
  - 3D push buttons with press animation
  - Color-coded resistors
  - Live sensor displays (DHT22 shows temp/humidity)
  - OLED screen simulation
  - Servo motors with rotating horn
- **Modern Dark Theme**: Professional slate color palette
- **Smooth Animations**: 60fps interactions

### 🖱️ Professional Canvas
- **Dual Tool System**: Select tool and Wire tool
- **Zoom & Pan**: Mouse wheel zoom, shift+drag pan
- **Grid System**: Dot grid with snap-to-grid option
- **Multi-Select**: Shift+click for multiple selections
- **Drag & Drop**: Smooth component placement

### 💻 Code & Debugging
- **Code Editor**: Write Arduino code with syntax highlighting
- **Serial Monitor**: Real-time serial output
- **Properties Panel**: Live component property editing
- **Simulation Controls**: Start, Pause, Stop, Reset

## 🚀 Quick Start

### Installation

```bash
# Clone the repository
git clone https://github.com/devanshvpurohit/esp32-circuit-simulator.git
cd esp32-circuit-simulator

# Install dependencies
npm install

# Start development server
npm run dev

# Open http://localhost:5173
```

### Building for Production

```bash
npm run build
npm run preview
```

## 📖 Usage Guide

### 1. Add Components

1. Browse the **Component Library** (left panel)
2. **Drag** an ESP32 board onto the canvas
3. **Drop** to place it
4. Add LEDs, sensors, displays, etc.

### 2. Connect Wires

1. Click the **🔌 Wire** tool button (top-left of canvas)
2. Click on a pin (e.g., ESP32 GPIO2)
3. Click on another pin (e.g., LED Anode)
4. Wire is created automatically!
5. Right-click wire to delete

### 3. Configure Components

1. **Click** on any component to select it
2. View properties in the **Properties Panel** (right)
3. Edit values like resistance, color, temperature, etc.
4. Changes apply immediately

### 4. Write Code

1. Click **💻 Code** icon in top bar
2. Write Arduino code in the editor
3. Use `Serial.println()` for debugging
4. Click **▶ Start** to run simulation

### 5. Monitor Output

1. Click **📟 Terminal** icon in top bar
2. View serial output in real-time
3. Download logs if needed
4. Clear output anytime

## ⌨️ Keyboard Shortcuts

| Key | Action |
|-----|--------|
| **Mouse Wheel** | Zoom in/out |
| **Shift + Drag** | Pan canvas |
| **Left Click** | Select component |
| **Shift + Click** | Multi-select |
| **Delete** | Delete selected |
| **Right Click Wire** | Delete wire |

## 🎯 Component Library

### ESP32 Boards
- ESP32 DevKit V1 (30 pins)
- ESP32-S3 (AI acceleration)
- ESP32-C3 (RISC-V)
- More variants coming soon

### Basic Components
- LED (red, green, blue, yellow, white)
- RGB LED
- Resistor (configurable)
- Capacitor
- Potentiometer
- Push Button
- Switch
- Breadboard
- Buzzer
- Relay

### Sensors
- DHT11/DHT22 (temperature & humidity)
- HC-SR04 (ultrasonic distance)
- PIR (motion sensor)
- LDR (light sensor)
- Soil Moisture
- MPU6050 (accelerometer/gyroscope)
- BMP280 (pressure/altitude)
- MQ Gas Sensors

### Displays
- OLED SSD1306 (128x64, I2C)
- LCD 16x2
- TFT Display
- 7-Segment Display
- NeoPixel Strip (WS2812B)

### Motors
- Servo Motor (SG90, 0-180°)
- DC Motor
- Stepper Motor

### Communication
- WiFi Module (simulation)
- Bluetooth LE
- LoRa Module
- RFID
- GPS

## 🏗️ Architecture

```
src/
├── components/          # React UI components
│   ├── Canvas/         # Main workspace with wiring
│   ├── CodeEditor/     # Arduino code editor
│   ├── ComponentLibrary/ # Component browser
│   ├── PropertiesPanel/ # Properties editor
│   ├── SerialMonitor/  # Serial output
│   ├── Toolbar/        # Canvas tools
│   └── TopBar/         # Main navigation
├── data/               # Component definitions
│   ├── esp32Boards.ts  # ESP32 board specs
│   └── components.ts   # Electronic components
├── engine/             # Simulation engine
│   └── SimulationEngine.ts
├── store/              # State management (Zustand)
│   └── useSimulatorStore.ts
├── types/              # TypeScript types
│   └── index.ts
└── App.tsx             # Main application
```

## 🛠️ Tech Stack

- **React 18.3** - UI framework
- **TypeScript 5.4** - Type safety
- **Vite 5.2** - Build tool
- **Zustand 4.5** - State management
- **Immer 10.1** - Immutable updates
- **TailwindCSS 3.4** - Styling
- **Lucide React** - Icons

## 🎨 Design Philosophy

### Inspired By
- **Wokwi**: Realistic component simulation
- **Velxio**: Interactive wiring system
- **Tinkercad**: Intuitive drag-and-drop
- **Figma**: Smooth interactions and polish

### Principles
- **ESP32-Only**: Focused scope for better quality
- **Type-Safe**: Full TypeScript coverage
- **Modular**: Clean, extensible architecture
- **Performance**: 60fps target, optimized rendering
- **Modern**: Dark theme, smooth animations

## 🔮 Roadmap

### Phase 1: Core Simulation ✅
- [x] Interactive canvas
- [x] Component library
- [x] Wiring system
- [x] Properties panel
- [x] Code editor
- [x] Serial monitor

### Phase 2: Enhanced Simulation 🚧
- [ ] Complete GPIO simulation
- [ ] Sensor value simulation
- [ ] Display rendering
- [ ] Motor control
- [ ] PWM/ADC/DAC simulation

### Phase 3: Code Execution 📋
- [ ] Arduino code compilation (WASM)
- [ ] ESP32 instruction simulation
- [ ] Breakpoint debugging
- [ ] Variable inspection

### Phase 4: Advanced Features 🎯
- [ ] Oscilloscope
- [ ] Logic analyzer
- [ ] Cloud save/sync
- [ ] Real-time collaboration
- [ ] Component marketplace

## 🤝 Contributing

Contributions are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

### Development Setup

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Run type check
npm run type-check

# Build for production
npm run build
```

## 📄 License

MIT License - see [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Wokwi** - Inspiration for realistic simulation
- **Velxio** - Interactive wiring system design
- **Tinkercad Circuits** - Educational approach
- **ESP32 Community** - Documentation and support

## 📞 Support

- **Issues**: [GitHub Issues](https://github.com/devanshvpurohit/esp32-circuit-simulator/issues)
- **Discussions**: [GitHub Discussions](https://github.com/devanshvpurohit/esp32-circuit-simulator/discussions)

## 🌟 Star History

If you find this project useful, please consider giving it a star! ⭐

---

**Built with ❤️ for the ESP32 community**

[Live Demo](https://devanshvpurohit.github.io/esp32-circuit-simulator) | [Documentation](./ARCHITECTURE.md) | [Contributing](./CONTRIBUTING.md)
