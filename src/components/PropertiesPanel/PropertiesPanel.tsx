import { useSimulatorStore } from '@/store/useSimulatorStore';
import { Settings } from 'lucide-react';

export default function PropertiesPanel() {
  const { project, selection, updateComponent } = useSimulatorStore();

  const selectedComponent = selection.selectedComponentIds.length === 1
    ? project.components.find(c => c.id === selection.selectedComponentIds[0])
    : null;

  if (!selectedComponent) {
    return (
      <div className="flex flex-col h-full">
        <div className="p-4 border-b border-slate-700">
          <h2 className="text-lg font-semibold flex items-center gap-2">
            <Settings size={20} />
            Properties
          </h2>
        </div>
        <div className="flex-1 flex items-center justify-center text-gray-400 text-sm">
          <div className="text-center">
            <p>No component selected</p>
            <p className="mt-2 text-xs">Select a component to view properties</p>
          </div>
        </div>
      </div>
    );
  }

  const handlePropertyChange = (key: string, value: string | number | boolean) => {
    updateComponent(selectedComponent.id, {
      properties: {
        ...selectedComponent.properties,
        [key]: value,
      },
    });
  };

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b border-slate-700">
        <h2 className="text-lg font-semibold flex items-center gap-2">
          <Settings size={20} />
          Properties
        </h2>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Component Info */}
        <div>
          <h3 className="text-sm font-semibold text-gray-400 mb-2">Component</h3>
          <div className="bg-slate-800 rounded-lg p-3">
            <div className="text-lg font-medium">{selectedComponent.type}</div>
            <div className="text-xs text-gray-400 mt-1">{selectedComponent.category}</div>
          </div>
        </div>

        {/* Position & Rotation */}
        <div>
          <h3 className="text-sm font-semibold text-gray-400 mb-2">Transform</h3>
          <div className="space-y-2">
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-xs text-gray-400">X Position</label>
                <input
                  type="number"
                  value={Math.round(selectedComponent.position.x)}
                  onChange={(e) => updateComponent(selectedComponent.id, {
                    position: { ...selectedComponent.position, x: Number(e.target.value) }
                  })}
                  className="w-full px-2 py-1 bg-slate-800 border border-slate-700 rounded text-sm"
                />
              </div>
              <div>
                <label className="text-xs text-gray-400">Y Position</label>
                <input
                  type="number"
                  value={Math.round(selectedComponent.position.y)}
                  onChange={(e) => updateComponent(selectedComponent.id, {
                    position: { ...selectedComponent.position, y: Number(e.target.value) }
                  })}
                  className="w-full px-2 py-1 bg-slate-800 border border-slate-700 rounded text-sm"
                />
              </div>
            </div>
            <div>
              <label className="text-xs text-gray-400">Rotation</label>
              <input
                type="number"
                value={selectedComponent.rotation}
                onChange={(e) => updateComponent(selectedComponent.id, {
                  rotation: Number(e.target.value) % 360
                })}
                step="90"
                className="w-full px-2 py-1 bg-slate-800 border border-slate-700 rounded text-sm"
              />
            </div>
          </div>
        </div>

        {/* Component Properties */}
        <div>
          <h3 className="text-sm font-semibold text-gray-400 mb-2">Properties</h3>
          <div className="space-y-2">
            {Object.entries(selectedComponent.properties).map(([key, value]) => (
              <div key={key}>
                <label className="text-xs text-gray-400 capitalize">
                  {key.replace(/([A-Z])/g, ' $1').trim()}
                </label>
                {typeof value === 'boolean' ? (
                  <label className="flex items-center gap-2 mt-1">
                    <input
                      type="checkbox"
                      checked={value}
                      onChange={(e) => handlePropertyChange(key, e.target.checked)}
                      className="w-4 h-4 rounded"
                    />
                    <span className="text-sm">{value ? 'Yes' : 'No'}</span>
                  </label>
                ) : typeof value === 'number' ? (
                  <input
                    type="number"
                    value={value}
                    onChange={(e) => handlePropertyChange(key, Number(e.target.value))}
                    className="w-full px-2 py-1 bg-slate-800 border border-slate-700 rounded text-sm mt-1"
                  />
                ) : (
                  <input
                    type="text"
                    value={String(value)}
                    onChange={(e) => handlePropertyChange(key, e.target.value)}
                    className="w-full px-2 py-1 bg-slate-800 border border-slate-700 rounded text-sm mt-1"
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Pins */}
        {selectedComponent.pins.length > 0 && (
          <div>
            <h3 className="text-sm font-semibold text-gray-400 mb-2">
              Pins ({selectedComponent.pins.length})
            </h3>
            <div className="space-y-1 max-h-60 overflow-y-auto">
              {selectedComponent.pins.map((pin) => (
                <div
                  key={pin.id}
                  className="bg-slate-800 rounded px-3 py-2 text-xs flex items-center justify-between"
                >
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${
                      pin.type === 'power' ? 'bg-red-500' :
                      pin.type === 'ground' ? 'bg-gray-500' :
                      pin.type === 'gpio' ? 'bg-blue-500' :
                      pin.type === 'analog' ? 'bg-green-500' :
                      'bg-yellow-500'
                    }`} />
                    <span className="font-medium">{pin.label}</span>
                  </div>
                  <span className="text-gray-400">{pin.type}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
