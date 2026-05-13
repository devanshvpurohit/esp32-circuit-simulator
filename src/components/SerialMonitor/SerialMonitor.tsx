import { useEffect, useRef } from 'react';
import { useSimulatorStore } from '@/store/useSimulatorStore';
import { Trash2, Download } from 'lucide-react';

export default function SerialMonitor() {
  const { simulation, clearSerialOutput } = useSimulatorStore();
  const outputRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Auto-scroll to bottom when new output arrives
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [simulation.serialOutput]);

  const handleDownloadLog = () => {
    const blob = new Blob([simulation.serialOutput.join('\n')], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `serial-log-${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-2 bg-slate-800 border-b border-slate-700">
        <div className="flex items-center gap-2">
          <span className="font-medium">Serial Monitor</span>
          <span className="text-xs text-gray-400">115200 baud</span>
          {simulation.isRunning && (
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span className="text-xs text-green-400">Active</span>
            </div>
          )}
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleDownloadLog}
            disabled={simulation.serialOutput.length === 0}
            className="p-2 hover:bg-slate-700 rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            title="Download Log"
          >
            <Download size={16} />
          </button>
          <button
            onClick={clearSerialOutput}
            disabled={simulation.serialOutput.length === 0}
            className="p-2 hover:bg-red-600 rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            title="Clear Output"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      {/* Output */}
      <div
        ref={outputRef}
        className="flex-1 overflow-y-auto p-4 font-mono text-sm bg-slate-950"
      >
        {simulation.serialOutput.length === 0 ? (
          <div className="text-gray-500 text-center mt-8">
            <p>No serial output yet</p>
            <p className="text-xs mt-2">Start the simulation to see output</p>
          </div>
        ) : (
          <div className="space-y-1">
            {simulation.serialOutput.map((line, index) => (
              <div key={index} className="text-gray-300">
                <span className="text-gray-600 mr-3">{index + 1}</span>
                {line}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Input */}
      <div className="border-t border-slate-700 p-2">
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Send data to ESP32..."
            className="flex-1 px-3 py-2 bg-slate-800 border border-slate-700 rounded focus:outline-none focus:border-blue-500 text-sm"
            onKeyDown={(e) => {
              if (e.key === 'Enter' && e.currentTarget.value) {
                // In a real implementation, this would send data to the simulation
                console.log('Sending:', e.currentTarget.value);
                e.currentTarget.value = '';
              }
            }}
          />
          <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded transition-colors text-sm">
            Send
          </button>
        </div>
      </div>
    </div>
  );
}
