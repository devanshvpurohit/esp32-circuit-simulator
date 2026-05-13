# Contributing to ESP32 Circuit Simulator

Thank you for your interest in contributing! This project aims to be the best ESP32-only circuit simulator with modern UX and professional quality.

## Core Principles

1. **ESP32 Only**: No Arduino, Raspberry Pi, or other boards
2. **Modern UX**: Smooth, polished, Figma-like interactions
3. **Performance**: 60fps target, optimized rendering
4. **Type Safety**: Comprehensive TypeScript types
5. **Clean Code**: Readable, maintainable, well-documented

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Git
- Code editor (VS Code recommended)

### Setup

```bash
# Clone the repository
git clone <repository-url>
cd esp32-circuit-simulator

# Install dependencies
npm install

# Start development server
npm run dev

# Open http://localhost:5173
```

## Development Workflow

### 1. Create a Branch

```bash
git checkout -b feature/your-feature-name
# or
git checkout -b fix/bug-description
```

### 2. Make Changes

- Write clean, typed TypeScript code
- Follow existing code style
- Add comments for complex logic
- Update types as needed

### 3. Test Your Changes

```bash
# Type check
npm run type-check

# Lint
npm run lint

# Build
npm run build
```

### 4. Commit

```bash
git add .
git commit -m "feat: add new component"
# or
git commit -m "fix: resolve wire routing issue"
```

**Commit Message Format**:
- `feat:` New feature
- `fix:` Bug fix
- `docs:` Documentation
- `style:` Code style (formatting)
- `refactor:` Code refactoring
- `perf:` Performance improvement
- `test:` Tests
- `chore:` Build/tooling

### 5. Push and Create PR

```bash
git push origin feature/your-feature-name
```

Then create a Pull Request on GitHub.

## Adding New Components

### 1. Define Component Type

```typescript
// src/types/index.ts
export type ComponentType =
  | 'existing-types'
  | 'your-new-component';
```

### 2. Create Component Definition

```typescript
// src/data/components.ts
export const yourComponent: ComponentDefinition = {
  type: 'your-new-component',
  category: 'sensors', // or appropriate category
  name: 'Your Component Name',
  description: 'Brief description',
  icon: '🔧', // Emoji icon
  defaultSize: { width: 60, height: 80 },
  pins: [
    { label: 'VCC', type: 'power', position: { x: 0, y: 0 } },
    { label: 'GND', type: 'ground', position: { x: 0, y: 20 } },
    { label: 'DATA', type: 'digital', position: { x: 0, y: 40 } },
  ],
  defaultProperties: {
    propertyName: defaultValue,
  },
  render: () => null, // Will be implemented in renderer
};

// Add to allComponents array
export const allComponents = [
  // ... existing
  yourComponent,
];

// Add to category
export const componentsByCategory = {
  // ... existing
  sensors: [..., yourComponent],
};
```

### 3. Add Simulation Logic

```typescript
// src/engine/SimulationEngine.ts
private updateComponents(deltaTime: number) {
  for (const component of this.components) {
    switch (component.type) {
      // ... existing cases
      case 'your-new-component':
        this.updateYourComponent(component, deltaTime);
        break;
    }
  }
}

private updateYourComponent(component: Component, deltaTime: number) {
  // Implement component-specific logic
  // Update pin states
  // Trigger events
  // Generate serial output
}
```

### 4. Create Visual Renderer (Optional)

```typescript
// src/components/Canvas/renderers/YourComponentRenderer.tsx
export function YourComponentRenderer({ component }: { component: Component }) {
  return (
    <div className="...">
      {/* Custom SVG or HTML rendering */}
    </div>
  );
}
```

## Adding New ESP32 Boards

### 1. Define Pin Map

```typescript
// src/data/esp32Boards.ts
export const YOUR_BOARD_PINS: ESP32PinMap = {
  'GPIO0': { gpio: 0, capabilities: ['pwm', 'touch'] },
  'GPIO1': { gpio: 1, capabilities: ['uart'], defaultFunction: 'TX' },
  // ... all pins
};
```

### 2. Create Board Definition

```typescript
export const yourBoard: ComponentDefinition = {
  type: 'your-esp32-board',
  category: 'boards',
  name: 'Your ESP32 Board',
  description: 'Description of the board',
  icon: '🔷',
  defaultSize: { width: 120, height: 300 },
  pins: [
    // Define all pins with positions
  ],
  defaultProperties: {
    variant: 'Your-Board-Name',
    flashSize: '4MB',
    frequency: '240MHz',
  },
  render: () => null,
};

// Add to allESP32Boards
export const allESP32Boards = [
  // ... existing
  yourBoard,
];
```

## Code Style Guidelines

### TypeScript

```typescript
// Use explicit types
function calculateDistance(p1: Position, p2: Position): number {
  return Math.sqrt((p2.x - p1.x) ** 2 + (p2.y - p1.y) ** 2);
}

// Use interfaces for objects
interface ComponentProps {
  component: Component;
  isSelected: boolean;
  onSelect: (id: string) => void;
}

// Use type for unions
type PinType = 'gpio' | 'power' | 'ground' | 'analog';

// Prefer const over let
const value = 42;

// Use optional chaining
const pinValue = component.pins.find(p => p.id === pinId)?.state?.value ?? 0;
```

### React

```typescript
// Use functional components
export default function MyComponent({ prop1, prop2 }: Props) {
  // Hooks at the top
  const [state, setState] = useState(initialValue);
  const store = useSimulatorStore();
  
  // Event handlers
  const handleClick = useCallback(() => {
    // ...
  }, [dependencies]);
  
  // Render
  return (
    <div className="...">
      {/* JSX */}
    </div>
  );
}

// Use React.memo for expensive components
export const ExpensiveComponent = React.memo(({ data }: Props) => {
  // ...
});
```

### CSS (Tailwind)

```typescript
// Use Tailwind classes
<div className="flex items-center gap-2 px-4 py-2 bg-dark-900 rounded-lg">

// Group related classes
<div className="
  flex items-center gap-2
  px-4 py-2
  bg-dark-900 hover:bg-dark-800
  rounded-lg
  transition-colors
">

// Use custom colors from theme
<div className="bg-dark-950 text-gray-100 border-dark-700">
```

## Performance Guidelines

1. **Avoid Unnecessary Re-renders**
   - Use `React.memo` for pure components
   - Use `useMemo` for expensive calculations
   - Use `useCallback` for event handlers

2. **Optimize Canvas Rendering**
   - Only render visible components
   - Use CSS transforms for positioning
   - Batch state updates

3. **Efficient State Updates**
   - Use Immer for immutable updates
   - Avoid deep cloning
   - Update only what changed

4. **Simulation Performance**
   - Keep update logic simple
   - Avoid unnecessary calculations
   - Use delta time for frame independence

## Testing

### Manual Testing Checklist

- [ ] Component drags onto canvas
- [ ] Component can be selected
- [ ] Component can be moved
- [ ] Component can be rotated
- [ ] Component can be deleted
- [ ] Properties panel updates
- [ ] Wires can be created
- [ ] Wires can be deleted
- [ ] Simulation starts/stops
- [ ] Serial output appears
- [ ] Code editor works
- [ ] Undo/redo works
- [ ] Zoom/pan works
- [ ] Grid snapping works

### Browser Testing

Test in:
- Chrome/Edge (Chromium)
- Firefox
- Safari

## Documentation

- Update README.md for user-facing changes
- Update ARCHITECTURE.md for architectural changes
- Add JSDoc comments for complex functions
- Include examples in component definitions

## Questions?

- Open an issue for bugs
- Start a discussion for feature ideas
- Check existing issues before creating new ones

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

Thank you for contributing to the ESP32 Circuit Simulator! 🚀
