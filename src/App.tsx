/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  SystemTab, 
  MemoryChunk, 
  CrossoverTransaction, 
  NodeMetrics 
} from './types';
import { 
  INITIAL_NODES, 
  INITIAL_CHUNKS, 
  INITIAL_TRANSACTIONS 
} from './data/mockData';
import { Navbar } from './components/Navbar';
import { ArchitectureCanvas } from './components/ArchitectureCanvas';
import { CrossoverMatchingView } from './components/CrossoverMatchingView';
import { RemanenceOrderedView } from './components/RemanenceOrderedView';
import { DslConsoleView } from './components/DslConsoleView';
import { BenchmarkLabView } from './components/BenchmarkLabView';
import { ScenarioSimulatorView } from './components/ScenarioSimulatorView';
import { ChunkDetailModal } from './components/ChunkDetailModal';
import { Sparkles, CheckCircle2, Zap } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<SystemTab>('overview');
  const [nodes, setNodes] = useState<NodeMetrics[]>(INITIAL_NODES);
  const [chunks, setChunks] = useState<MemoryChunk[]>(INITIAL_CHUNKS);
  const [transactions, setTransactions] = useState<CrossoverTransaction[]>(INITIAL_TRANSACTIONS);
  const [selectedChunk, setSelectedChunk] = useState<MemoryChunk | null>(null);

  // Live telemetry indicators
  const [liveThroughputTbps, setLiveThroughputTbps] = useState<number>(18.37);
  const [liveIopsMops, setLiveIopsMops] = useState<number>(24.8);
  const [carrierGhz, setCarrierGhz] = useState<number>(142.5);
  const [isSimulating, setIsSimulating] = useState<boolean>(true);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  // Background real-time simulation tick
  useEffect(() => {
    if (!isSimulating) return;

    const interval = setInterval(() => {
      // Fluctuate throughput & IOPS slightly
      setLiveThroughputTbps(prev => Math.max(16.5, Math.min(26.2, prev + (Math.random() - 0.48) * 0.4)));
      setLiveIopsMops(prev => Math.max(22.0, Math.min(28.5, prev + (Math.random() - 0.48) * 0.3)));

      // Gently decay heat across all chunks
      setChunks(prevChunks => 
        prevChunks.map(chunk => {
          const decayedHeat = Math.max(2, chunk.remanenceHeat - 0.4);
          let newTier = chunk.tier;
          if (decayedHeat >= 70) {
            newTier = 'HOT_L1_MEMORY';
          } else if (decayedHeat >= 30) {
            newTier = 'WARM_OPTANE_NVRAM';
          } else {
            newTier = 'COLD_DISAGGREGATED_DISK';
          }
          return {
            ...chunk,
            remanenceHeat: decayedHeat,
            tier: newTier
          };
        })
      );
    }, 2000);

    return () => clearInterval(interval);
  }, [isSimulating]);

  // Inject Burst Handler
  const handleInjectBurst = () => {
    setLiveThroughputTbps(28.94);
    setLiveIopsMops(31.2);
    
    // Add new burst transaction
    const newTx: CrossoverTransaction = {
      id: `tx-burst-${Math.floor(Math.random() * 90000 + 10000)}`,
      sessionId: `sess-burst-0x${Math.floor(Math.random() * 65535).toString(16)}`,
      nodeA: 'Whale-Alpha',
      nodeB: 'Whale-Beta',
      timestamp: Date.now(),
      payload: 'Burst 6G Sensing Doppler Vector Sync (100 Gbps stream)',
      status: 'CROSSOVER_MATCHED',
      latencyMicros: Number((Math.random() * 6 + 21).toFixed(1)),
      dslSource: '6G-whale_system.sensing_powered_data'
    };

    setTransactions(prev => [newTx, ...prev.slice(0, 19)]);
    showToast('⚡ 6G 鯨級突發流注入成功！完成 24.2 µs 記憶體交叉匹配');
  };

  // Trigger Crossover / Instant Renew
  const handleTriggerInstantRenew = (customPayload?: string) => {
    const newTx: CrossoverTransaction = {
      id: `tx-renew-${Math.floor(Math.random() * 90000 + 10000)}`,
      sessionId: `sess-renew-${Math.floor(Math.random() * 90000 + 10000)}`,
      nodeA: 'Whale-Alpha',
      nodeB: 'Whale-Delta',
      timestamp: Date.now(),
      payload: customPayload || 'instant_renew_session -> Cross-shard Ledger Atomicity Lock',
      status: 'CROSSOVER_MATCHED',
      latencyMicros: Number((Math.random() * 5 + 23).toFixed(1)),
      dslSource: 'mongodb_memory.established_crossover_matched'
    };

    setTransactions(prev => [newTx, ...prev.slice(0, 19)]);
    showToast('✨ 瞬時會話同步 (instant_renew_session) 交叉匹配完成！耗時 25.8 µs');
  };

  // Reheat / Touch Chunk
  const handleAccessChunk = (chunkId: string) => {
    setChunks(prevChunks =>
      prevChunks.map(chunk => {
        if (chunk.id === chunkId) {
          const newHeat = Math.min(100, chunk.remanenceHeat + 25);
          let newTier = chunk.tier;
          if (newHeat >= 70) newTier = 'HOT_L1_MEMORY';
          else if (newHeat >= 30) newTier = 'WARM_OPTANE_NVRAM';
          else newTier = 'COLD_DISAGGREGATED_DISK';

          return {
            ...chunk,
            remanenceHeat: newHeat,
            tier: newTier,
            accessCount: chunk.accessCount + 1,
            lastAccessTime: Date.now()
          };
        }
        return chunk;
      })
    );

    if (selectedChunk && selectedChunk.id === chunkId) {
      setSelectedChunk(prev => prev ? { ...prev, remanenceHeat: Math.min(100, prev.remanenceHeat + 25) } : null);
    }
    showToast('🔥 分塊存取熱度提升 +25°！觸發零拷貝 L1 記憶體晉升');
  };

  // Add Custom Chunk
  const handleAddCustomChunk = (key: string, sizeKb: number, initialHeat: number) => {
    let tier: any = 'HOT_L1_MEMORY';
    if (initialHeat < 30) tier = 'COLD_DISAGGREGATED_DISK';
    else if (initialHeat < 70) tier = 'WARM_OPTANE_NVRAM';

    const newChunk: MemoryChunk = {
      id: `chk-custom-${Date.now().toString().slice(-4)}`,
      key,
      sizeKb,
      remanenceHeat: initialHeat,
      tier,
      accessCount: 1,
      lastAccessTime: Date.now(),
      zeroCopyAddress: `0x7FFF_${Math.floor(Math.random() * 9000 + 1000)}_0000`,
      crossoverState: 'MATCHED',
      nodeOrigin: 'Whale-Alpha',
      payloadType: 'SESSION_STATE'
    };

    setChunks(prev => [newChunk, ...prev]);
    showToast(`✅ 新增記憶體分塊 [${key}]，自動分層至 ${tier}`);
  };

  // Decay all chunks manually
  const handleDecayAllChunks = () => {
    setChunks(prevChunks =>
      prevChunks.map(chunk => {
        const decayedHeat = Math.max(1, chunk.remanenceHeat - 15);
        let newTier = chunk.tier;
        if (decayedHeat >= 70) newTier = 'HOT_L1_MEMORY';
        else if (decayedHeat >= 30) newTier = 'WARM_OPTANE_NVRAM';
        else newTier = 'COLD_DISAGGREGATED_DISK';
        return {
          ...chunk,
          remanenceHeat: decayedHeat,
          tier: newTier
        };
      })
    );
    showToast('❄️ 觸發殘留熱度指數衰減 (-15°)！');
  };

  // Run DSL Demo trigger
  const handleRunDslDemo = (mode: string) => {
    if (mode === 'instant_renew') {
      setActiveTab('crossover_matching');
      handleTriggerInstantRenew();
    } else if (mode === 'remanence_decay') {
      setActiveTab('remanence_storage');
      handleDecayAllChunks();
    } else {
      setActiveTab('benchmark_lab');
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-cyan-900 selection:text-white flex flex-col justify-between">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 px-4 py-3 rounded-xl bg-slate-900/95 border border-cyan-500/80 text-cyan-300 font-mono text-xs shadow-2xl flex items-center gap-2.5 animate-bounce">
          <Sparkles className="w-4 h-4 text-cyan-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      <div>
        {/* Navigation Bar */}
        <Navbar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          liveThroughputTbps={liveThroughputTbps}
          liveIopsMops={liveIopsMops}
          carrierGhz={carrierGhz}
          onInjectBurst={handleInjectBurst}
          onStimulateDecay={handleDecayAllChunks}
          isSimulating={isSimulating}
          setIsSimulating={setIsSimulating}
        />

        {/* Main Content Body */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
          {activeTab === 'overview' && (
            <ArchitectureCanvas
              nodes={nodes}
              chunks={chunks}
              onSelectChunk={(c) => setSelectedChunk(c)}
              onRunDslDemo={handleRunDslDemo}
            />
          )}

          {activeTab === 'crossover_matching' && (
            <CrossoverMatchingView
              transactions={transactions}
              nodes={nodes}
              onTriggerInstantRenew={handleTriggerInstantRenew}
            />
          )}

          {activeTab === 'remanence_storage' && (
            <RemanenceOrderedView
              chunks={chunks}
              onAccessChunk={handleAccessChunk}
              onAddCustomChunk={handleAddCustomChunk}
              onDecayAllChunks={handleDecayAllChunks}
            />
          )}

          {activeTab === 'dsl_console' && (
            <DslConsoleView
              onExecuteScript={(code) => {
                showToast('🚀 DSL 腳本執行完畢，記憶體狀態已更新！');
              }}
            />
          )}

          {activeTab === 'benchmark_lab' && (
            <BenchmarkLabView />
          )}

          {activeTab === 'scenarios' && (
            <ScenarioSimulatorView />
          )}
        </main>
      </div>

      {/* Chunk Detail Modal */}
      {selectedChunk && (
        <ChunkDetailModal
          chunk={selectedChunk}
          onClose={() => setSelectedChunk(null)}
          onReheat={handleAccessChunk}
        />
      )}

      {/* Footer */}
      <footer className="mt-12 py-6 border-t border-slate-900 bg-slate-950 text-slate-500 text-xs font-mono text-center">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            6G 鯨級 (Whale-Scale) 流式記憶體持久化架構實驗室 &bull; DSL: mongodb_memory.established_crossover_matched, 6G-whale_system.sensing_powered_data
          </div>
          <div className="flex items-center gap-3">
            <span className="text-emerald-400">Zero-Copy DMA Ready</span>
            <span>&bull;</span>
            <span className="text-cyan-400">Sub-THz 140GHz+</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
