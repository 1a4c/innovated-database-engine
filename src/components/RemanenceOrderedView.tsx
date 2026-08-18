import React, { useState } from 'react';
import { 
  Flame, 
  Zap, 
  Layers, 
  HardDrive, 
  Cpu, 
  ArrowDownUp, 
  RefreshCw, 
  Plus, 
  Sliders, 
  ShieldCheck,
  Activity,
  CheckCircle2
} from 'lucide-react';
import { MemoryChunk, StorageTier } from '../types';

interface RemanenceOrderedViewProps {
  chunks: MemoryChunk[];
  onAccessChunk: (chunkId: string) => void;
  onAddCustomChunk: (key: string, sizeKb: number, initialHeat: number) => void;
  onDecayAllChunks: () => void;
}

export const RemanenceOrderedView: React.FC<RemanenceOrderedViewProps> = ({
  chunks,
  onAccessChunk,
  onAddCustomChunk,
  onDecayAllChunks
}) => {
  const [newKey, setNewKey] = useState<string>('metaverse.nft.contract_state_7719');
  const [newSize, setNewSize] = useState<number>(256);
  const [newHeat, setNewHeat] = useState<number>(95);
  const [selectedFilter, setSelectedFilter] = useState<'ALL' | StorageTier>('ALL');

  const hotChunks = chunks.filter(c => c.tier === 'HOT_L1_MEMORY');
  const warmChunks = chunks.filter(c => c.tier === 'WARM_OPTANE_NVRAM');
  const coldChunks = chunks.filter(c => c.tier === 'COLD_DISAGGREGATED_DISK');

  const filteredChunks = selectedFilter === 'ALL' 
    ? chunks 
    : chunks.filter(c => c.tier === selectedFilter);

  const handleCreateChunk = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newKey.trim()) return;
    onAddCustomChunk(newKey, newSize, newHeat);
    setNewKey(`metaverse.session.${Math.floor(Math.random() * 90000 + 10000)}.state`);
  };

  return (
    <div className="space-y-6">
      {/* Top Overview Banner */}
      <div className="bg-slate-900/90 rounded-2xl border border-amber-900/50 p-6 shadow-xl relative overflow-hidden">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-950/80 border border-amber-700/60 text-amber-400 text-xs font-mono">
              <Flame className="w-3.5 h-3.5" />
              <span>DSL: reminance_ordered & Zero-Copy I/O Direct Buffer</span>
            </div>
            <h2 className="text-2xl font-bold text-white tracking-tight">
              殘留排序存儲 (reminance_ordered) & 零拷貝 (Zero-Copy)
            </h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              透過即時計算數據被訪問的<strong>「殘留熱度分（Remanence Heat Decay Score）」</strong>，自動在 
              <span className="text-red-400 font-semibold"> Hot (L1 HBM/RDMA)</span>、
              <span className="text-amber-400 font-semibold"> Warm (CXL/Optane NVRAM)</span> 與 
              <span className="text-blue-400 font-semibold"> Cold (NVMe 磁碟)</span> 間進行動態分層遷移。
              同時導入 <strong>Zero-Copy (eBPF-XDP + DMA)</strong> 機制，消弭所有用戶態與內核態間的記憶體複製，大幅釋放 CPU 運算資源。
            </p>
          </div>

          {/* Quick Heat Stat */}
          <div className="p-4 rounded-xl bg-slate-950 border border-amber-800/40 text-xs font-mono space-y-2 min-w-[220px]">
            <div className="text-slate-400">平均殘留熱度分:</div>
            <div className="text-2xl font-bold text-amber-400">
              {(chunks.reduce((acc, c) => acc + c.remanenceHeat, 0) / (chunks.length || 1)).toFixed(1)}°
            </div>
            <div className="text-slate-400 pt-1 border-t border-slate-900">
              Zero-Copy 減免 CPU: <span className="text-emerald-400 font-semibold">85.4%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Zero-Copy vs Legacy Kernel Copy Mechanism Comparison */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Zero-Copy Direct DMA Architecture */}
        <div className="p-5 rounded-2xl bg-slate-900/80 border border-emerald-900/50 shadow-lg space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-emerald-400" />
              <h3 className="font-bold text-white text-base">
                鯨級零拷貝引擎 (Zero-Copy Direct DMA Pipeline)
              </h3>
            </div>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-700">
              0 拷貝 / 0 Context Switch
            </span>
          </div>

          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3 font-mono text-xs">
            <div className="flex items-center justify-between p-2 rounded bg-slate-900 border border-slate-800">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-cyan-400" />
                <span className="text-slate-300">6G Sub-THz RF MAC/PHY</span>
              </div>
              <span className="text-cyan-400">100 Gbps / Beam</span>
            </div>

            <div className="text-center text-slate-500 text-[10px]">
              &darr; [PCIe Gen6 Direct DMA Engine - Bypass Kernel Stack]
            </div>

            <div className="flex items-center justify-between p-2 rounded bg-emerald-950/50 border border-emerald-600/50">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                <span className="text-emerald-200 font-bold">用戶空間共享記憶體環 (Hugepages)</span>
              </div>
              <span className="text-emerald-300 font-bold">Zero-Copy Buffer</span>
            </div>

            <div className="text-center text-slate-500 text-[10px]">
              &darr; [Crossover Matched in Memory &bull; Remanence Tiering]
            </div>

            <div className="flex items-center justify-between p-2 rounded bg-slate-900 border border-slate-800">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-purple-400" />
                <span className="text-slate-300">異步非阻塞落盤 (Async NVMe-oF)</span>
              </div>
              <span className="text-purple-300">Direct I/O</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs font-mono">
            <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 text-slate-300">
              <div className="text-slate-400 text-[10px]">CPU 中斷次數 / 秒:</div>
              <div className="text-base font-bold text-emerald-400">&lt; 1,200 次</div>
            </div>
            <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 text-slate-300">
              <div className="text-slate-400 text-[10px]">記憶體頻寬利用率:</div>
              <div className="text-base font-bold text-cyan-400">96.8% (極限吞吐)</div>
            </div>
          </div>
        </div>

        {/* Right: Remanence Heat Decay Model & Controls */}
        <div className="p-5 rounded-2xl bg-slate-900/80 border border-amber-900/50 shadow-lg space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Flame className="w-5 h-5 text-amber-400" />
              <h3 className="font-bold text-white text-base">
                殘留熱度衰減模型與動態分層控制器
              </h3>
            </div>
            <button
              onClick={onDecayAllChunks}
              id="btn-trigger-decay-step"
              className="flex items-center gap-1 px-2.5 py-1 rounded-md bg-amber-950/80 hover:bg-amber-900 border border-amber-700/60 text-amber-300 text-xs font-mono cursor-pointer transition-all"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>觸發時間衰減 (-5°)</span>
            </button>
          </div>

          {/* Mathematical formula badge */}
          <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs text-slate-300 space-y-1">
            <div className="text-amber-400 font-bold text-[11px]">
              殘留熱度公式 (Remanence Decay Formula):
            </div>
            <div className="text-slate-200 text-sm py-1 bg-slate-900 px-2 rounded border border-slate-800">
              <span className="text-amber-300">H(t)</span> = H₀ &times; e<sup>-0.045&times;&Delta;t</sup> + &alpha; &times; Access_Count
            </div>
            <div className="text-[10px] text-slate-400">
              &bull; <strong>熱層 (Hot Tier)</strong>: H(t) &gt;= 70° &bull; <strong>溫層 (Warm Tier)</strong>: 30° &lt;= H(t) &lt; 70° &bull; <strong>冷層 (Cold Tier)</strong>: H(t) &lt; 30°
            </div>
          </div>

          {/* Three Tier Capacity breakdown */}
          <div className="grid grid-cols-3 gap-3 text-xs font-mono">
            <div className="p-3 rounded-xl bg-red-950/40 border border-red-800/60 text-center">
              <div className="text-red-400 font-bold mb-1">HOT (L1 Memory)</div>
              <div className="text-lg font-bold text-white">{hotChunks.length} 個分塊</div>
              <div className="text-[10px] text-red-300 mt-1">L1 HBM / RDMA</div>
            </div>

            <div className="p-3 rounded-xl bg-amber-950/40 border border-amber-800/60 text-center">
              <div className="text-amber-400 font-bold mb-1">WARM (NVRAM)</div>
              <div className="text-lg font-bold text-white">{warmChunks.length} 個分塊</div>
              <div className="text-[10px] text-amber-300 mt-1">CXL / Optane</div>
            </div>

            <div className="p-3 rounded-xl bg-blue-950/40 border border-blue-800/60 text-center">
              <div className="text-blue-400 font-bold mb-1">COLD (Disk)</div>
              <div className="text-lg font-bold text-white">{coldChunks.length} 個分塊</div>
              <div className="text-[10px] text-blue-300 mt-1">Disaggregated NVMe</div>
            </div>
          </div>

          {/* Form to inject new chunk */}
          <form onSubmit={handleCreateChunk} className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-2 text-xs">
            <div className="font-bold text-slate-300 flex items-center gap-1 font-mono">
              <Plus className="w-3.5 h-3.5 text-cyan-400" />
              <span>手動注入記憶體分塊 (Inject Chunk):</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <input
                type="text"
                value={newKey}
                onChange={(e) => setNewKey(e.target.value)}
                placeholder="Key / Session ID"
                id="input-chunk-key"
                className="px-2.5 py-1.5 rounded bg-slate-900 border border-slate-800 text-slate-200 font-mono text-[11px] focus:outline-none focus:border-amber-500"
              />
              <div className="flex items-center gap-1">
                <input
                  type="number"
                  value={newSize}
                  onChange={(e) => setNewSize(Number(e.target.value))}
                  placeholder="KB"
                  id="input-chunk-size"
                  className="w-full px-2 py-1.5 rounded bg-slate-900 border border-slate-800 text-slate-200 font-mono text-[11px] focus:outline-none focus:border-amber-500"
                />
                <span className="text-[10px] text-slate-400 font-mono">KB</span>
              </div>
              <button
                type="submit"
                id="btn-create-chunk"
                className="py-1.5 px-3 rounded bg-amber-600 hover:bg-amber-500 text-white font-bold font-mono text-xs cursor-pointer transition-colors"
              >
                + 建立分塊
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Memory Chunks Grid with Live Heat Meter & Interactive Promotion */}
      <div className="bg-slate-900/80 rounded-2xl border border-slate-800 p-5 shadow-lg space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Layers className="w-5 h-5 text-amber-400" />
            <h3 className="font-bold text-white text-base">
              殘留熱度動態分層矩陣 (Active Remanence Tiering Grid)
            </h3>
          </div>

          {/* Tier Filters */}
          <div className="flex items-center gap-1.5 font-mono text-xs">
            <button
              onClick={() => setSelectedFilter('ALL')}
              className={`px-2.5 py-1 rounded-md cursor-pointer transition-all ${
                selectedFilter === 'ALL' ? 'bg-cyan-600 text-white' : 'bg-slate-950 text-slate-400 hover:text-slate-200'
              }`}
            >
              全部 ({chunks.length})
            </button>
            <button
              onClick={() => setSelectedFilter('HOT_L1_MEMORY')}
              className={`px-2.5 py-1 rounded-md cursor-pointer transition-all ${
                selectedFilter === 'HOT_L1_MEMORY' ? 'bg-red-600 text-white' : 'bg-slate-950 text-red-400 hover:bg-slate-800'
              }`}
            >
              Hot ({hotChunks.length})
            </button>
            <button
              onClick={() => setSelectedFilter('WARM_OPTANE_NVRAM')}
              className={`px-2.5 py-1 rounded-md cursor-pointer transition-all ${
                selectedFilter === 'WARM_OPTANE_NVRAM' ? 'bg-amber-600 text-white' : 'bg-slate-950 text-amber-400 hover:bg-slate-800'
              }`}
            >
              Warm ({warmChunks.length})
            </button>
            <button
              onClick={() => setSelectedFilter('COLD_DISAGGREGATED_DISK')}
              className={`px-2.5 py-1 rounded-md cursor-pointer transition-all ${
                selectedFilter === 'COLD_DISAGGREGATED_DISK' ? 'bg-blue-600 text-white' : 'bg-slate-950 text-blue-400 hover:bg-slate-800'
              }`}
            >
              Cold ({coldChunks.length})
            </button>
          </div>
        </div>

        {/* Chunks Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {filteredChunks.map((chunk) => {
            const isHot = chunk.tier === 'HOT_L1_MEMORY';
            const isWarm = chunk.tier === 'WARM_OPTANE_NVRAM';
            return (
              <div
                key={chunk.id}
                id={`card-chunk-${chunk.id}`}
                className={`p-4 rounded-xl border transition-all relative overflow-hidden flex flex-col justify-between ${
                  isHot
                    ? 'bg-slate-950/90 border-red-700/60 shadow-[0_0_12px_rgba(239,68,68,0.15)]'
                    : isWarm
                    ? 'bg-slate-950/90 border-amber-700/60 shadow-[0_0_12px_rgba(245,158,11,0.15)]'
                    : 'bg-slate-950/90 border-blue-900/60'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${
                      isHot 
                        ? 'bg-red-950 text-red-300 border-red-700/60' 
                        : isWarm 
                        ? 'bg-amber-950 text-amber-300 border-amber-700/60' 
                        : 'bg-blue-950 text-blue-300 border-blue-700/60'
                    }`}>
                      {chunk.tier.replace(/_/g, ' ')}
                    </span>
                    <span className="text-xs font-mono text-cyan-400">{chunk.sizeKb} KB</span>
                  </div>

                  <div className="font-mono text-xs font-bold text-slate-100 truncate mb-1" title={chunk.key}>
                    {chunk.key}
                  </div>

                  <div className="text-[11px] text-slate-400 font-mono space-y-1 my-2">
                    <div className="flex justify-between">
                      <span>來源節點:</span>
                      <span className="text-slate-300">{chunk.nodeOrigin}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>訪問計數:</span>
                      <span className="text-cyan-300">{chunk.accessCount.toLocaleString()} 次</span>
                    </div>
                    <div className="flex justify-between">
                      <span>DMA 零拷貝位址:</span>
                      <span className="text-slate-400">{chunk.zeroCopyAddress}</span>
                    </div>
                  </div>
                </div>

                <div>
                  {/* Heat Decay Progress Bar */}
                  <div className="my-2">
                    <div className="flex justify-between text-[11px] font-mono mb-1">
                      <span className="text-slate-400">殘留熱度 (Remanence):</span>
                      <span className={`font-bold ${
                        isHot ? 'text-red-400' : isWarm ? 'text-amber-400' : 'text-blue-400'
                      }`}>
                        {chunk.remanenceHeat.toFixed(1)}°
                      </span>
                    </div>
                    <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          isHot 
                            ? 'bg-gradient-to-r from-amber-500 to-red-500' 
                            : isWarm 
                            ? 'bg-gradient-to-r from-blue-500 to-amber-500' 
                            : 'bg-blue-600'
                        }`}
                        style={{ width: `${Math.min(100, chunk.remanenceHeat)}%` }}
                      />
                    </div>
                  </div>

                  {/* Interactive Button: Touch / Read / Reheat */}
                  <button
                    onClick={() => onAccessChunk(chunk.id)}
                    id={`btn-access-chunk-${chunk.id}`}
                    className="w-full mt-2 py-1.5 px-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-mono flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                  >
                    <Flame className="w-3 h-3 text-amber-400" />
                    <span>觸發存取升溫 (+25°)</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
