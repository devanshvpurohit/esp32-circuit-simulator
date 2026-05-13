import { useState } from 'react';
import { Search, ChevronDown, ChevronRight } from 'lucide-react';
import { allESP32Boards } from '@/data/esp32Boards';
import { componentsByCategory } from '@/data/components';
import type { ComponentCategory } from '@/types';

const categories: { key: ComponentCategory; label: string; icon: string }[] = [
  { key: 'boards', label: 'ESP32 Boards', icon: '🔷' },
  { key: 'basic', label: 'Basic Components', icon: '⚡' },
  { key: 'sensors', label: 'Sensors', icon: '📡' },
  { key: 'displays', label: 'Displays', icon: '📺' },
  { key: 'motors', label: 'Motors', icon: '⚙️' },
  { key: 'communication', label: 'Communication', icon: '📶' },
];

export default function ComponentLibrary() {
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedCategories, setExpandedCategories] = useState<Set<ComponentCategory>>(
    new Set(['boards', 'basic'])
  );

  const toggleCategory = (category: ComponentCategory) => {
    const newExpanded = new Set(expandedCategories);
    if (newExpanded.has(category)) {
      newExpanded.delete(category);
    } else {
      newExpanded.add(category);
    }
    setExpandedCategories(newExpanded);
  };

  const handleDragStart = (e: React.DragEvent, componentType: string) => {
    e.dataTransfer.setData('componentType', componentType);
    e.dataTransfer.effectAllowed = 'copy';
  };

  const getComponentsForCategory = (category: ComponentCategory) => {
    if (category === 'boards') {
      return allESP32Boards;
    }
    return componentsByCategory[category as keyof typeof componentsByCategory] || [];
  };

  const filteredCategories = categories.map(cat => {
    const components = getComponentsForCategory(cat.key);
    const filtered = components.filter((comp: any) =>
      comp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      comp.description.toLowerCase().includes(searchQuery.toLowerCase())
    );
    return { ...cat, components: filtered };
  }).filter(cat => cat.components.length > 0);

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="p-4 border-b border-slate-700">
        <h2 className="text-lg font-semibold mb-3">Components</h2>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Search components..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-slate-800 border border-slate-700 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
          />
        </div>
      </div>

      {/* Component List */}
      <div className="flex-1 overflow-y-auto">
        {filteredCategories.map(({ key, label, icon, components }) => (
          <div key={key} className="border-b border-slate-800">
            <button
              onClick={() => toggleCategory(key)}
              className="w-full flex items-center justify-between p-3 hover:bg-slate-800 transition-colors"
            >
              <div className="flex items-center gap-2">
                {expandedCategories.has(key) ? (
                  <ChevronDown size={18} />
                ) : (
                  <ChevronRight size={18} />
                )}
                <span className="text-xl">{icon}</span>
                <span className="font-medium">{label}</span>
              </div>
              <span className="text-sm text-gray-400">{components.length}</span>
            </button>

            {expandedCategories.has(key) && (
              <div className="pb-2">
                {components.map((component: any) => (
                  <div
                    key={component.type}
                    draggable
                    onDragStart={(e) => handleDragStart(e, component.type)}
                    className="mx-2 mb-2 p-3 bg-slate-800 hover:bg-slate-700 rounded-lg cursor-move transition-colors group"
                  >
                    <div className="flex items-start gap-3">
                      <div className="text-2xl">{component.icon}</div>
                      <div className="flex-1 min-w-0">
                        <div className="font-medium text-sm group-hover:text-blue-400 transition-colors">
                          {component.name}
                        </div>
                        <div className="text-xs text-gray-400 mt-1 line-clamp-2">
                          {component.description}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}

        {filteredCategories.length === 0 && (
          <div className="p-8 text-center text-gray-400">
            <p>No components found</p>
            <p className="text-sm mt-2">Try a different search term</p>
          </div>
        )}
      </div>

      {/* Footer Info */}
      <div className="p-4 border-t border-slate-700 text-xs text-gray-400">
        <p>💡 Drag components onto the canvas</p>
        <p className="mt-1">🔷 ESP32-only ecosystem</p>
      </div>
    </div>
  );
}
