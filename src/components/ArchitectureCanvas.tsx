import React, { useState } from 'react';
import { 
  Radio, 
  Cpu, 
  GitMerge, 
  Flame, 
  HardDrive, 
  ArrowRight, 
  ShieldCheck, 
  Zap, 
  CheckCircle2, 
  Activity, 
  Layers,
  Sparkles,
  Info
} from 'lucide-react';
import { NodeMetrics, MemoryChunk } from '../types';

interface ArchitectureCanvasProps {
  nodes: NodeMetrics[];
  chunks: MemoryChunk[];
  onSelectChunk: (chunk: MemoryChunk) => void;
  onRunDslDemo: (mode: string) => void;
}

export const ArchitectureCanvas: React.FC<ArchitectureCanvasProps> = ({
  nodes,
  chunks,
  onSelectChunk,
  onRunDslDemo
}) => {
  const [selectedStage, setSelectedStage] = useState<string>('crossover');
  const [activeLayerInfo, setActiveLayerInfo] = useState<string | null>(null);

  const hotCount = chunks.filter(c => c.tier === 'HOT_L1_MEMORY').length;
  const warmCount = chunks.filter(c => c.tier === 'WARM_OPTANE_NVRAM').length;
  const coldCount = chunks.filter(c => c.tier === 'COLD_DISAGGREGATED_DISK').length;

  return (
    <div className="space-y-6">
      {/* Hero Headline & Architectural Overview */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-900/90 to-cyan-950/40 p-6 rounded-2xl border border-cyan-900/40 shadow-xl relative overflow-hidden">
        <div className="absolute -right-16 -top-16 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -left-16 -bottom-16 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-700/60 text-cyan-400 text-xs font-mono">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              <span>DSL: mongodb_memory.established_crossover_matched & 6G-whale_system.sensing_powered_data</span>
            </div>
            <div className="text-xs font-mono text-slate-400">
              架構創新：6G 通訊協定直通資料庫 I/O 層 &bull; 記憶體優先零拷貝持久化
            </div>
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-2">
            鯨級 (Whale-Scale) 6G 超大頻寬流式記憶體架構
          </h2>
          <p className="text-slate-300 text-sm max-w-4xl leading-relaxed">
            突破傳統「磁碟先行 (WAL) / 內核拷貝」瓶頸，將 6G Sub-THz 高頻寬通訊協定直接綁定至資料庫記憶體 I/O 管道。
            在數據落盤前，先於分散式記憶體環中完成<span className="text-cyan-300 font-semibold">「交叉匹配 (Crossover Matched)」</span>達成瞬時會話同步，並透過<span className="text-amber-300 font-semibold">「殘留排序 (Remanence-Ordered)」</span>與<span className="text-emerald-300 font-semibold">「零拷貝 (Zero-copy)」</span>技術實現超高吞吐與極低延遲。
          </p>

          {/* Quick Action Matrix */}
          <div className="mt-4 flex flex-wrap gap-2 pt-2 border-t border-slate-800">
            <button
              onClick={() => onRunDslDemo('instant_renew')}
              id="btn-demo-instant-renew"
              className="px-3 py-1.5 rounded-lg bg-cyan-900/40 hover:bg-cyan-800/60 border border-cyan-600/50 text-cyan-200 text-xs font-mono flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <GitMerge className="w-3.5 h-3.5 text-cyan-400" />
              <span>驗證：瞬時會話交叉匹配 (instant_renew_session)</span>
            </button>

            <button
              onClick={() => onRunDslDemo('remanence_decay')}
              id="btn-demo-remanence-decay"
              className="px-3 py-1.5 rounded-lg bg-amber-900/30 hover:bg-amber-800/50 border border-amber-600/50 text-amber-200 text-xs font-mono flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <Flame className="w-3.5 h-3.5 text-amber-400" />
              <span>驗證：殘留熱度自動分層存儲 (reminance_ordered)</span>
            </button>

            <button
              onClick={() => onRunDslDemo('zero_copy')}
              id="btn-demo-zero-copy"
              className="px-3 py-1.5 rounded-lg bg-emerald-900/30 hover:bg-emerald-800/50 border border-emerald-600/50 text-emerald-200 text-xs font-mono flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <Zap className="w-3.5 h-3.5 text-emerald-400" />
              <span>驗證：零拷貝 (Zero-Copy DMA) 85% CPU 開銷減免</span>
            </button>
          </div>
        </div>
      </div>

      {/* Interactive 5-Stage Architecture Topology Visualizer */}
      <div className="bg-slate-900/80 rounded-2xl border border-slate-800 p-5 shadow-lg">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Layers className="w-5 h-5 text-cyan-400" />
            <h3 className="font-bold text-white text-base">
              五階鯨級流式持久化處理管道 (5-Stage Streaming Pipeline)
            </h3>
          </div>
          <span className="text-xs font-mono text-cyan-400/80">點擊各階層檢視內部協定與數據流</span>
        </div>

        {/* The Pipeline Interactive Diagram */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-3 relative">
          {/* Stage 1: 6G Ingress */}
          <div 
            onClick={() => setSelectedStage('6g_ingress')}
            id="stage-6g-ingress"
            className={`p-4 rounded-xl border transition-all cursor-pointer relative overflow-hidden ${
              selectedStage === '6g_ingress'
                ? 'bg-cyan-950/60 border-cyan-500 shadow-[0_0_15px_rgba(6,182,212,0.25)]'
                : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-900/60 text-cyan-300">STAGE 01</span>
              <Radio className="w-4 h-4 text-cyan-400 animate-pulse" />
            </div>
            <h4 className="font-bold text-sm text-white mb-1">6G 通訊直通 I/O 層</h4>
            <p className="text-xs text-slate-400 leading-relaxed font-mono">
              6G-whale_system.sensing_powered_data
            </p>
            <div className="mt-3 pt-2 border-t border-slate-800/80 text-[11px] text-slate-300 space-y-1 font-mono">
              <div className="flex justify-between">
                <span>頻段:</span>
                <span className="text-cyan-300">140~220 GHz</span>
              </div>
              <div className="flex justify-between">
                <span>空口延遲:</span>
                <span className="text-emerald-400">&lt; 10 µs</span>
              </div>
            </div>
          </div>

          {/* Stage 2: Zero-Copy Kernel Bypass */}
          <div 
            onClick={() => setSelectedStage('zero_copy')}
            id="stage-zero-copy"
            className={`p-4 rounded-xl border transition-all cursor-pointer relative overflow-hidden ${
              selectedStage === 'zero_copy'
                ? 'bg-emerald-950/60 border-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.25)]'
                : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-900/60 text-emerald-300">STAGE 02</span>
              <Zap className="w-4 h-4 text-emerald-400" />
            </div>
            <h4 className="font-bold text-sm text-white mb-1">零拷貝 DMA 環形緩衝</h4>
            <p className="text-xs text-slate-400 leading-relaxed font-mono">
              eBPF-XDP User-space Direct
            </p>
            <div className="mt-3 pt-2 border-t border-slate-800/80 text-[11px] text-slate-300 space-y-1 font-mono">
              <div className="flex justify-between">
                <span>CPU 減免:</span>
                <span className="text-emerald-300">~85.2%</span>
              </div>
              <div className="flex justify-between">
                <span>上下文切換:</span>
                <span className="text-emerald-400">0 次 (Bypass)</span>
              </div>
            </div>
          </div>

          {/* Stage 3: In-Memory Crossover Matching */}
          <div 
            onClick={() => setSelectedStage('crossover')}
            id="stage-crossover"
            className={`p-4 rounded-xl border transition-all cursor-pointer relative overflow-hidden ${
              selectedStage === 'crossover'
                ? 'bg-blue-950/60 border-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.25)]'
                : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-blue-900/60 text-blue-300">STAGE 03</span>
              <GitMerge className="w-4 h-4 text-blue-400 animate-spin" />
            </div>
            <h4 className="font-bold text-sm text-white mb-1">記憶體交叉匹配</h4>
            <p className="text-xs text-slate-400 leading-relaxed font-mono">
              mongodb_memory.established_crossover_matched
            </p>
            <div className="mt-3 pt-2 border-t border-slate-800/80 text-[11px] text-slate-300 space-y-1 font-mono">
              <div className="flex justify-between">
                <span>瞬時會話同步:</span>
                <span className="text-blue-300">26.4 µs</span>
              </div>
              <div className="flex justify-between">
                <span>分散式一致性:</span>
                <span className="text-emerald-400">嚴格可串行化</span>
              </div>
            </div>
          </div>

          {/* Stage 4: Remanence-Ordered Storage */}
          <div 
            onClick={() => setSelectedStage('remanence')}
            id="stage-remanence"
            className={`p-4 rounded-xl border transition-all cursor-pointer relative overflow-hidden ${
              selectedStage === 'remanence'
                ? 'bg-amber-950/60 border-amber-500 shadow-[0_0_15px_rgba(245,158,11,0.25)]'
                : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-900/60 text-amber-300">STAGE 04</span>
              <Flame className="w-4 h-4 text-amber-400" />
            </div>
            <h4 className="font-bold text-sm text-white mb-1">殘留排序自動分層</h4>
            <p className="text-xs text-slate-400 leading-relaxed font-mono">
              reminance_ordered (Hot/Warm/Cold)
            </p>
            <div className="mt-3 pt-2 border-t border-slate-800/80 text-[11px] text-slate-300 space-y-1 font-mono">
              <div className="flex justify-between">
                <span>熱階分佈:</span>
                <span className="text-amber-300">{hotCount} Hot / {warmCount} Warm</span>
              </div>
              <div className="flex justify-between">
                <span>熱度衰減:</span>
                <span className="text-cyan-400">指數動態評分</span>
              </div>
            </div>
          </div>

          {/* Stage 5: Disaggregated Async Persistence */}
          <div 
            onClick={() => setSelectedStage('persistence')}
            id="stage-persistence"
            className={`p-4 rounded-xl border transition-all cursor-pointer relative overflow-hidden ${
              selectedStage === 'persistence'
                ? 'bg-purple-950/60 border-purple-500 shadow-[0_0_15px_rgba(168,85,247,0.25)]'
                : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-purple-900/60 text-purple-300">STAGE 05</span>
              <HardDrive className="w-4 h-4 text-purple-400" />
            </div>
            <h4 className="font-bold text-sm text-white mb-1">解耦式異步落盤</h4>
            <p className="text-xs text-slate-400 leading-relaxed font-mono">
              Non-blocking WAL Stream
            </p>
            <div className="mt-3 pt-2 border-t border-slate-800/80 text-[11px] text-slate-300 space-y-1 font-mono">
              <div className="flex justify-between">
                <span>冷階歸檔:</span>
                <span className="text-purple-300">{coldCount} Chunks</span>
              </div>
              <div className="flex justify-between">
                <span>寫入阻滯:</span>
                <span className="text-emerald-400">0 毫秒 (Zero-Stall)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Deep Dive Details on Selected Stage */}
        <div className="mt-5 p-4 rounded-xl bg-slate-950 border border-slate-800">
          {selectedStage === '6g_ingress' && (
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-cyan-400 font-bold text-sm">
                <Radio className="w-4 h-4" />
                <span>創新亮點：將 6G Sub-THz 通訊協定直接整合至資料庫 I/O 層 (DSL: 6G-whale_system.sensing_powered_data)</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                傳統架構中，無線數據需經過實體層 &rarr; 網卡中斷 &rarr; TCP/IP 棧 &rarr; Socket 拷貝 &rarr; 資料庫驅動 &rarr; WAL 寫入磁碟，造成嚴重的毫秒級延遲。
                鯨級 (Whale-scale) 架構透過 6G ISAC (通感算一體) 協定，直接在硬體 MAC/PHY 層開闢 DMA 記憶體通道，將億級感知向量與高頻交易信號直推至共享記憶體環，實現超寬頻與微秒級處理。
              </p>
            </div>
          )}

          {selectedStage === 'zero_copy' && (
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
                <Zap className="w-4 h-4" />
                <span>核心機制：零拷貝 (Zero-Copy) 與 eBPF-XDP 內核旁路</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                封包進入網卡後，直接透過 PCIe DMA 寫入用戶空間記憶體頁 (Hugepages)，完全繞過 Linux 內核協議棧與上下文切換。
                實測顯示可減少 <strong className="text-emerald-300">85% 以上的 CPU 中斷與數據拷貝開銷</strong>，使單節點可輕鬆承載超過 2,000 萬 IOPS 的極限併發。
              </p>
            </div>
          )}

          {selectedStage === 'crossover' && (
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-blue-400 font-bold text-sm">
                <GitMerge className="w-4 h-4" />
                <span>核心機制：瞬時會話同步 (instant_renew_session) 與 記憶體交叉匹配 (established_crossover_matched)</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                當元宇宙多方交易或分散式節點同時對同一資產發起狀態變更時，數據無須等待漫長的磁碟鎖定。
                系統在分散式記憶體中直接建立<strong className="text-blue-300">「交叉匹配環 (Crossover Ring)」</strong>，透過無鎖原子比較交換 (CAS) 瞬時判定交易順序與會話有效性，耗時僅 20~40 微秒，徹底解決超大規模元宇宙金融與高頻撮合的數據一致性瓶頸。
              </p>
            </div>
          )}

          {selectedStage === 'remanence' && (
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
                <Flame className="w-4 h-4" />
                <span>核心機制：殘留排序存儲 (reminance_ordered) 自動三層冷熱分流</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                每一份記憶體數據均持有即時「殘留熱度分（Remanence Heat）」：H(t) = H₀ &times; e<sup>-&lambda;t</sup> + &alpha; &times; AccessCount。
                高頻訪問數據常駐於 <span className="text-red-400 font-semibold">Hot Tier (L1 HBM/RDMA)</span>；隨著時間推移與熱度衰退，自動平滑降階至 <span className="text-amber-400 font-semibold">Warm Tier (CXL/Optane NVRAM)</span> 與 <span className="text-blue-400 font-semibold">Cold Tier (NVMe Disk)</span>，大幅優化記憶體成本與 I/O 效率。
              </p>
            </div>
          )}

          {selectedStage === 'persistence' && (
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-purple-400 font-bold text-sm">
                <HardDrive className="w-4 h-4" />
                <span>核心機制：解耦式異步落盤 (Disaggregated Async Persistence)</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                前端請求在記憶體交叉匹配成功的瞬間即向客戶端反饋確認 (Ack)，後續由專屬背景 DMA 引擎以大區塊批量方式將冷/溫數據持久化至 NVMe-oF 解耦式磁碟陣列，達成真正的「記憶體優先、磁碟零等待 (Zero-Stall Persistence)」。
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Distributed 6G Whale Nodes Grid */}
      <div className="bg-slate-900/80 rounded-2xl border border-slate-800 p-5 shadow-lg">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Cpu className="w-5 h-5 text-emerald-400" />
            <h3 className="font-bold text-white text-base">
              分佈式 6G 鯨級節點矩陣 (Active Whale Cluster Nodes)
            </h3>
          </div>
          <div className="flex items-center gap-2">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-xs font-mono text-emerald-400">4 節點全交叉同步</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {nodes.map((node) => (
            <div 
              key={node.nodeId}
              id={`card-node-${node.nodeId}`}
              className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-cyan-700/60 transition-all group relative overflow-hidden"
            >
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h4 className="font-bold text-sm text-white group-hover:text-cyan-300 transition-colors">
                    {node.name}
                  </h4>
                  <span className="text-[11px] font-mono text-slate-400">{node.nodeId}</span>
                </div>
                <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${
                  node.status === 'ONLINE' 
                    ? 'bg-emerald-950/80 text-emerald-300 border-emerald-700/60'
                    : 'bg-blue-950/80 text-blue-300 border-blue-700/60'
                }`}>
                  {node.status}
                </span>
              </div>

              <div className="space-y-2 mt-3 pt-2 border-t border-slate-800/80 font-mono text-xs">
                <div className="flex justify-between items-center text-slate-300">
                  <span className="text-slate-400">6G 載波:</span>
                  <span className="text-cyan-300 font-semibold">{node.carrierFreqGhz} GHz</span>
                </div>
                <div className="flex justify-between items-center text-slate-300">
                  <span className="text-slate-400">記憶體吞吐:</span>
                  <span className="text-emerald-300 font-semibold">{node.memoryThroughputTbps} Tbps</span>
                </div>
                <div className="flex justify-between items-center text-slate-300">
                  <span className="text-slate-400">零拷貝 CPU 減免:</span>
                  <span className="text-amber-300 font-semibold">{node.zeroCopyCpuReductionPct}%</span>
                </div>
                <div className="flex justify-between items-center text-slate-300">
                  <span className="text-slate-400">會話數:</span>
                  <span className="text-white">{node.activeSessions.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center text-slate-300">
                  <span className="text-slate-400">交叉匹配率:</span>
                  <span className="text-cyan-400">{node.crossoverMatchedRate}%</span>
                </div>
              </div>

              {/* Mini visual bar for Remanence Hotness */}
              <div className="mt-3">
                <div className="flex justify-between text-[10px] text-slate-400 mb-1 font-mono">
                  <span>殘留熱存儲佔比 (Hot Ratio)</span>
                  <span className="text-amber-400 font-semibold">{node.remanenceHotRatio}%</span>
                </div>
                <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-amber-500 to-red-500 rounded-full"
                    style={{ width: `${node.remanenceHotRatio}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Live Memory Chunk Quick Inspector */}
      <div className="bg-slate-900/80 rounded-2xl border border-slate-800 p-5 shadow-lg">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-cyan-400" />
            <h3 className="font-bold text-white text-base">
              流式記憶體分塊與熱度殘留隊列 (Streaming Memory Buffer Queue)
            </h3>
          </div>
          <span className="text-xs font-mono text-slate-400">即時分層流向與零拷貝實體位址</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
          {chunks.slice(0, 4).map((chunk) => (
            <div
              key={chunk.id}
              onClick={() => onSelectChunk(chunk)}
              id={`chunk-overview-${chunk.id}`}
              className="p-3.5 rounded-xl bg-slate-950 border border-slate-800/80 hover:border-cyan-500/60 transition-all cursor-pointer group"
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${
                  chunk.tier === 'HOT_L1_MEMORY'
                    ? 'bg-red-950/80 text-red-300 border border-red-700/60'
                    : chunk.tier === 'WARM_OPTANE_NVRAM'
                    ? 'bg-amber-950/80 text-amber-300 border border-amber-700/60'
                    : 'bg-blue-950/80 text-blue-300 border border-blue-700/60'
                }`}>
                  {chunk.tier.replace('_', ' ')}
                </span>
                <span className="text-[10px] font-mono text-cyan-400">{chunk.sizeKb} KB</span>
              </div>

              <div className="text-xs font-bold text-slate-200 group-hover:text-cyan-300 truncate font-mono mb-1">
                {chunk.key}
              </div>

              <div className="text-[11px] font-mono text-slate-400 flex justify-between mt-2 pt-1 border-t border-slate-900">
                <span>殘留熱度:</span>
                <span className="text-amber-300 font-semibold">{chunk.remanenceHeat.toFixed(1)}°</span>
              </div>
              <div className="text-[11px] font-mono text-slate-400 flex justify-between">
                <span>DMA 實體位址:</span>
                <span className="text-slate-300">{chunk.zeroCopyAddress}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
