# ESP32 Circuit Simulator

A professional, modern ESP32-only circuit simulator with drag-and-drop UX, inspired by Wokwi, Tinkercad, and Figma.

## 🚀 Features

### ESP32 Ecosystem Focus
- **ESP32 Boards Only**: DevKit V1, S3, C3, C6, WROVER, CAM, PICO, NodeMCU-32S
- **No Arduino, Raspberry Pi, or other boards** - pure ESP32 experience

### Modern Drag-and-Drop Workspace
- Smooth, responsive canvas with zoom and pan
- Grid snapping and alignment guides
- Multi-select components
- Undo/redo operations
- Figma-style interactions

### Rich Component Library
- **Basic**: LEDs, RGB LEDs, resistors, capacitors, potentiometers, buttons, switches, breadboards, buzzers, relays
- **Sensors**: DHT11/22, HC-SR04, PIR, LDR, soil moisture, MPU6050, BMP280, MQ gas sensors
- **Displays**: OLED SSD1306, LCD 16x2, TFT displays, 7-segment, NeoPixel strips
- **Communication**: WiFi, Bluetooth LE, LoRa, RFID, GPS
- **Motors**: Servo, stepper, DC motors

### Real-Time Simulation
- Event-driven simulation engine
- Live pin state visualization
- Component interaction
- Electrical validation

### Code Editor
- Monaco Editor integration
- Arduino framework support
- Syntax highlighting
- Auto-completion
- Compile and run

### Serial Monitor
- Real-time output
- 115200 baud simulation
- Download logs
- Send data to ESP32

## 🛠️ Tech Stack

- **React** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Zustand** - State management
- **TailwindCSS** - Styling
- **Framer Motion** - Animations
- **Monaco Editor** - Code editing
- **React Flow** - Canvas interactions

## 📦 Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🎯 Usage

### Adding Components
1. Open the Component Library (left panel)
2. Browse categories: Boards, Basic, Sensors, Displays, Motors, Communication
3. Drag components onto the canvas
4. Drop to place

### Connecting Wires
1. Click on a component pin
2. Drag to another component pin
3. Release to create connection
4. Wires auto-route and animate when active

### Editing Code
1. Toggle Code Editor (bottom panel)
2. Write Arduino code for ESP32
3. Click "Compile & Run" to start simulation
4. View output in Serial Monitor

### Simulation Controls
- **Start**: Begin simulation
- **Pause**: Pause/resume
- **Stop**: Stop and reset
- **Reset**: Reset time and state

### Canvas Controls
- **Mouse Wheel**: Zoom in/out
- **Middle Click + Drag**: Pan canvas
- **Shift + Left Click**: Multi-select
- **Delete Key**: Remove selected items
- **Ctrl+D**: Duplicate selected components

## 🏗️ Architecture

### Core Modules

```
src/
├── components/          # React components
│   ├── Canvas/         # Main canvas and rendering
│   ├── ComponentLibrary/ # Component browser
│   ├── CodeEditor/     # Monaco editor wrapper
│   ├── SerialMonitor/  # Serial output display
│   ├── Toolbar/        # Canvas tools
│   ├── TopBar/         # Main navigation
│   └── PropertiesPanel/ # Component properties
├── data/               # Component definitions
│   ├── esp32Boards.ts  # ESP32 board definitions
│   └── components.ts   # Electronic components
├── engine/             # Simulation engine
│   └── SimulationEngine.ts
├── store/              # State management
│   └── useSimulatorStore.ts
├── types/              # TypeScript types
│   └── index.ts
└── App.tsx             # Main application
```

### State Management

Uses Zustand with Immer for immutable state updates:
- Project state (components, wires, code)
- Canvas state (zoom, pan, grid)
- Selection state
- Simulation state
- History (undo/redo)

### Simulation Engine

Event-driven architecture:
- Component updates
- Signal propagation
- Pin state management
- Serial output
- Real-time rendering

## 🎨 Design Philosophy

### Inspired By
- **Wokwi**: Realistic component simulation
- **Tinkercad**: Intuitive drag-and-drop
- **Figma**: Smooth interactions and polish
- **VS Code**: Professional code editing

### UX Principles
- Minimal visual clutter
- Smooth 60fps animations
- Instant feedback
- Keyboard shortcuts
- Dark modern theme

## 🔮 Future Enhancements

- [ ] Cloud save and sync
- [ ] Real-time collaboration
- [ ] AI circuit assistant
- [ ] ESP-IDF framework support
- [ ] Component marketplace
- [ ] Export/import projects
- [ ] Shareable simulation URLs
- [ ] Advanced wire routing
- [ ] Oscilloscope and logic analyzer
- [ ] Custom component creation
- [ ] PCB export

## 📝 Example Projects

### Blink LED
```cpp
void setup() {
  pinMode(2, OUTPUT);
}

void loop() {
  digitalWrite(2, HIGH);
  delay(1000);
  digitalWrite(2, LOW);
  delay(1000);
}
```

### DHT22 Temperature Monitor
```cpp
#include <DHT.h>

DHT dht(4, DHT22);

void setup() {
  Serial.begin(115200);
  dht.begin();
}

void loop() {
  float temp = dht.readTemperature();
  float humidity = dht.readHumidity();
  
  Serial.print("Temperature: ");
  Serial.print(temp);
  Serial.print("°C, Humidity: ");
  Serial.print(humidity);
  Serial.println("%");
  
  delay(2000);
}
```

## 🤝 Contributing

Contributions welcome! This is a production-grade ESP32 simulator focused on:
- ESP32 ecosystem only
- Modern UX/UI
- Performance optimization
- Clean architecture

## 📄 License

MIT License - feel free to use for personal or commercial projects.

## 🙏 Acknowledgments

Inspired by the amazing work of:
- [Wokwi](https://wokwi.com/) - Online Arduino and ESP32 simulator
- [Velxio](https://github.com/davidmonterocrespo24/velxio) - Browser-based Arduino emulator
- [Tinkercad Circuits](https://www.tinkercad.com/circuits) - Educational circuit simulator

---

Built with ❤️ for the ESP32 community
