import { useState, useEffect } from 'react';
import Canvas from './components/Canvas/Canvas';
import Toolbar from './components/Toolbar/Toolbar';
import ComponentLibrary from './components/ComponentLibrary/ComponentLibrary';
import PropertiesPanel from './components/PropertiesPanel/PropertiesPanel';
import CodeEditor from './components/CodeEditor/CodeEditor';
import SerialMonitor from './components/SerialMonitor/SerialMonitor';
import TopBar from './components/TopBar/TopBar';
import { WelcomeScreen } from './components/WelcomeScreen';

function App() {
  const [showComponentLibrary, setShowComponentLibrary] = useState(true);
  const [showPropertiesPanel, setShowPropertiesPanel] = useState(true);
  const [showCodeEditor, setShowCodeEditor] = useState(false);
  const [showSerialMonitor, setShowSerialMonitor] = useState(false);
  const [showWelcome, setShowWelcome] = useState(false);

  useEffect(() => {
    // Show welcome screen on first visit
    const hasVisited = localStorage.getItem('esp32-sim-visited');
    if (!hasVisited) {
      setShowWelcome(true);
      localStorage.setItem('esp32-sim-visited', 'true');
    }
  }, []);

  return (
    <div className="w-screen h-screen bg-slate-950 text-gray-100 flex flex-col overflow-hidden">
      {/* Welcome Screen */}
      {showWelcome && <WelcomeScreen onClose={() => setShowWelcome(false)} />}
      {/* Top Bar */}
      <TopBar
        onToggleComponentLibrary={() => setShowComponentLibrary(!showComponentLibrary)}
        onTogglePropertiesPanel={() => setShowPropertiesPanel(!showPropertiesPanel)}
        onToggleCodeEditor={() => setShowCodeEditor(!showCodeEditor)}
        onToggleSerialMonitor={() => setShowSerialMonitor(!showSerialMonitor)}
      />

      <div className="flex-1 flex overflow-hidden">
        {/* Component Library - Left Panel */}
        {showComponentLibrary && (
          <div className="w-80 bg-slate-900 border-r border-slate-700 flex flex-col">
            <ComponentLibrary />
          </div>
        )}

        {/* Main Canvas Area */}
        <div className="flex-1 flex flex-col relative bg-slate-950">
          {/* Toolbar */}
          <Toolbar />

          {/* Canvas */}
          <div className="flex-1 relative">
            <Canvas />
          </div>

          {/* Bottom Panels */}
          {(showCodeEditor || showSerialMonitor) && (
            <div className="flex h-80 border-t border-slate-700">
              {/* Code Editor */}
              {showCodeEditor && (
                <div className="flex-1 bg-slate-900">
                  <CodeEditor />
                </div>
              )}

              {/* Serial Monitor */}
              {showSerialMonitor && (
                <div className={`bg-slate-900 border-l border-slate-700 ${
                  showCodeEditor ? 'w-96' : 'flex-1'
                }`}>
                  <SerialMonitor />
                </div>
              )}
            </div>
          )}
        </div>

        {/* Properties Panel - Right Panel */}
        {showPropertiesPanel && (
          <div className="w-80 bg-slate-900 border-l border-slate-700 flex flex-col">
            <PropertiesPanel />
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
