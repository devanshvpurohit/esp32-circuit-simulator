import { X } from 'lucide-react';

interface WelcomeScreenProps {
  onClose: () => void;
}

export function WelcomeScreen({ onClose }: WelcomeScreenProps) {
  return (
    <div className="absolute inset-0 bg-slate-950/95 backdrop-blur-sm z-50 flex items-center justify-center p-8">
      <div className="bg-slate-900 rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-slate-700">
        {/* Header */}
        <div className="sticky top-0 bg-slate-900 border-b border-slate-700 p-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-3">
              <span className="text-4xl">🔷</span>
              ESP32 Circuit Simulator
            </h1>
            <p className="text-gray-400 mt-1">Professional ESP32-only simulation platform</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-800 rounded-lg transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Quick Start */}
          <section>
            <h2 className="text-xl font-semibold mb-4 text-blue-400">🚀 Quick Start (2 minutes)</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-slate-800 p-4 rounded-lg">
                <div className="text-2xl mb-2">1️⃣</div>
                <h3 className="font-semibold mb-2">Add ESP32 Board</h3>
                <p className="text-sm text-gray-400">
                  Drag <span className="text-blue-400">ESP32 DevKit V1</span> from the left panel onto the canvas
                </p>
              </div>
              
              <div className="bg-slate-800 p-4 rounded-lg">
                <div className="text-2xl mb-2">2️⃣</div>
                <h3 className="font-semibold mb-2">Add Components</h3>
                <p className="text-sm text-gray-400">
                  Drag <span className="text-yellow-400">LED</span> and <span className="text-yellow-400">Resistor</span> onto canvas
                </p>
              </div>
              
              <div className="bg-slate-800 p-4 rounded-lg">
                <div className="text-2xl mb-2">3️⃣</div>
                <h3 className="font-semibold mb-2">Connect Wires</h3>
                <p className="text-sm text-gray-400">
                  Click <span className="text-blue-400">🔌 Wire</span> tool, then click pins to connect
                </p>
              </div>
              
              <div className="bg-slate-800 p-4 rounded-lg">
                <div className="text-2xl mb-2">4️⃣</div>
                <h3 className="font-semibold mb-2">Run Simulation</h3>
                <p className="text-sm text-gray-400">
                  Click <span className="text-green-400">▶ Start</span> to begin simulation
                </p>
              </div>
            </div>
          </section>

          {/* Features */}
          <section>
            <h2 className="text-xl font-semibold mb-4 text-blue-400">✨ Key Features</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-slate-800 p-4 rounded-lg">
                <div className="text-2xl mb-2">🔷</div>
                <h3 className="font-semibold mb-2">ESP32 Only</h3>
                <p className="text-sm text-gray-400">
                  Focused on ESP32 ecosystem with 9 board variants
                </p>
              </div>
              
              <div className="bg-slate-800 p-4 rounded-lg">
                <div className="text-2xl mb-2">⚡</div>
                <h3 className="font-semibold mb-2">40+ Components</h3>
                <p className="text-sm text-gray-400">
                  LEDs, sensors, displays, motors, and more
                </p>
              </div>
              
              <div className="bg-slate-800 p-4 rounded-lg">
                <div className="text-2xl mb-2">🔌</div>
                <h3 className="font-semibold mb-2">Interactive Wiring</h3>
                <p className="text-sm text-gray-400">
                  Click-to-connect wiring with visual feedback
                </p>
              </div>
              
              <div className="bg-slate-800 p-4 rounded-lg">
                <div className="text-2xl mb-2">💻</div>
                <h3 className="font-semibold mb-2">Code Editor</h3>
                <p className="text-sm text-gray-400">
                  Write Arduino code with syntax highlighting
                </p>
              </div>
              
              <div className="bg-slate-800 p-4 rounded-lg">
                <div className="text-2xl mb-2">📟</div>
                <h3 className="font-semibold mb-2">Serial Monitor</h3>
                <p className="text-sm text-gray-400">
                  Real-time serial output and debugging
                </p>
              </div>
              
              <div className="bg-slate-800 p-4 rounded-lg">
                <div className="text-2xl mb-2">🎨</div>
                <h3 className="font-semibold mb-2">Modern UI</h3>
                <p className="text-sm text-gray-400">
                  Smooth animations and professional design
                </p>
              </div>
            </div>
          </section>

          {/* Controls */}
          <section>
            <h2 className="text-xl font-semibold mb-4 text-blue-400">🎮 Controls</h2>
            <div className="bg-slate-800 p-4 rounded-lg space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-gray-400">Zoom In/Out</span>
                <kbd className="px-2 py-1 bg-slate-700 rounded text-sm">Mouse Wheel</kbd>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-400">Pan Canvas</span>
                <kbd className="px-2 py-1 bg-slate-700 rounded text-sm">Shift + Drag</kbd>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-400">Select Component</span>
                <kbd className="px-2 py-1 bg-slate-700 rounded text-sm">Left Click</kbd>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-400">Delete Component</span>
                <kbd className="px-2 py-1 bg-slate-700 rounded text-sm">Delete Key</kbd>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-400">Delete Wire</span>
                <kbd className="px-2 py-1 bg-slate-700 rounded text-sm">Right Click Wire</kbd>
              </div>
            </div>
          </section>

          {/* Tips */}
          <section>
            <h2 className="text-xl font-semibold mb-4 text-blue-400">💡 Pro Tips</h2>
            <div className="space-y-2 text-sm text-gray-400">
              <div className="flex items-start gap-2">
                <span className="text-blue-400">•</span>
                <span>Use the <strong className="text-white">search box</strong> in Component Library to quickly find components</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-blue-400">•</span>
                <span>Enable <strong className="text-white">Snap to Grid</strong> for perfect alignment</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-blue-400">•</span>
                <span>Click components to view and edit their <strong className="text-white">properties</strong> in the right panel</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-blue-400">•</span>
                <span>Toggle panels using the icons in the <strong className="text-white">top bar</strong></span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-blue-400">•</span>
                <span>Hover over pins to see their <strong className="text-white">labels and types</strong></span>
              </div>
            </div>
          </section>

          {/* Footer */}
          <div className="text-center pt-4 border-t border-slate-700">
            <button
              onClick={onClose}
              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold transition-colors"
            >
              Start Building! 🚀
            </button>
            <p className="text-sm text-gray-500 mt-4">
              Inspired by Wokwi, Velxio, and Tinkercad • Built for the ESP32 community
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
