import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { nanoid } from 'nanoid';
import type {
  Component,
  Wire,
  Project,
  SimulationState,
  CanvasState,
  SelectionState,
  Position,
} from '@/types';

interface SimulatorStore {
  // Project State
  project: Project;
  
  // Canvas State
  canvas: CanvasState;
  
  // Selection State
  selection: SelectionState;
  
  // Simulation State
  simulation: SimulationState;
  
  // History
  history: {
    past: Project[];
    future: Project[];
  };
  
  // Actions - Components
  addComponent: (component: Omit<Component, 'id'>) => void;
  removeComponent: (componentId: string) => void;
  updateComponent: (componentId: string, updates: Partial<Component>) => void;
  moveComponent: (componentId: string, position: Position) => void;
  rotateComponent: (componentId: string, rotation: number) => void;
  duplicateComponent: (componentId: string) => void;
  
  // Actions - Wires
  addWire: (wire: Omit<Wire, 'id'>) => void;
  removeWire: (wireId: string) => void;
  updateWire: (wireId: string, updates: Partial<Wire>) => void;
  
  // Actions - Selection
  selectComponent: (componentId: string, addToSelection?: boolean) => void;
  selectWire: (wireId: string, addToSelection?: boolean) => void;
  clearSelection: () => void;
  selectMultiple: (componentIds: string[], wireIds: string[]) => void;
  setHoveredComponent: (componentId: string | null) => void;
  setHoveredWire: (wireId: string | null) => void;
  
  // Actions - Canvas
  setZoom: (zoom: number) => void;
  setPan: (pan: Position) => void;
  toggleGrid: () => void;
  toggleSnapToGrid: () => void;
  resetView: () => void;
  
  // Actions - Simulation
  startSimulation: () => void;
  stopSimulation: () => void;
  pauseSimulation: () => void;
  resetSimulation: () => void;
  addSerialOutput: (output: string) => void;
  clearSerialOutput: () => void;
  
  // Actions - Code
  updateCode: (code: string) => void;
  
  // Actions - History
  undo: () => void;
  redo: () => void;
  saveToHistory: () => void;
  
  // Actions - Project
  newProject: () => void;
  loadProject: (project: Project) => void;
  updateProjectInfo: (name: string, description: string) => void;
}

const createDefaultProject = (): Project => ({
  id: nanoid(),
  name: 'Untitled Project',
  description: '',
  components: [],
  wires: [],
  code: `// ESP32 Arduino Code
void setup() {
  Serial.begin(115200);
  // Initialize your components here
}

void loop() {
  // Your code here
  delay(100);
}`,
  createdAt: Date.now(),
  updatedAt: Date.now(),
});

export const useSimulatorStore = create<SimulatorStore>()(
  immer((set, get) => ({
    // Initial State
    project: createDefaultProject(),
    
    canvas: {
      zoom: 1,
      pan: { x: 0, y: 0 },
      gridSize: 20,
      snapToGrid: true,
      showGrid: true,
    },
    
    selection: {
      selectedComponentIds: [],
      selectedWireIds: [],
      hoveredComponentId: null,
      hoveredWireId: null,
    },
    
    simulation: {
      isRunning: false,
      isPaused: false,
      time: 0,
      frequency: 1000,
      serialOutput: [],
    },
    
    history: {
      past: [],
      future: [],
    },
    
    // Component Actions
    addComponent: (component) => {
      set((state) => {
        state.project.components.push({
          ...component,
          id: nanoid(),
        } as Component);
        state.project.updatedAt = Date.now();
      });
      get().saveToHistory();
    },
    
    removeComponent: (componentId) => {
      set((state) => {
        // Remove component
        state.project.components = state.project.components.filter(
          (c) => c.id !== componentId
        );
        // Remove connected wires
        state.project.wires = state.project.wires.filter(
          (w) => w.fromComponentId !== componentId && w.toComponentId !== componentId
        );
        // Clear selection if removed
        state.selection.selectedComponentIds = state.selection.selectedComponentIds.filter(
          (id) => id !== componentId
        );
        state.project.updatedAt = Date.now();
      });
      get().saveToHistory();
    },
    
    updateComponent: (componentId, updates) => {
      set((state) => {
        const component = state.project.components.find((c) => c.id === componentId);
        if (component) {
          Object.assign(component, updates);
          state.project.updatedAt = Date.now();
        }
      });
    },
    
    moveComponent: (componentId, position) => {
      set((state) => {
        const component = state.project.components.find((c) => c.id === componentId);
        if (component) {
          component.position = position;
          state.project.updatedAt = Date.now();
        }
      });
    },
    
    rotateComponent: (componentId, rotation) => {
      set((state) => {
        const component = state.project.components.find((c) => c.id === componentId);
        if (component) {
          component.rotation = rotation % 360;
          state.project.updatedAt = Date.now();
        }
      });
      get().saveToHistory();
    },
    
    duplicateComponent: (componentId) => {
      set((state) => {
        const component = state.project.components.find((c) => c.id === componentId);
        if (component) {
          const newComponent = {
            ...component,
            id: nanoid(),
            position: {
              x: component.position.x + 50,
              y: component.position.y + 50,
            },
          };
          state.project.components.push(newComponent);
          state.project.updatedAt = Date.now();
        }
      });
      get().saveToHistory();
    },
    
    // Wire Actions
    addWire: (wire) => {
      set((state) => {
        state.project.wires.push({
          ...wire,
          id: nanoid(),
        } as Wire);
        state.project.updatedAt = Date.now();
      });
      get().saveToHistory();
    },
    
    removeWire: (wireId) => {
      set((state) => {
        state.project.wires = state.project.wires.filter((w) => w.id !== wireId);
        state.selection.selectedWireIds = state.selection.selectedWireIds.filter(
          (id) => id !== wireId
        );
        state.project.updatedAt = Date.now();
      });
      get().saveToHistory();
    },
    
    updateWire: (wireId, updates) => {
      set((state) => {
        const wire = state.project.wires.find((w) => w.id === wireId);
        if (wire) {
          Object.assign(wire, updates);
          state.project.updatedAt = Date.now();
        }
      });
    },
    
    // Selection Actions
    selectComponent: (componentId, addToSelection = false) => {
      set((state) => {
        if (addToSelection) {
          if (!state.selection.selectedComponentIds.includes(componentId)) {
            state.selection.selectedComponentIds.push(componentId);
          }
        } else {
          state.selection.selectedComponentIds = [componentId];
          state.selection.selectedWireIds = [];
        }
      });
    },
    
    selectWire: (wireId, addToSelection = false) => {
      set((state) => {
        if (addToSelection) {
          if (!state.selection.selectedWireIds.includes(wireId)) {
            state.selection.selectedWireIds.push(wireId);
          }
        } else {
          state.selection.selectedWireIds = [wireId];
          state.selection.selectedComponentIds = [];
        }
      });
    },
    
    clearSelection: () => {
      set((state) => {
        state.selection.selectedComponentIds = [];
        state.selection.selectedWireIds = [];
      });
    },
    
    selectMultiple: (componentIds, wireIds) => {
      set((state) => {
        state.selection.selectedComponentIds = componentIds;
        state.selection.selectedWireIds = wireIds;
      });
    },
    
    setHoveredComponent: (componentId) => {
      set((state) => {
        state.selection.hoveredComponentId = componentId;
      });
    },
    
    setHoveredWire: (wireId) => {
      set((state) => {
        state.selection.hoveredWireId = wireId;
      });
    },
    
    // Canvas Actions
    setZoom: (zoom) => {
      set((state) => {
        state.canvas.zoom = Math.max(0.1, Math.min(3, zoom));
      });
    },
    
    setPan: (pan) => {
      set((state) => {
        state.canvas.pan = pan;
      });
    },
    
    toggleGrid: () => {
      set((state) => {
        state.canvas.showGrid = !state.canvas.showGrid;
      });
    },
    
    toggleSnapToGrid: () => {
      set((state) => {
        state.canvas.snapToGrid = !state.canvas.snapToGrid;
      });
    },
    
    resetView: () => {
      set((state) => {
        state.canvas.zoom = 1;
        state.canvas.pan = { x: 0, y: 0 };
      });
    },
    
    // Simulation Actions
    startSimulation: () => {
      set((state) => {
        state.simulation.isRunning = true;
        state.simulation.isPaused = false;
      });
    },
    
    stopSimulation: () => {
      set((state) => {
        state.simulation.isRunning = false;
        state.simulation.isPaused = false;
        state.simulation.time = 0;
      });
    },
    
    pauseSimulation: () => {
      set((state) => {
        state.simulation.isPaused = !state.simulation.isPaused;
      });
    },
    
    resetSimulation: () => {
      set((state) => {
        state.simulation.time = 0;
        state.simulation.serialOutput = [];
      });
    },
    
    addSerialOutput: (output) => {
      set((state) => {
        state.simulation.serialOutput.push(output);
        // Limit to last 1000 lines
        if (state.simulation.serialOutput.length > 1000) {
          state.simulation.serialOutput = state.simulation.serialOutput.slice(-1000);
        }
      });
    },
    
    clearSerialOutput: () => {
      set((state) => {
        state.simulation.serialOutput = [];
      });
    },
    
    // Code Actions
    updateCode: (code) => {
      set((state) => {
        state.project.code = code;
        state.project.updatedAt = Date.now();
      });
    },
    
    // History Actions
    saveToHistory: () => {
      set((state) => {
        state.history.past.push(JSON.parse(JSON.stringify(state.project)));
        // Limit history to 50 states
        if (state.history.past.length > 50) {
          state.history.past = state.history.past.slice(-50);
        }
        state.history.future = [];
      });
    },
    
    undo: () => {
      const { history } = get();
      if (history.past.length > 0) {
        set((state) => {
          const previous = state.history.past.pop()!;
          state.history.future.unshift(JSON.parse(JSON.stringify(state.project)));
          state.project = previous;
        });
      }
    },
    
    redo: () => {
      const { history } = get();
      if (history.future.length > 0) {
        set((state) => {
          const next = state.history.future.shift()!;
          state.history.past.push(JSON.parse(JSON.stringify(state.project)));
          state.project = next;
        });
      }
    },
    
    // Project Actions
    newProject: () => {
      set((state) => {
        state.project = createDefaultProject();
        state.history.past = [];
        state.history.future = [];
        state.selection.selectedComponentIds = [];
        state.selection.selectedWireIds = [];
      });
    },
    
    loadProject: (project) => {
      set((state) => {
        state.project = project;
        state.history.past = [];
        state.history.future = [];
        state.selection.selectedComponentIds = [];
        state.selection.selectedWireIds = [];
      });
    },
    
    updateProjectInfo: (name, description) => {
      set((state) => {
        state.project.name = name;
        state.project.description = description;
        state.project.updatedAt = Date.now();
      });
    },
  }))
);
