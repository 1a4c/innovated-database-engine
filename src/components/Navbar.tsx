import React from 'react';
import { 
  Zap, 
  Layers, 
  GitMerge, 
  Flame, 
  Code2, 
  Gauge, 
  Radio, 
  Play, 
  RefreshCw,
  Sparkles,
  Server
} from 'lucide-react';
import { SystemTab } from '../types';

interface NavbarProps {
  activeTab: SystemTab;
  setActiveTab: (tab: SystemTab) => void;
  liveThroughputTbps: number;
  liveIopsMops: number;
  carrierGhz: number;
  onInjectBurst: () => void;
  onStimulateDecay: () => void;
  isSimulating: boolean;
  setIsSimulating: (val: boolean) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  liveThroughputTbps,
  liveIopsMops,
  carrierGhz,
  onInjectBurst,
  onStimulateDecay,
  isSimulating,
  setIsSimulating
}) => {
  const tabs: { id: SystemTab; label: string; icon: React.ReactNode; badge?: string }[] = [
    { id: 'overview', label: '架構全景 (Architecture)', icon: <Layers className="w-4 h-4" /> },
    { id: 'crossover_matching', label: '瞬時會話交叉匹配 (Crossover)', icon: <GitMerge className="w-4 h-4" />, badge: 'DSL' },
    { id: 'remanence_storage', label: '殘留排序與零拷貝 (Remanence)', icon: <Flame className="w-4 h-4" /> },
    { id: 'dsl_console', label: 'DSL 終端與控制台 (Console)', icon: <Code2 className="w-4 h-4" /> },
    { id: 'benchmark_lab', label: '基準效能實驗室 (Benchmark)', icon: <Gauge className="w-4 h-4" /> },
    { id: 'scenarios', label: '實景應用沙盒 (Scenarios)', icon: <Sparkles className="w-4 h-4" /> },
  ];

  return (
    <header className="sticky top-0 z-50 bg-slate-950/90 backdrop-blur-md border-b border-cyan-900/40 text-slate-100">
      {/* Top Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3 border-b border-slate-900">
        <div className="flex items-center gap-3">
          <div className="relative flex items-center justify-center w-9 h-9 rounded-lg bg-gradient-to-br from-cyan-500/20 to-blue-600/30 border border-cyan-500/40 text-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.25)]">
            <Zap className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-base font-bold tracking-tight text-white flex items-center gap-1.5">
                <span>6G 鯨級流式記憶體持久化架構</span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-cyan-950 text-cyan-400 border border-cyan-800/60 font-mono">
                  Whale-Scale v2.6
                </span>
              </h1>
            </div>
            <p className="text-xs text-slate-400 font-mono hidden sm:block">
              Streaming Memory-First Persistence &bull; mongodb_memory.established_crossover_matched
            </p>
          </div>
        </div>

        {/* Real-time Telemetry Pills & Action Controls */}
        <div className="flex items-center flex-wrap gap-2 text-xs font-mono">
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-900/80 border border-slate-800 text-slate-300">
            <Radio className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
            <span className="text-slate-400">6G RF:</span>
            <span className="text-cyan-300 font-semibold">{carrierGhz.toFixed(1)} GHz</span>
          </div>

          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-900/80 border border-slate-800 text-slate-300">
            <Server className="w-3.5 h-3.5 text-emerald-400" />
            <span className="text-slate-400">頻寬:</span>
            <span className="text-emerald-300 font-semibold">{liveThroughputTbps.toFixed(2)} Tbps</span>
          </div>

          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-900/80 border border-slate-800 text-slate-300">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
            <span className="text-slate-400">IOPS:</span>
            <span className="text-amber-300 font-semibold">{liveIopsMops.toFixed(1)}M /s</span>
          </div>

          <button
            onClick={onInjectBurst}
            id="btn-inject-burst"
            className="flex items-center gap-1.5 px-3 py-1 rounded-md bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-medium shadow-[0_0_12px_rgba(6,182,212,0.3)] transition-all cursor-pointer"
            title="模擬 6G 鯨級突發吞吐與交叉匹配"
          >
            <Zap className="w-3.5 h-3.5" />
            <span>注入突發流</span>
          </button>

          <button
            onClick={() => setIsSimulating(!isSimulating)}
            id="btn-toggle-simulation"
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md border transition-all cursor-pointer ${
              isSimulating 
                ? 'bg-emerald-950/60 border-emerald-700/60 text-emerald-300 hover:bg-emerald-900/60' 
                : 'bg-slate-900 border-slate-700 text-slate-400 hover:text-slate-200'
            }`}
          >
            {isSimulating ? (
              <>
                <RefreshCw className="w-3.5 h-3.5 animate-spin text-emerald-400" />
                <span>實時模擬中</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5" />
                <span>啟動模擬</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center space-x-1 overflow-x-auto py-1 scrollbar-thin">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              id={`nav-tab-${tab.id}`}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all whitespace-nowrap cursor-pointer ${
                isActive
                  ? 'bg-gradient-to-r from-cyan-500/15 to-blue-600/15 text-cyan-300 border border-cyan-500/30 shadow-[0_0_10px_rgba(6,182,212,0.15)]'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60 border border-transparent'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
              {tab.badge && (
                <span className="text-[10px] px-1.5 py-0.2 bg-cyan-900/50 text-cyan-300 rounded font-mono border border-cyan-700/50">
                  {tab.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>
    </header>
  );
};
