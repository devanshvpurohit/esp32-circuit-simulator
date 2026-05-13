# Architecture Documentation

## Overview

The ESP32 Circuit Simulator is built with a modular, scalable architecture designed for performance, extensibility, and maintainability.

## Core Principles

1. **Separation of Concerns**: Clear boundaries between UI, state, and simulation logic
2. **Type Safety**: Comprehensive TypeScript types throughout
3. **Performance First**: Optimized rendering and simulation loops
4. **Extensibility**: Plugin-ready architecture for future enhancements
5. **Immutability**: Immutable state updates using Immer

## Architecture Layers

### 1. Presentation Layer (React Components)

```
components/
├── Canvas/              # Main workspace
│   ├── Canvas.tsx      # Canvas container with pan/zoom
│   └── ComponentRenderer.tsx # Renders components and wires
├── ComponentLibrary/    # Component browser
├── CodeEditor/          # Monaco editor integration
├── SerialMonitor/       # Serial output display
├── Toolbar/             # Canvas tools
├── TopBar/              # Main navigation
└── PropertiesPanel/     # Component properties editor
```

**Responsibilities**:
- User interaction
- Visual rendering
- Event handling
- UI state management

**Key Features**:
- Framer Motion animations
- Drag-and-drop with HTML5 API
- Keyboard shortcuts
- Responsive layout

### 2. State Management Layer (Zustand)

```typescript
useSimulatorStore
├── project: Project              # Current project data
├── canvas: CanvasState          # Viewport state
├── selection: SelectionState    # Selected items
├── simulation: SimulationState  # Simulation status
└── history: HistoryState        # Undo/redo stack
```

**State Flow**:
```
User Action → Store Action → Immer Update → React Re-render
```

**Key Features**:
- Centralized state
- Immutable updates
- History tracking
- Computed values

### 3. Simulation Engine Layer

```typescript
SimulationEngine
├── tick()                    # Main simulation loop
├── updateComponents()        # Component logic
├── propagateSignals()        # Wire signal flow
├── setPinMode()             # GPIO configuration
├── setPinValue()            # GPIO write
└── getPinValue()            # GPIO read
```

**Simulation Loop**:
```
requestAnimationFrame
  → Calculate deltaTime
  → Update components
  → Propagate signals
  → Trigger callbacks
  → Schedule next frame
```

**Key Features**:
- Event-driven architecture
- 60fps target
- Component-specific update logic
- Signal propagation
- Serial output simulation

### 4. Data Layer

```typescript
data/
├── esp32Boards.ts       # ESP32 board definitions
└── components.ts        # Electronic component definitions
```

**Component Definition Structure**:
```typescript
{
  type: ComponentType
  category: ComponentCategory
  name: string
  description: string
  icon: string
  defaultSize: Size
  pins: Pin[]
  defaultProperties: ComponentProperties
  render: (component: Component) => ReactNode
}
```

## Data Flow

### Component Addition Flow

```
1. User drags component from library
2. Canvas receives drop event
3. Store.addComponent() called
4. New component created with unique ID
5. Component added to project.components
6. History saved
7. React re-renders canvas
8. Component appears on canvas
```

### Wire Creation Flow

```
1. User clicks source pin
2. Drag wire to target pin
3. Store.addWire() called
4. Wire validation (compatible pins)
5. Wire added to project.wires
6. History saved
7. React re-renders canvas
8. Wire appears with animation
```

### Simulation Flow

```
1. User clicks "Start"
2. Store.startSimulation() called
3. SimulationEngine.start() invoked
4. Engine begins tick loop
5. Components updated each frame
6. Signals propagated through wires
7. Pin states updated
8. Serial output generated
9. UI reflects changes
```

## Type System

### Core Types

```typescript
// Component representation
Component {
  id: string
  type: ComponentType
  category: ComponentCategory
  position: Position
  rotation: number
  size: Size
  pins: Pin[]
  properties: ComponentProperties
}

// Wire connection
Wire {
  id: string
  fromComponentId: string
  fromPinId: string
  toComponentId: string
  toPinId: string
  color: string
  points: Position[]
  isActive: boolean
}

// Pin state
PinState {
  mode: 'input' | 'output' | 'pwm' | 'analog'
  value: number
  voltage?: number
  current?: number
}
```

## Performance Optimizations

### 1. Canvas Rendering

- **Virtual Rendering**: Only render visible components
- **Transform Caching**: Cache CSS transforms
- **Batch Updates**: Group state updates
- **RAF Throttling**: Limit render frequency

### 2. State Updates

- **Immer**: Structural sharing for immutability
- **Selective Re-renders**: React.memo and useMemo
- **Debounced Actions**: Throttle frequent updates
- **History Limits**: Cap undo/redo stack

### 3. Simulation Engine

- **Delta Time**: Frame-rate independent updates
- **Component Pooling**: Reuse component instances
- **Signal Batching**: Batch wire propagation
- **Web Workers**: Offload heavy computation (future)

## Extensibility Points

### 1. Custom Components

```typescript
// Add new component definition
export const myComponent: ComponentDefinition = {
  type: 'my-component',
  category: 'custom',
  // ... definition
  render: (component) => <MyComponentRenderer />
};

// Register in components.ts
export const allComponents = [..., myComponent];
```

### 2. Custom Simulation Logic

```typescript
// Extend SimulationEngine
class CustomEngine extends SimulationEngine {
  updateComponents(deltaTime: number) {
    super.updateComponents(deltaTime);
    // Custom logic
  }
}
```

### 3. Plugin System (Future)

```typescript
interface Plugin {
  name: string;
  version: string;
  components?: ComponentDefinition[];
  hooks?: {
    onSimulationStart?: () => void;
    onComponentAdded?: (component: Component) => void;
  };
}
```

## Testing Strategy

### Unit Tests
- Component definitions
- State management actions
- Simulation engine logic
- Utility functions

### Integration Tests
- Component interactions
- Wire connections
- Simulation flow
- Code compilation

### E2E Tests
- User workflows
- Project save/load
- Canvas interactions
- Code execution

## Security Considerations

1. **Code Execution**: Sandbox Arduino code execution
2. **File Upload**: Validate uploaded project files
3. **XSS Prevention**: Sanitize user input
4. **CORS**: Proper CORS configuration for assets

## Deployment

### Build Process

```bash
npm run build
  → TypeScript compilation
  → Vite bundling
  → Asset optimization
  → Output to dist/
```

### Production Optimizations

- Code splitting
- Tree shaking
- Asset compression
- CDN delivery
- Service worker caching

## Future Architecture Enhancements

### 1. Web Workers

```
Main Thread              Worker Thread
    |                         |
    |-- Simulation State ---->|
    |                         |
    |                    [Compute]
    |                         |
    |<-- Updated State -------|
    |                         |
  [Render]
```

### 2. WebGL Rendering

- Hardware-accelerated canvas
- Shader-based wire rendering
- Particle effects for signals
- Better performance at scale

### 3. Real-time Collaboration

```
Client A                 Server                Client B
   |                       |                      |
   |-- Component Add ----->|                      |
   |                       |-- Broadcast -------->|
   |                       |                      |
   |<----- Sync -----------|<----- Ack -----------|
```

### 4. Cloud Architecture

```
Frontend (React)
    ↓
API Gateway
    ↓
Microservices
├── Project Service
├── Simulation Service
├── Collaboration Service
└── Storage Service
    ↓
Database (PostgreSQL)
Storage (S3)
```

## Conclusion

This architecture provides a solid foundation for a professional ESP32 simulator while remaining flexible for future enhancements. The modular design allows for independent development and testing of each layer, while the type system ensures reliability and maintainability.
