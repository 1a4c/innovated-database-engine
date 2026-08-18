import React, { useState } from 'react';
import { 
  Sparkles, 
  Coins, 
  Car, 
  TrendingUp, 
  Play, 
  RotateCcw, 
  ShieldCheck, 
  CheckCircle2, 
  Users, 
  Radio,
  Zap,
  Activity,
  Layers
} from 'lucide-react';
import { ScenarioEvent } from '../types';

export const ScenarioSimulatorView: React.FC = () => {
  const [activeScenario, setActiveScenario] = useState<'metaverse' | 'sensing' | 'hft'>('metaverse');
  const [isSimulating, setIsSimulating] = useState<boolean>(false);
  const [events, setEvents] = useState<ScenarioEvent[]>([
    {
      id: 'EVT-01',
      timestamp: '17:24:40.812',
      source: 'Avatar-0x4910 (Neo Tokyo District)',
      type: 'NFT_DEED_PURCHASE',
      details: 'Transferred 250,000 USDT for Parcel #4081. In-Memory Crossover Matched.',
      latency: '24.2 µs',
      consistency: 'Strict Serializability'
    },
    {
      id: 'EVT-02',
      timestamp: '17:24:41.119',
      source: 'Avatar-0x882a (Genesis Plaza)',
      type: 'SESSION_RENEW',
      details: 'instant_renew_session: Multi-avatar collision resolved in memory ring.',
      latency: '26.8 µs',
      consistency: 'Strict Serializability'
    },
    {
      id: 'EVT-03',
      timestamp: '17:24:41.650',
      source: 'Autonomous-Vehicle-Fleet-09',
      type: '6G_ISAC_DOPPLER_VECTOR',
      details: '6G-whale_system: 1.2M radar tensor points direct DMA mapped to L1 memory.',
      latency: '18.4 µs',
      consistency: 'High-Throughput Streaming'
    }
  ]);

  const handleTriggerScenario = () => {
    setIsSimulating(true);
    const now = new Date();
    const timeStr = now.toTimeString().split(' ')[0] + '.' + String(now.getMilliseconds()).padStart(3, '0');

    setTimeout(() => {
      let newEvent: ScenarioEvent;
      if (activeScenario === 'metaverse') {
        newEvent = {
          id: `EVT-${Math.floor(Math.random() * 9000 + 1000)}`,
          timestamp: timeStr,
          source: `Metaverse-Avatar-0x${Math.floor(Math.random() * 65535).toString(16).toUpperCase()}`,
          type: 'INSTANT_SETTLEMENT',
          details: 'Executed instant_renew_session for Virtual Land parcel transaction with 0-stall crossover lock.',
          latency: `${(Math.random() * 10 + 20).toFixed(1)} µs`,
          consistency: 'Strict Serializability'
        };
      } else if (activeScenario === 'sensing') {
        newEvent = {
          id: `EVT-${Math.floor(Math.random() * 9000 + 1000)}`,
          timestamp: timeStr,
          source: '6G-ISAC-BaseStation-SubTHz-142G',
          type: 'SENSING_DATA_STREAM',
          details: '6G-whale_system.sensing_powered_data: Ingested 100Gbps point cloud into zero-copy hugepage ring.',
          latency: `${(Math.random() * 8 + 14).toFixed(1)} µs`,
          consistency: 'Zero-Copy Ingress'
        };
      } else {
        newEvent = {
          id: `EVT-${Math.floor(Math.random() * 9000 + 1000)}`,
          timestamp: timeStr,
          source: 'Global-HFT-Engine-Shard-Alpha',
          type: 'CROSSOVER_ARBITRAGE',
          details: 'mongodb_memory.established_crossover_matched: Settled 10,000 cross-exchange orders in L1 memory.',
          latency: `${(Math.random() * 6 + 18).toFixed(1)} µs`,
          consistency: 'Microsecond Consensus'
        };
      }

      setEvents(prev => [newEvent, ...prev.slice(0, 19)]);
      setIsSimulating(false);
    }, 350);
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-slate-900/90 rounded-2xl border border-cyan-900/50 p-6 shadow-xl relative overflow-hidden">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-700/60 text-cyan-400 text-xs font-mono">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Real-World High-Impact Application Scenarios</span>
            </div>
            <h2 className="text-2xl font-bold text-white tracking-tight">
              創新應用實景沙盒 (Live Scenario Demonstration)
            </h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              驗證「瞬時會話同步 (instant_renew_session)」與「殘留排序 (reminance_ordered)」在超大規模元宇宙金融、6G 通感一體化物聯網與全球極速高頻做市中的實際落地方案。
            </p>
          </div>

          <button
            onClick={handleTriggerScenario}
            disabled={isSimulating}
            id="btn-simulate-scenario-step"
            className="py-2.5 px-5 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold font-mono text-xs flex items-center gap-2 shadow-lg shadow-cyan-950 cursor-pointer transition-all disabled:opacity-50"
          >
            {isSimulating ? (
              <>
                <RotateCcw className="w-4 h-4 animate-spin text-white" />
                <span>模擬封包注入中...</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-current text-white" />
                <span>觸發即時事件 (Trigger Event)</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Scenario Selector Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Scenario 1: Metaverse Finance */}
        <div
          onClick={() => setActiveScenario('metaverse')}
          id="scenario-card-metaverse"
          className={`p-5 rounded-2xl border transition-all cursor-pointer relative overflow-hidden flex flex-col justify-between ${
            activeScenario === 'metaverse'
              ? 'bg-cyan-950/70 border-cyan-500 shadow-[0_0_15px_rgba(6,182,212,0.25)]'
              : 'bg-slate-900/80 border-slate-800 hover:border-slate-700'
          }`}
        >
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="w-9 h-9 rounded-xl bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-300">
                <Coins className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-900/60 text-cyan-300">
                100k+ 虛擬化身
              </span>
            </div>

            <h3 className="font-bold text-white text-base mb-1">
              元宇宙金融體系 (Metaverse Financials)
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              數十萬虛擬化身同時買賣數位地產、裝備與跨鏈資產。透過記憶體交叉匹配，達成 0 延遲過戶與瞬時會話延續。
            </p>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-800/80 text-[11px] font-mono text-cyan-300 flex justify-between">
            <span>核心機制:</span>
            <span>instant_renew_session</span>
          </div>
        </div>

        {/* Scenario 2: 6G ISAC Sensing */}
        <div
          onClick={() => setActiveScenario('sensing')}
          id="scenario-card-sensing"
          className={`p-5 rounded-2xl border transition-all cursor-pointer relative overflow-hidden flex flex-col justify-between ${
            activeScenario === 'sensing'
              ? 'bg-emerald-950/70 border-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.25)]'
              : 'bg-slate-900/80 border-slate-800 hover:border-slate-700'
          }`}
        >
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="w-9 h-9 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-300">
                <Radio className="w-5 h-5 animate-pulse" />
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-900/60 text-emerald-300">
                140GHz Sub-THz
              </span>
            </div>

            <h3 className="font-bold text-white text-base mb-1">
              6G 感知賦能空間數據 (6G-whale_system)
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              車聯網、無人機與城市 ISAC 雷達點雲直通資料庫記憶體，零拷貝 DMA 旁路內核，達成百萬級空間感知即時分析。
            </p>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-800/80 text-[11px] font-mono text-emerald-300 flex justify-between">
            <span>核心機制:</span>
            <span>sensing_powered_data</span>
          </div>
        </div>

        {/* Scenario 3: Global HFT Arbitrage */}
        <div
          onClick={() => setActiveScenario('hft')}
          id="scenario-card-hft"
          className={`p-5 rounded-2xl border transition-all cursor-pointer relative overflow-hidden flex flex-col justify-between ${
            activeScenario === 'hft'
              ? 'bg-amber-950/70 border-amber-500 shadow-[0_0_15px_rgba(245,158,11,0.25)]'
              : 'bg-slate-900/80 border-slate-800 hover:border-slate-700'
          }`}
        >
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="w-9 h-9 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-300">
                <TrendingUp className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-900/60 text-amber-300">
                25M IOPS
              </span>
            </div>

            <h3 className="font-bold text-white text-base mb-1">
              全球跨交易所高頻撮合 (HFT Orderbook)
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              分散於東京、新加坡與紐約的做市節點，在記憶體環中完成跨分片訂單無衝突撮合，殘留熱度自動分流歷史成交。
            </p>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-800/80 text-[11px] font-mono text-amber-300 flex justify-between">
            <span>核心機制:</span>
            <span>reminance_ordered</span>
          </div>
        </div>
      </div>

      {/* Scenario Live Event Stream Log */}
      <div className="bg-slate-900/80 rounded-2xl border border-slate-800 p-5 shadow-lg space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-cyan-400" />
            <h3 className="font-bold text-white text-base">
              即時應用場景事件流 (Live Event Stream)
            </h3>
          </div>
          <span className="text-xs font-mono text-slate-400">
            當前場景：<strong className="text-white uppercase">{activeScenario}</strong>
          </span>
        </div>

        <div className="space-y-2">
          {events.map((evt) => (
            <div
              key={evt.id}
              className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 hover:border-slate-700 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-mono"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-cyan-400 font-bold">{evt.id}</span>
                  <span className="text-slate-500 text-[10px]">{evt.timestamp}</span>
                  <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-300 text-[10px]">
                    {evt.type}
                  </span>
                </div>
                <div className="text-slate-300 font-sans text-xs">
                  {evt.details}
                </div>
                <div className="text-slate-400 text-[11px]">
                  來源實體: <span className="text-slate-300">{evt.source}</span>
                </div>
              </div>

              <div className="flex sm:flex-col items-end justify-between sm:justify-center shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-900 text-right">
                <div className="text-emerald-400 font-bold text-sm">
                  {evt.latency}
                </div>
                <div className="text-[10px] text-slate-400">
                  {evt.consistency}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
