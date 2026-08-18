import React, { useState } from 'react';
import { 
  Code2, 
  Play, 
  Terminal, 
  Sparkles, 
  Copy, 
  Check, 
  RotateCcw,
  Zap,
  CheckCircle2,
  FileCode
} from 'lucide-react';
import { DSL_PRESETS } from '../data/mockData';
import { DslScriptPreset } from '../types';

interface DslConsoleViewProps {
  onExecuteScript: (code: string) => void;
}

export const DslConsoleView: React.FC<DslConsoleViewProps> = ({ onExecuteScript }) => {
  const [selectedPreset, setSelectedPreset] = useState<DslScriptPreset>(DSL_PRESETS[0]);
  const [editorCode, setEditorCode] = useState<string>(DSL_PRESETS[0].code);
  const [copied, setCopied] = useState<boolean>(false);
  const [isExecuting, setIsExecuting] = useState<boolean>(false);
  const [consoleLogs, setConsoleLogs] = useState<Array<{ time: string; type: 'info' | 'success' | 'warn' | 'result'; message: string }>>([
    { time: '17:24:45.102', type: 'info', message: '6G Whale-Scale DSL Virtual Runtime Engine v2.6.0 ready.' },
    { time: '17:24:45.105', type: 'info', message: 'Mounted: mongodb_memory.established_crossover_matched, 6G-whale_system.sensing_powered_data' },
    { time: '17:24:45.108', type: 'success', message: 'Cluster Ring connected: 4 Whale Nodes (Tokyo, Osaka, Singapore, Seoul).' }
  ]);

  const handleSelectPreset = (preset: DslScriptPreset) => {
    setSelectedPreset(preset);
    setEditorCode(preset.code);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(editorCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleRun = () => {
    setIsExecuting(true);
    const now = new Date();
    const timeStr = now.toTimeString().split(' ')[0] + '.' + String(now.getMilliseconds()).padStart(3, '0');
    
    // Simulate real AST execution log
    setConsoleLogs(prev => [
      ...prev,
      { time: timeStr, type: 'info', message: `>> Compiling Whale-Scale DSL AST: ${selectedPreset.name}...` }
    ]);

    setTimeout(() => {
      const execTime = new Date();
      const execTimeStr = execTime.toTimeString().split(' ')[0] + '.' + String(execTime.getMilliseconds()).padStart(3, '0');
      
      let resultMsg = '';
      if (editorCode.includes('instant_renew_session')) {
        resultMsg = '[SUCCESS] In-Memory Crossover matched! CAS Token locked across 4 nodes in 24.6 µs. Distributed consistency: STRICT_SERIALIZABLE.';
      } else if (editorCode.includes('reminance_ordered')) {
        resultMsg = '[SUCCESS] Remanence decay evaluated. 64 Hugepages zero-copy allocated at 0x7FFF_9A10_0000. CPU context switches: 0.';
      } else if (editorCode.includes('sensing_powered_data')) {
        resultMsg = '[SUCCESS] 6G Sub-THz ISAC direct MAC/PHY stream established (142.5 GHz). Ingress rate: 4.82 Tbps.';
      } else {
        resultMsg = '[SUCCESS] DSL pipeline execution completed in 31.2 µs without disk stall.';
      }

      setConsoleLogs(prev => [
        ...prev,
        { time: execTimeStr, type: 'success', message: resultMsg }
      ]);
      setIsExecuting(false);
      onExecuteScript(editorCode);
    }, 450);
  };

  const handleClearLogs = () => {
    setConsoleLogs([
      { time: new Date().toTimeString().split(' ')[0], type: 'info', message: 'Console logs cleared.' }
    ]);
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-slate-900/90 rounded-2xl border border-cyan-900/50 p-6 shadow-xl relative overflow-hidden">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-700/60 text-cyan-400 text-xs font-mono">
              <Code2 className="w-3.5 h-3.5" />
              <span>DSL Interactive Runtime & Compiler</span>
            </div>
            <h2 className="text-2xl font-bold text-white tracking-tight">
              流式記憶體持久化 DSL 終端 (DSL Execution Console)
            </h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              直接撰寫與執行原生 DSL 腳本，包含 
              <code className="text-cyan-300 font-mono px-1.5 py-0.5 rounded bg-slate-950 border border-slate-800">mongodb_memory.established_crossover_matched</code> 與 
              <code className="text-cyan-300 font-mono px-1.5 py-0.5 rounded bg-slate-950 border border-slate-800 ml-1">6G-whale_system.sensing_powered_data</code>。
              系統即時解析語法樹，模擬記憶體交叉匹配與殘留熱度分層。
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleRun}
              disabled={isExecuting}
              id="btn-execute-dsl"
              className="py-2.5 px-5 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold font-mono text-xs flex items-center gap-2 shadow-lg shadow-cyan-950 cursor-pointer transition-all disabled:opacity-50"
            >
              {isExecuting ? (
                <>
                  <RotateCcw className="w-4 h-4 animate-spin text-white" />
                  <span>編譯與執行中...</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 fill-current text-white" />
                  <span>執行 DSL (Execute)</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Preset Selector Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {DSL_PRESETS.map((preset) => {
          const isSelected = selectedPreset.id === preset.id;
          return (
            <button
              key={preset.id}
              onClick={() => handleSelectPreset(preset)}
              id={`preset-btn-${preset.id}`}
              className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                isSelected
                  ? 'bg-cyan-950/70 border-cyan-500 shadow-[0_0_12px_rgba(6,182,212,0.25)]'
                  : 'bg-slate-900/80 border-slate-800 hover:border-slate-700'
              }`}
            >
              <div>
                <div className="text-xs font-bold text-white mb-1 flex items-center gap-1.5">
                  <FileCode className="w-3.5 h-3.5 text-cyan-400" />
                  <span>{preset.name}</span>
                </div>
                <p className="text-[11px] text-slate-400 line-clamp-2">
                  {preset.description}
                </p>
              </div>
              <div className="mt-2 text-[10px] font-mono text-cyan-400/80">
                點擊載入腳本範本 &rarr;
              </div>
            </button>
          );
        })}
      </div>

      {/* Editor & Console Split Window */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Code Editor (7 cols) */}
        <div className="lg:col-span-7 bg-slate-900/90 rounded-2xl border border-slate-800 shadow-xl overflow-hidden flex flex-col">
          <div className="px-4 py-2.5 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex space-x-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
              </div>
              <span className="text-xs font-mono text-slate-400 ml-2">
                script_pipeline.whale_dsl
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={handleCopy}
                className="p-1.5 text-slate-400 hover:text-white rounded bg-slate-900 hover:bg-slate-800 cursor-pointer transition-colors"
                title="複製腳本"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>

          <div className="relative flex-1">
            <textarea
              value={editorCode}
              onChange={(e) => setEditorCode(e.target.value)}
              id="textarea-dsl-code"
              rows={16}
              className="w-full h-full p-4 bg-slate-950/90 text-cyan-300 font-mono text-xs leading-relaxed focus:outline-none resize-none border-none selection:bg-cyan-900 selection:text-white"
              spellCheck={false}
            />
          </div>
        </div>

        {/* Right: Real-time Terminal Execution Output (5 cols) */}
        <div className="lg:col-span-5 bg-slate-900/90 rounded-2xl border border-slate-800 shadow-xl overflow-hidden flex flex-col">
          <div className="px-4 py-2.5 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Terminal className="w-4 h-4 text-emerald-400" />
              <span className="text-xs font-mono text-slate-200 font-bold">
                執行輸出日誌 (Execution Logs)
              </span>
            </div>
            <button
              onClick={handleClearLogs}
              className="text-[10px] font-mono text-slate-400 hover:text-slate-200 px-2 py-0.5 rounded bg-slate-900 cursor-pointer"
            >
              清除
            </button>
          </div>

          <div className="p-4 bg-slate-950/95 font-mono text-[11px] space-y-2 flex-1 overflow-y-auto max-h-[380px] scrollbar-thin">
            {consoleLogs.map((log, i) => (
              <div key={i} className="flex items-start gap-2 leading-relaxed">
                <span className="text-slate-500 shrink-0 text-[10px]">{log.time}</span>
                <span className={`shrink-0 ${
                  log.type === 'success' ? 'text-emerald-400' :
                  log.type === 'warn' ? 'text-amber-400' :
                  'text-cyan-400'
                }`}>
                  [{log.type.toUpperCase()}]
                </span>
                <span className="text-slate-300 break-words">{log.message}</span>
              </div>
            ))}
          </div>

          {/* Micro Telemetry Bar */}
          <div className="p-3 bg-slate-950 border-t border-slate-800 text-[11px] font-mono text-slate-400 flex justify-between">
            <span>AST 語法校驗: <strong className="text-emerald-400">PASSED</strong></span>
            <span>DMA 映射: <strong className="text-cyan-400">0x7FFF_9A10_0000</strong></span>
          </div>
        </div>
      </div>
    </div>
  );
};
