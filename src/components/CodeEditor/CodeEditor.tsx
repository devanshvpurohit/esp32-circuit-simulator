import { useSimulatorStore } from '@/store/useSimulatorStore';

export default function CodeEditor() {
  const { project, updateCode } = useSimulatorStore();

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-2 bg-slate-800 border-b border-slate-700">
        <div className="flex items-center gap-2">
          <span className="font-medium">Code Editor</span>
          <span className="text-xs text-gray-400">Arduino (ESP32)</span>
        </div>
      </div>

      {/* Simple Textarea Editor */}
      <div className="flex-1 p-4">
        <textarea
          value={project.code}
          onChange={(e) => updateCode(e.target.value)}
          className="w-full h-full bg-slate-950 text-gray-300 font-mono text-sm p-4 rounded border border-slate-700 focus:outline-none focus:border-blue-500"
          spellCheck={false}
        />
      </div>
    </div>
  );
}
