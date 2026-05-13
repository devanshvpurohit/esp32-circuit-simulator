import type { Component, Wire, PinState } from '@/types';

export class SimulationEngine {
  private components: Component[] = [];
  private wires: Wire[] = [];
  private isRunning = false;
  private isPaused = false;
  private time = 0;
  private animationFrameId: number | null = null;
  private lastTimestamp = 0;
  
  private onSerialOutput?: (output: string) => void;
  private onPinStateChange?: (componentId: string, pinId: string, state: PinState) => void;

  constructor() {
    this.tick = this.tick.bind(this);
  }

  setComponents(components: Component[]) {
    this.components = components;
  }

  setWires(wires: Wire[]) {
    this.wires = wires;
  }

  setCallbacks(callbacks: {
    onSerialOutput?: (output: string) => void;
    onPinStateChange?: (componentId: string, pinId: string, state: PinState) => void;
  }) {
    this.onSerialOutput = callbacks.onSerialOutput;
    this.onPinStateChange = callbacks.onPinStateChange;
  }

  start() {
    if (this.isRunning) return;
    
    this.isRunning = true;
    this.isPaused = false;
    this.lastTimestamp = performance.now();
    this.tick(this.lastTimestamp);
    
    this.log('Simulation started');
  }

  stop() {
    this.isRunning = false;
    this.isPaused = false;
    this.time = 0;
    
    if (this.animationFrameId !== null) {
      cancelAnimationFrame(this.animationFrameId);
      this.animationFrameId = null;
    }
    
    this.log('Simulation stopped');
  }

  pause() {
    this.isPaused = !this.isPaused;
    
    if (!this.isPaused && this.isRunning) {
      this.lastTimestamp = performance.now();
      this.tick(this.lastTimestamp);
    }
    
    this.log(this.isPaused ? 'Simulation paused' : 'Simulation resumed');
  }

  reset() {
    this.time = 0;
    this.log('Simulation reset');
  }

  private tick(timestamp: number) {
    if (!this.isRunning) return;

    if (!this.isPaused) {
      const deltaTime = timestamp - this.lastTimestamp;
      this.time += deltaTime;
      
      // Update simulation state
      this.updateComponents(deltaTime);
      this.propagateSignals();
      
      this.lastTimestamp = timestamp;
    }

    this.animationFrameId = requestAnimationFrame(this.tick);
  }

  private updateComponents(deltaTime: number) {
    // Update each component based on its type and properties
    for (const component of this.components) {
      switch (component.type) {
        case 'led':
          this.updateLED(component);
          break;
        case 'push-button':
          this.updateButton(component);
          break;
        case 'dht22':
          this.updateDHT22(component, deltaTime);
          break;
        case 'hc-sr04':
          this.updateUltrasonic(component);
          break;
        // Add more component types as needed
      }
    }
  }

  private updateLED(component: Component) {
    // Find connected pin
    const anodePin = component.pins.find(p => p.label === 'Anode');
    if (anodePin?.state) {
      // LED brightness based on pin voltage/value
      const brightness = anodePin.state.value > 0 ? anodePin.state.value : 0;
      component.properties.brightness = brightness;
    }
  }

  private updateButton(_component: Component) {
    // Button state is controlled by user interaction
    // This would be triggered by mouse events on the canvas
  }

  private updateDHT22(component: Component, deltaTime: number) {
    // Simulate temperature and humidity readings
    const updateInterval = component.properties.updateInterval as number || 2000;
    
    if (this.time % updateInterval < deltaTime) {
      // Simulate slight variations
      const temp = (component.properties.temperature as number) + (Math.random() - 0.5) * 0.5;
      const humidity = (component.properties.humidity as number) + (Math.random() - 0.5) * 2;
      
      component.properties.temperature = Math.max(0, Math.min(50, temp));
      component.properties.humidity = Math.max(0, Math.min(100, humidity));
    }
  }

  private updateUltrasonic(_component: Component) {
    // Simulate distance measurement
    // In a real implementation, this would respond to trigger pulses
  }

  private propagateSignals() {
    // Propagate electrical signals through wires
    for (const wire of this.wires) {
      const fromComponent = this.components.find(c => c.id === wire.fromComponentId);
      const toComponent = this.components.find(c => c.id === wire.toComponentId);
      
      if (!fromComponent || !toComponent) continue;
      
      const fromPin = fromComponent.pins.find(p => p.id === wire.fromPinId);
      const toPin = toComponent.pins.find(p => p.id === wire.toPinId);
      
      if (!fromPin?.state || !toPin?.state) continue;
      
      // Copy state from output pin to input pin
      if (fromPin.state.mode === 'output' && toPin.state.mode === 'input') {
        toPin.state.value = fromPin.state.value;
        toPin.state.voltage = fromPin.state.voltage;
        
        // Mark wire as active if there's a signal
        wire.isActive = fromPin.state.value > 0;
        
        // Notify of pin state change
        if (this.onPinStateChange) {
          this.onPinStateChange(toComponent.id, toPin.id, toPin.state);
        }
      }
    }
  }

  // Public methods for external control
  setPinMode(componentId: string, pinId: string, mode: PinState['mode']) {
    const component = this.components.find(c => c.id === componentId);
    if (!component) return;
    
    const pin = component.pins.find(p => p.id === pinId);
    if (!pin?.state) return;
    
    pin.state.mode = mode;
  }

  setPinValue(componentId: string, pinId: string, value: number) {
    const component = this.components.find(c => c.id === componentId);
    if (!component) return;
    
    const pin = component.pins.find(p => p.id === pinId);
    if (!pin?.state) return;
    
    pin.state.value = value;
    
    if (this.onPinStateChange) {
      this.onPinStateChange(componentId, pinId, pin.state);
    }
  }

  getPinValue(componentId: string, pinId: string): number {
    const component = this.components.find(c => c.id === componentId);
    if (!component) return 0;
    
    const pin = component.pins.find(p => p.id === pinId);
    return pin?.state?.value || 0;
  }

  log(message: string) {
    if (this.onSerialOutput) {
      const timestamp = (this.time / 1000).toFixed(3);
      this.onSerialOutput(`[${timestamp}s] ${message}`);
    }
  }

  // Simulate Serial.print() from Arduino code
  serialPrint(message: string) {
    if (this.onSerialOutput) {
      this.onSerialOutput(message);
    }
  }

  serialPrintln(message: string) {
    if (this.onSerialOutput) {
      this.onSerialOutput(message);
    }
  }
}

// Singleton instance
export const simulationEngine = new SimulationEngine();
