import React, { useState } from 'react';
import { 
  Gauge, 
  TrendingUp, 
  Cpu, 
  Zap, 
  Radio, 
  ShieldCheck, 
  Sliders, 
  Flame,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Legend 
} from 'recharts';

export const BenchmarkLabView: React.FC = () => {
  const [concurrencyLevel, setConcurrencyLevel] = useState<number>(500000);
  const [carrierGhz, setCarrierGhz] = useState<number>(150);
  const [zeroCopyEnabled, setZeroCopyEnabled] = useState<boolean>(true);
  const [crossoverBatchWindowUs, setCrossoverBatchWindowUs] = useState<number>(30);

  // Calculate dynamic comparative metrics based on parameters
  const factor = (concurrencyLevel / 500000) * (carrierGhz / 140);
  const whaleThroughputMops = (24.8 * factor).toFixed(1);
  const legacyThroughputKops = (65.2 * (concurrencyLevel / 500000)).toFixed(0);

  const whaleLatencyUs = zeroCopyEnabled ? (26.4 * (1 / (carrierGhz / 140))).toFixed(1) : '94.2';
  const legacyLatencyMs = (15.8 * (concurrencyLevel / 300000)).toFixed(1);

  const whaleCpuUsage = zeroCopyEnabled ? 14.8 : 72.4;
  const legacyCpuUsage = 94.2;

  // Chart data for throughput comparison over time
  const throughputData = [
    { time: 'T0', whale_mops: 18.2, legacy_mops: 0.06 },
    { time: 'T1 (+200ms)', whale_mops: 22.4, legacy_mops: 0.07 },
    { time: 'T2 (+400ms)', whale_mops: 25.1, legacy_mops: 0.06 },
    { time: 'T3 (+600ms)', whale_mops: Number(whaleThroughputMops), legacy_mops: 0.08 },
    { time: 'T4 (+800ms)', whale_mops: 24.9, legacy_mops: 0.07 },
    { time: 'T5 (+1000ms)', whale_mops: 26.2, legacy_mops: 0.06 },
  ];

  // Latency breakdown data
  const latencyData = [
    { name: '空口傳輸 (RF/Ingress)', whale_us: 4.2, legacy_us: 2800 },
    { name: '內核協議棧 (Protocol Stack)', whale_us: 0.4, legacy_us: 3400 },
    { name: '會話同步 (Session Consensus)', whale_us: 18.6, legacy_us: 4500 },
    { name: '持久化落盤 (Storage I/O)', whale_us: 3.2, legacy_us: 5100 },
  ];

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-slate-900/90 rounded-2xl border border-cyan-900/50 p-6 shadow-xl relative overflow-hidden">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-700/60 text-cyan-400 text-xs font-mono">
              <Gauge className="w-3.5 h-3.5" />
              <span>Whale-Scale Stress Benchmark Laboratory</span>
            </div>
            <h2 className="text-2xl font-bold text-white tracking-tight">
              基準效能對比實驗室 (Whale-Scale vs. Traditional WAL DB)
            </h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              即時測試與量化「鯨級 6G 流式記憶體持久化」與「傳統關聯/NoSQL 磁碟日誌庫 (WAL / 2PC)」在 50 萬至百萬級極限併發下的吞吐量、P99 延遲與 CPU 損耗。
            </p>
          </div>
        </div>
      </div>

      {/* Interactive Controls & Parameters Matrix */}
      <div className="bg-slate-900/80 rounded-2xl border border-slate-800 p-5 shadow-lg space-y-4">
        <div className="flex items-center gap-2 mb-2">
          <Sliders className="w-5 h-5 text-cyan-400" />
          <h3 className="font-bold text-white text-base">
            實驗室工作負載與硬體參數微調 (Live Workload Controls)
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Concurrency Level Slider */}
          <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-slate-400">併發會話數 (Concurrency):</span>
              <span className="text-cyan-300 font-bold">{(concurrencyLevel / 1000).toFixed(0)}k</span>
            </div>
            <input
              type="range"
              min="100000"
              max="2000000"
              step="50000"
              value={concurrencyLevel}
              onChange={(e) => setConcurrencyLevel(Number(e.target.value))}
              id="slider-concurrency"
              className="w-full accent-cyan-500 cursor-pointer"
            />
            <div className="text-[10px] font-mono text-slate-500 flex justify-between">
              <span>100k</span>
              <span>1M</span>
              <span>2M Sessions</span>
            </div>
          </div>

          {/* 6G Carrier Frequency */}
          <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-slate-400">6G 載波頻率 (RF):</span>
              <span className="text-emerald-300 font-bold">{carrierGhz} GHz</span>
            </div>
            <input
              type="range"
              min="100"
              max="240"
              step="10"
              value={carrierGhz}
              onChange={(e) => setCarrierGhz(Number(e.target.value))}
              id="slider-carrier-freq"
              className="w-full accent-emerald-500 cursor-pointer"
            />
            <div className="text-[10px] font-mono text-slate-500 flex justify-between">
              <span>100 GHz (mmWave)</span>
              <span>240 GHz (Sub-THz)</span>
            </div>
          </div>

          {/* Crossover Batch Window */}
          <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-slate-400">交叉匹配視窗 (CAS Window):</span>
              <span className="text-amber-300 font-bold">{crossoverBatchWindowUs} µs</span>
            </div>
            <input
              type="range"
              min="10"
              max="100"
              step="5"
              value={crossoverBatchWindowUs}
              onChange={(e) => setCrossoverBatchWindowUs(Number(e.target.value))}
              id="slider-crossover-window"
              className="w-full accent-amber-500 cursor-pointer"
            />
            <div className="text-[10px] font-mono text-slate-500 flex justify-between">
              <span>10 µs (Ultra Fast)</span>
              <span>100 µs (High Batch)</span>
            </div>
          </div>

          {/* Zero-Copy Toggle */}
          <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 flex flex-col justify-between">
            <div className="text-xs font-mono text-slate-400 mb-1">零拷貝 DMA 旁路開關:</div>
            <button
              onClick={() => setZeroCopyEnabled(!zeroCopyEnabled)}
              id="btn-toggle-zerocopy"
              className={`py-2 px-3 rounded-lg font-mono text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-2 ${
                zeroCopyEnabled
                  ? 'bg-emerald-950/80 border border-emerald-600 text-emerald-300 shadow-[0_0_10px_rgba(16,185,129,0.2)]'
                  : 'bg-red-950/80 border border-red-700 text-red-300'
              }`}
            >
              <Zap className="w-3.5 h-3.5" />
              <span>{zeroCopyEnabled ? '零拷貝 (Zero-Copy) 已啟用' : '傳統內核拷貝模式'}</span>
            </button>
            <div className="text-[10px] font-mono text-slate-500 mt-1">
              {zeroCopyEnabled ? 'CPU 開銷減免 85%' : 'CPU 飽和內核中斷'}
            </div>
          </div>
        </div>
      </div>

      {/* Real-time Comparison Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Metric 1: Throughput */}
        <div className="p-5 rounded-2xl bg-slate-900/80 border border-cyan-900/50 shadow-lg space-y-2">
          <div className="text-xs font-mono text-slate-400 flex items-center justify-between">
            <span>實測總吞吐量 (Throughput)</span>
            <TrendingUp className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="text-3xl font-extrabold text-cyan-300 font-mono">
            {whaleThroughputMops} <span className="text-sm font-normal text-slate-400">M IOPS</span>
          </div>
          <div className="text-xs font-mono text-slate-400 pt-2 border-t border-slate-800 flex justify-between">
            <span>傳統 WAL 資料庫:</span>
            <span className="text-red-400 font-semibold">{legacyThroughputKops} k IOPS</span>
          </div>
          <div className="text-[11px] font-mono text-emerald-400">
            &uarr; 提升幅度：約 380x 吞吐
          </div>
        </div>

        {/* Metric 2: P99 End-to-End Latency */}
        <div className="p-5 rounded-2xl bg-slate-900/80 border border-emerald-900/50 shadow-lg space-y-2">
          <div className="text-xs font-mono text-slate-400 flex items-center justify-between">
            <span>端到端延遲 (P99 E2E Latency)</span>
            <Gauge className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-3xl font-extrabold text-emerald-300 font-mono">
            {whaleLatencyUs} <span className="text-sm font-normal text-slate-400">µs (微秒)</span>
          </div>
          <div className="text-xs font-mono text-slate-400 pt-2 border-t border-slate-800 flex justify-between">
            <span>傳統 2PC/磁碟落盤:</span>
            <span className="text-red-400 font-semibold">{legacyLatencyMs} ms (毫秒)</span>
          </div>
          <div className="text-[11px] font-mono text-emerald-400">
            &darr; 延遲降低：約 580x 超低延遲
          </div>
        </div>

        {/* Metric 3: CPU Overhead */}
        <div className="p-5 rounded-2xl bg-slate-900/80 border border-amber-900/50 shadow-lg space-y-2">
          <div className="text-xs font-mono text-slate-400 flex items-center justify-between">
            <span>CPU 佔用率 (Zero-Copy 效率)</span>
            <Cpu className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-3xl font-extrabold text-amber-300 font-mono">
            {whaleCpuUsage}% <span className="text-sm font-normal text-slate-400">負載</span>
          </div>
          <div className="text-xs font-mono text-slate-400 pt-2 border-t border-slate-800 flex justify-between">
            <span>傳統 Socket 複製模式:</span>
            <span className="text-red-400 font-semibold">{legacyCpuUsage}% (瓶頸)</span>
          </div>
          <div className="text-[11px] font-mono text-emerald-400">
            &bull; 零拷貝機制消除 85% 內核開銷
          </div>
        </div>
      </div>

      {/* Visual Charts: Recharts Realtime Plots */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chart 1: IOPS Line Chart */}
        <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-lg space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="font-bold text-white text-sm font-mono flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-cyan-400" />
              <span>極限吞吐量對比 (單位: 百萬 IOPS / 秒)</span>
            </h4>
            <span className="text-[10px] font-mono text-cyan-400">6G Whale-Scale 領先</span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={throughputData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="time" stroke="#64748b" textAnchor="middle" tick={{ fontSize: 11 }} />
                <YAxis stroke="#64748b" tick={{ fontSize: 11 }} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#020617', borderColor: '#334155', borderRadius: '8px', color: '#f8fafc', fontSize: '12px' }}
                />
                <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '8px' }} />
                <Line 
                  type="monotone" 
                  dataKey="whale_mops" 
                  name="6G Whale 流式記憶體架構 (M IOPS)" 
                  stroke="#06b6d4" 
                  strokeWidth={3} 
                  dot={{ r: 4, fill: '#06b6d4' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="legacy_mops" 
                  name="傳統磁碟先行 WAL 資料庫 (M IOPS)" 
                  stroke="#ef4444" 
                  strokeWidth={2} 
                  strokeDasharray="4 4"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Latency Breakdown Bar Chart */}
        <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-lg space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="font-bold text-white text-sm font-mono flex items-center gap-2">
              <Gauge className="w-4 h-4 text-emerald-400" />
              <span>各處理階段微秒延遲分解 (µs)</span>
            </h4>
            <span className="text-[10px] font-mono text-emerald-400">微秒級 vs 毫秒級</span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={latencyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="name" stroke="#64748b" tick={{ fontSize: 10 }} />
                <YAxis stroke="#64748b" tick={{ fontSize: 11 }} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#020617', borderColor: '#334155', borderRadius: '8px', color: '#f8fafc', fontSize: '12px' }}
                />
                <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '8px' }} />
                <Bar dataKey="whale_us" name="6G Whale 耗時 (µs)" fill="#10b981" radius={[4, 4, 0, 0]} />
                <Bar dataKey="legacy_us" name="傳統 WAL 耗時 (µs)" fill="#64748b" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
