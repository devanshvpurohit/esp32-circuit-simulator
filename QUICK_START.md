# ESP32 Circuit Simulator - Quick Start Guide

## 🚀 Launch the App

```bash
npm run dev
```

Then open: **http://localhost:5173**

## 🎯 What You'll See

```
┌─────────────────────────────────────────────────────────────┐
│  🔷 ESP32 Simulator    [Project Name]    [▶ Start] [⏸ ⏹ 🔄] │ ← Top Bar
├──────────┬──────────────────────────────────────┬───────────┤
│          │  [🖱️ ⚡ 🗑️ 📋 🔄] [🔍 100% 🔍] [⊞]  │           │ ← Toolbar
│ ESP32    ├──────────────────────────────────────┤ Properties│
│ Boards   │                                      │           │
│          │                                      │ No        │
│ Basic    │         Canvas Area                 │ component │
│ ⚡ LED    │         (Drag & Drop)               │ selected  │
│ ⚡ Button │                                      │           │
│          │         Grid Background              │           │
│ Sensors  │                                      │           │
│ 🌡️ DHT22 │                                      │           │
│          │                                      │           │
│ Displays │                                      │           │
│ 📺 OLED  │                                      │           │
│          │                                      │           │
│ Motors   │                                      │           │
│ ⚙️ Servo │                                      │           │
│          │                                      │           │
│          │  [Zoom: 100%] [Pan: 0, 0]           │           │
└──────────┴──────────────────────────────────────┴───────────┘
```

## 📚 5-Minute Tutorial

### Step 1: Add an ESP32 Board (30 seconds)
1. Look at the **left panel** (Component Library)
2. Find **"ESP32 Boards"** section
3. **Drag** the **ESP32 DevKit V1** 
4. **Drop** it onto the gray canvas area
5. ✅ You should see a blue chip icon appear!

### Step 2: Add an LED (30 seconds)
1. In the left panel, expand **"Basic Components"**
2. Find the **LED** (💡 icon)
3. **Drag** it onto the canvas
4. **Drop** it near the ESP32 board
5. ✅ You should see a yellow LED icon!

### Step 3: Select and Move (1 minute)
1. **Click** on the LED you just added
2. Notice the **right panel** now shows LED properties
3. **Drag** the LED to reposition it
4. Try **clicking** the ESP32 board
5. See its properties in the right panel

### Step 4: Use Canvas Controls (1 minute)
1. **Zoom In**: Scroll mouse wheel UP
2. **Zoom Out**: Scroll mouse wheel DOWN
3. **Pan**: Hold SHIFT + drag with mouse
4. **Reset View**: Click the 🔍 icon in toolbar
5. **Toggle Grid**: Click the ⊞ icon

### Step 5: Open Code Editor (1 minute)
1. Click the **💻 Code** icon in the top bar
2. A code editor appears at the bottom
3. You'll see default Arduino code for ESP32
4. Try editing the code
5. Click **Code** icon again to hide it

### Step 6: Try Serial Monitor (1 minute)
1. Click the **📟 Terminal** icon in top bar
2. Serial Monitor appears at bottom
3. Click **▶ Start** button in top bar
4. Watch for serial output messages
5. Click **⏹ Stop** to stop simulation

## 🎮 Controls Cheat Sheet

### Mouse Controls
| Action | How To |
|--------|--------|
| **Select Component** | Left-click |
| **Move Component** | Click + drag |
| **Pan Canvas** | Shift + drag OR Middle-click + drag |
| **Zoom In/Out** | Mouse wheel |
| **Multi-select** | Shift + click multiple items |

### Keyboard Shortcuts
| Key | Action |
|-----|--------|
| **Delete** | Remove selected component |
| **Ctrl+Z** | Undo (coming soon) |
| **Ctrl+Y** | Redo (coming soon) |
| **Ctrl+D** | Duplicate (coming soon) |
| **Space** | Pan mode (coming soon) |
| **V** | Select mode (coming soon) |

### Top Bar Buttons
| Icon | Function |
|------|----------|
| **▶ Start** | Begin simulation |
| **⏸ Pause** | Pause/Resume |
| **⏹ Stop** | Stop simulation |
| **🔄 Reset** | Reset to beginning |
| **📚 Layers** | Toggle Component Library |
| **💻 Code** | Toggle Code Editor |
| **📟 Terminal** | Toggle Serial Monitor |
| **ℹ️ Info** | Toggle Properties Panel |

### Toolbar Buttons
| Icon | Function |
|------|----------|
| **🖱️ Select** | Selection tool |
| **✋ Pan** | Pan tool |
| **🗑️ Delete** | Delete selected |
| **📋 Copy** | Duplicate component |
| **🔄 Rotate** | Rotate component |
| **🔍- Zoom Out** | Decrease zoom |
| **🔍+ Zoom In** | Increase zoom |
| **⊞ Grid** | Toggle grid |

## 🎨 Component Categories

### 🔷 ESP32 Boards
- ESP32 DevKit V1 (30 pins)
- ESP32-S3 (AI acceleration)
- ESP32-C3 (RISC-V)

### ⚡ Basic Components
- LED (red, green, blue, yellow)
- RGB LED
- Resistor (configurable)
- Push Button
- Potentiometer
- Breadboard

### 🌡️ Sensors
- DHT22 (temperature & humidity)
- HC-SR04 (ultrasonic distance)
- PIR (motion sensor)
- LDR (light sensor)

### 📺 Displays
- OLED SSD1306 (128x64)
- LCD 16x2
- NeoPixel Strip

### ⚙️ Motors
- Servo Motor (0-180°)
- DC Motor
- Stepper Motor

### 📶 Communication
- WiFi Module
- Bluetooth LE
- LoRa Module

## 💡 Tips & Tricks

### Tip 1: Organize Your Circuit
- Use the **grid** to align components neatly
- Enable **Snap to Grid** for perfect alignment
- Group related components together

### Tip 2: Use Properties Panel
- Select any component to see its properties
- Adjust values like resistance, voltage, etc.
- See pin information and connections

### Tip 3: Search Components
- Use the **search box** in Component Library
- Type "led" to find all LED-related components
- Type "sensor" to find all sensors

### Tip 4: Save Your Work (Coming Soon)
- Click the **💾 Save** icon in top bar
- Projects will be saved to browser storage
- Export as JSON for sharing

### Tip 5: Learn from Examples
- Check the `examples/` folder
- Load `blink-led.json` for a simple example
- Load `dht22-temperature.json` for sensors

## 🐛 Troubleshooting

### Problem: White Screen
**Solution**: 
- Open browser DevTools (F12)
- Check Console for errors
- Refresh the page (Ctrl+R)
- Check STATUS.md for known issues

### Problem: Components Won't Drag
**Solution**:
- Make sure you're dragging FROM the library
- Drop onto the gray canvas area
- Check that the canvas is visible

### Problem: Can't See Grid
**Solution**:
- Click the **⊞ Grid** icon in toolbar
- Zoom in if grid dots are too small
- Grid shows as small dots on dark background

### Problem: Simulation Won't Start
**Solution**:
- Make sure you have components on canvas
- Check browser console for errors
- Try stopping and starting again

## 📖 Next Steps

1. **Build Your First Circuit**
   - Add ESP32 + LED + Resistor
   - Connect them (wire feature coming soon)
   - Write blink code
   - Run simulation

2. **Explore Components**
   - Try different sensors
   - Add displays
   - Experiment with motors

3. **Learn Arduino Code**
   - Edit the code in Code Editor
   - Use Serial.println() for debugging
   - Test different GPIO pins

4. **Read Documentation**
   - README.md - Full documentation
   - ARCHITECTURE.md - Technical details
   - CONTRIBUTING.md - How to contribute

## 🎓 Learning Resources

### Arduino for ESP32
- [ESP32 Arduino Core](https://github.com/espressif/arduino-esp32)
- [ESP32 Pinout Reference](https://randomnerdtutorials.com/esp32-pinout-reference-gpios/)
- [ESP32 Projects](https://randomnerdtutorials.com/projects-esp32/)

### Circuit Design
- [Basic Electronics](https://learn.sparkfun.com/tutorials/voltage-current-resistance-and-ohms-law)
- [LED Resistor Calculator](https://www.digikey.com/en/resources/conversion-calculators/conversion-calculator-led-series-resistor)
- [ESP32 GPIO Guide](https://docs.espressif.com/projects/esp-idf/en/latest/esp32/api-reference/peripherals/gpio.html)

## 🤝 Get Help

- **GitHub Issues**: Report bugs
- **GitHub Discussions**: Ask questions
- **Discord**: Community chat (coming soon)
- **Documentation**: Check README.md

## 🎉 Have Fun!

You're now ready to build amazing ESP32 projects in your browser!

Start by dragging an ESP32 board onto the canvas and let your creativity flow! 🚀

---

**Happy Simulating!** 🔷⚡
