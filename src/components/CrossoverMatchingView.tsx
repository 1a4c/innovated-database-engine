import React, { useState } from 'react';
import { 
  GitMerge, 
  RefreshCw, 
  Zap, 
  ShieldCheck, 
  Clock, 
  ArrowRight, 
  CheckCircle2, 
  AlertTriangle,
  Play,
  Lock,
  Unlock,
  Coins,
  Cpu,
  Layers
} from 'lucide-react';
import { CrossoverTransaction, NodeMetrics } from '../types';

interface CrossoverMatchingViewProps {
  transactions: CrossoverTransaction[];
  nodes: NodeMetrics[];
  onTriggerInstantRenew: (customPayload?: string) => void;
}

export const CrossoverMatchingView: React.FC<CrossoverMatchingViewProps> = ({
  transactions,
  nodes,
  onTriggerInstantRenew
}) => {
  const [selectedTx, setSelectedTx] = useState<CrossoverTransaction | null>(transactions[0] || null);
  const [activeStep, setActiveStep] = useState<number>(3);
  const [simulatedConflict, setSimulatedConflict] = useState<boolean>(false);
  const [customSessionKey, setCustomSessionKey] = useState<string>('sess_metaverse_avatar_whale_9981');
  const [customAmount, setCustomAmount] = useState<number>(50000);
  const [targetAsset, setTargetAsset] = useState<string>('METAVERSE_GENESIS_DISTRICT_7');

  const handleRunInstantRenew = () => {
    const payload = `instant_renew_session [${customSessionKey}]: Transfer $${customAmount.toLocaleString()} -> ${targetAsset}`;
    onTriggerInstantRenew(payload);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner explaining the innovation */}
      <div className="bg-slate-900/90 rounded-2xl border border-blue-900/50 p-6 shadow-xl relative overflow-hidden">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950/80 border border-blue-700/60 text-blue-400 text-xs font-mono">
              <GitMerge className="w-3.5 h-3.5" />
              <span>DSL: mongodb_memory.established_crossover_matched</span>
            </div>
            <h2 className="text-2xl font-bold text-white tracking-tight">
              瞬時會話同步 (instant_renew_session) & 記憶體交叉匹配
            </h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              在傳統關聯式或 NoSQL 資料庫中，分散式交易需等待兩階段提交 (2PC) 與磁碟預寫日誌 (WAL) 落盤，延遲達 10~50 毫秒，極易造成鎖競爭與會話中斷。
              <strong>「鯨級交叉匹配架構」</strong>使數據在進入磁碟前，直接於分散式記憶體環完成 Crossover Matching，在 <strong>20~40 微秒內完成會話原子鎖定與一致性驗證</strong>，專為超大規模元宇宙金融與高頻撮合設計。
            </p>
          </div>

          {/* Quick Metrics Badge */}
          <div className="p-4 rounded-xl bg-slate-950 border border-blue-800/40 text-xs font-mono space-y-2 min-w-[220px]">
            <div className="text-slate-400">瞬時同步延遲 (P99):</div>
            <div className="text-2xl font-bold text-emerald-400 flex items-center gap-1.5">
              <span>26.4 µs</span>
              <span className="text-[10px] text-slate-400 font-normal">(傳統: 15.2 ms)</span>
            </div>
            <div className="text-slate-400 pt-1 border-t border-slate-900">
              一致性級別: <span className="text-cyan-300 font-semibold">Strict Serializability</span>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive In-Memory Crossover Matching Execution Engine */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Interactive Transaction Trigger & Session Generator */}
        <div className="bg-slate-900/80 rounded-2xl border border-slate-800 p-5 shadow-lg space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-white text-base flex items-center gap-2">
              <Coins className="w-4 h-4 text-cyan-400" />
              <span>元宇宙金融會話控制器</span>
            </h3>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-blue-950 text-blue-300 border border-blue-800">
              Real-time Ingress
            </span>
          </div>

          <div className="space-y-3 text-xs">
            <div>
              <label className="block text-slate-400 font-mono mb-1">會話識別碼 (Session Key):</label>
              <input
                type="text"
                value={customSessionKey}
                onChange={(e) => setCustomSessionKey(e.target.value)}
                id="input-session-key"
                className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-slate-200 font-mono text-xs focus:outline-none focus:border-cyan-500"
              />
            </div>

            <div>
              <label className="block text-slate-400 font-mono mb-1">變更金額 / 交易額度 (USDT):</label>
              <input
                type="number"
                value={customAmount}
                onChange={(e) => setCustomAmount(Number(e.target.value))}
                id="input-amount"
                className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-slate-200 font-mono text-xs focus:outline-none focus:border-cyan-500"
              />
            </div>

            <div>
              <label className="block text-slate-400 font-mono mb-1">目標元宇宙資產標的 (Asset ID):</label>
              <select
                value={targetAsset}
                onChange={(e) => setTargetAsset(e.target.value)}
                id="select-target-asset"
                className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-slate-200 font-mono text-xs focus:outline-none focus:border-cyan-500"
              >
                <option value="METAVERSE_GENESIS_DISTRICT_7">元宇宙第七特區土地權證 (Parcel #4081)</option>
                <option value="HFT_ARBITRAGE_PAIR_USDC_ETH">全球極速套利訂單簿 (OrderPair #882)</option>
                <option value="AVATAR_NEURAL_SYNAPSE_STATE">全息虛擬化身即時神經突觸權限</option>
                <option value="CROSS_SHARD_LIQUIDITY_POOL">跨分片流動性資金池 (Pool 0x7a)</option>
              </select>
            </div>

            <div className="pt-2">
              <button
                onClick={handleRunInstantRenew}
                id="btn-run-instant-renew"
                className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-blue-600 via-cyan-600 to-teal-500 hover:from-blue-500 hover:to-cyan-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-cyan-950 cursor-pointer transition-all"
              >
                <Zap className="w-4 h-4 text-amber-300" />
                <span>執行 instant_renew_session 瞬時交叉匹配</span>
              </button>
            </div>
          </div>

          {/* DSL Preview */}
          <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 font-mono text-[11px] text-slate-400 space-y-1">
            <div className="text-cyan-400 font-bold">// 實時執行的 DSL 語句：</div>
            <div className="text-slate-300">
              mongodb_memory.established_crossover_matched({'{'}
            </div>
            <div className="pl-3 text-cyan-300">
              session: "{customSessionKey}",
            </div>
            <div className="pl-3 text-amber-300">
              delta: +{customAmount},
            </div>
            <div className="pl-3 text-emerald-300">
              action: instant_renew_session()
            </div>
            <div className="text-slate-300">{'}'});</div>
          </div>
        </div>

        {/* Center & Right Column: Interactive State Machine & Visual Matching Ring */}
        <div className="lg:col-span-2 bg-slate-900/80 rounded-2xl border border-slate-800 p-5 shadow-lg space-y-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <GitMerge className="w-5 h-5 text-cyan-400" />
              <h3 className="font-bold text-white text-base">
                記憶體交叉匹配環 (In-Memory Crossover Consensus Ring)
              </h3>
            </div>
            <span className="text-xs font-mono text-emerald-400 flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>零鎖定衝突判定中</span>
            </span>
          </div>

          {/* Crossover Ring Diagram */}
          <div className="p-5 rounded-xl bg-slate-950 border border-slate-800 relative overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center relative z-10">
              {/* Node 1 */}
              <div className="p-4 rounded-xl bg-slate-900/90 border border-cyan-800/60 shadow-md">
                <div className="text-xs font-mono text-cyan-400 font-bold mb-1">節點 A: Whale-Alpha</div>
                <div className="text-[11px] text-slate-400 font-mono">會話狀態暫存鎖</div>
                <div className="mt-2 py-1 px-2 rounded bg-cyan-950 text-cyan-300 font-mono text-xs border border-cyan-700/50 flex items-center justify-center gap-1">
                  <Lock className="w-3 h-3 text-cyan-400" />
                  <span>CAS Atomic: 0x9A</span>
                </div>
              </div>

              {/* In-Memory Crossover Core */}
              <div className="p-4 rounded-xl bg-gradient-to-b from-cyan-950/60 to-blue-950/80 border border-cyan-500 shadow-[0_0_20px_rgba(6,182,212,0.2)] flex flex-col items-center justify-center">
                <div className="w-9 h-9 rounded-full bg-cyan-500/20 border border-cyan-400 flex items-center justify-center text-cyan-300 mb-1 animate-pulse">
                  <GitMerge className="w-5 h-5" />
                </div>
                <div className="text-xs font-bold text-white font-mono">CROSSOVER MATCH</div>
                <div className="text-[10px] text-emerald-400 font-mono mt-1">
                  無鎖雙向判定 (26.4 µs)
                </div>
              </div>

              {/* Node 2 */}
              <div className="p-4 rounded-xl bg-slate-900/90 border border-blue-800/60 shadow-md">
                <div className="text-xs font-mono text-blue-400 font-bold mb-1">節點 B: Whale-Beta</div>
                <div className="text-[11px] text-slate-400 font-mono">元宇宙資產分片鎖</div>
                <div className="mt-2 py-1 px-2 rounded bg-blue-950 text-blue-300 font-mono text-xs border border-blue-700/50 flex items-center justify-center gap-1">
                  <Unlock className="w-3 h-3 text-emerald-400" />
                  <span>Verified Consistent</span>
                </div>
              </div>
            </div>

            {/* 4-Step Process Timeline */}
            <div className="mt-6 pt-4 border-t border-slate-800/80">
              <div className="text-xs font-bold text-slate-300 font-mono mb-3">
                瞬時交叉匹配執行階段 (Execution Pipeline Stages):
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-2 text-xs font-mono">
                <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300">
                  <div className="text-cyan-400 font-bold text-[11px] mb-0.5">1. 6G 直送記憶體</div>
                  <p className="text-[10px] text-slate-400">DMA 寫入共享 Ring Buffer，繞過 Linux 內核</p>
                </div>

                <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300">
                  <div className="text-blue-400 font-bold text-[11px] mb-0.5">2. 交叉狀態匹配</div>
                  <p className="text-[10px] text-slate-400">mongodb_memory 執行無鎖原子比對</p>
                </div>

                <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300">
                  <div className="text-emerald-400 font-bold text-[11px] mb-0.5">3. 瞬時會話確認</div>
                  <p className="text-[10px] text-slate-400">即刻向客戶端反饋 Ack，保證強一致性</p>
                </div>

                <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300">
                  <div className="text-amber-400 font-bold text-[11px] mb-0.5">4. 殘留熱度分流</div>
                  <p className="text-[10px] text-slate-400">依據存取熱度異步排隊流向持久化層</p>
                </div>
              </div>
            </div>
          </div>

          {/* Latency Comparison Table */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
            <div className="p-3 rounded-xl bg-slate-950 border border-red-900/40">
              <div className="text-red-400 font-bold flex items-center justify-between mb-1">
                <span>傳統磁碟先行架構 (Disk WAL)</span>
                <span className="text-red-400">15,200 µs (15.2 ms)</span>
              </div>
              <ul className="text-[11px] text-slate-400 space-y-1 list-disc list-inside">
                <li>等待磁碟 fsync() 寫入日誌</li>
                <li>分散式 2PC 兩階段網路鎖定</li>
                <li>CPU 內核多次 Context Switch</li>
              </ul>
            </div>

            <div className="p-3 rounded-xl bg-cyan-950/40 border border-cyan-600/50">
              <div className="text-cyan-300 font-bold flex items-center justify-between mb-1">
                <span>6G 鯨級記憶體持久化 (Whale Crossover)</span>
                <span className="text-emerald-400">26.4 µs (提升 575x)</span>
              </div>
              <ul className="text-[11px] text-slate-300 space-y-1 list-disc list-inside">
                <li>記憶體環無鎖交叉匹配即刻確認</li>
                <li>零拷貝 DMA 直達用戶空間</li>
                <li>殘留排序非阻塞異步落盤</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Transaction History & Crossover Match Log Table */}
      <div className="bg-slate-900/80 rounded-2xl border border-slate-800 p-5 shadow-lg">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-cyan-400" />
            <h3 className="font-bold text-white text-base">
              即時交叉匹配交易日誌 (Live Crossover Transaction Stream)
            </h3>
          </div>
          <span className="text-xs font-mono text-slate-400">共記錄 {transactions.length} 筆微秒級交易</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left font-mono text-xs">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 text-[11px]">
                <th className="py-2.5 px-3">交易 ID</th>
                <th className="py-2.5 px-3">會話識別碼 (Session)</th>
                <th className="py-2.5 px-3">協同節點 (Nodes)</th>
                <th className="py-2.5 px-3">交易負載 (Payload)</th>
                <th className="py-2.5 px-3">DSL 觸發源</th>
                <th className="py-2.5 px-3">匹配延遲</th>
                <th className="py-2.5 px-3">狀態</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-850">
              {transactions.map((tx) => (
                <tr 
                  key={tx.id} 
                  id={`row-tx-${tx.id}`}
                  className="hover:bg-slate-800/50 transition-colors"
                >
                  <td className="py-3 px-3 text-cyan-300 font-bold">{tx.id}</td>
                  <td className="py-3 px-3 text-slate-300 truncate max-w-[150px]">{tx.sessionId}</td>
                  <td className="py-3 px-3 text-slate-400">
                    <span className="text-blue-300">{tx.nodeA}</span> &harr; <span className="text-teal-300">{tx.nodeB}</span>
                  </td>
                  <td className="py-3 px-3 text-slate-200 max-w-[240px] truncate">{tx.payload}</td>
                  <td className="py-3 px-3 text-slate-400 text-[10px]">
                    <code className="px-1.5 py-0.5 rounded bg-slate-950 border border-slate-800 text-cyan-400">
                      {tx.dslSource}
                    </code>
                  </td>
                  <td className="py-3 px-3 text-emerald-400 font-semibold">{tx.latencyMicros} µs</td>
                  <td className="py-3 px-3">
                    <span className="px-2 py-0.5 rounded-full text-[10px] bg-emerald-950/80 text-emerald-300 border border-emerald-700/60">
                      {tx.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
