export type SystemTab = 
  | 'overview'
  | 'crossover_matching'
  | 'remanence_storage'
  | 'dsl_console'
  | 'benchmark_lab'
  | 'scenarios';

export type StorageTier = 'HOT_L1_MEMORY' | 'WARM_OPTANE_NVRAM' | 'COLD_DISAGGREGATED_DISK';

export interface MemoryChunk {
  id: string;
  key: string;
  sizeKb: number;
  remanenceHeat: number; // 0 to 100
  tier: StorageTier;
  accessCount: number;
  lastAccessTime: number;
  zeroCopyAddress: string;
  crossoverState: 'MATCHED' | 'MATCHING' | 'PENDING' | 'COMMITTED';
  nodeOrigin: string;
  payloadType: 'SESSION_STATE' | 'LEDGER_TX' | 'SENSING_VECTOR' | 'METAVERSE_AVATAR';
}

export interface CrossoverTransaction {
  id: string;
  sessionId: string;
  nodeA: string;
  nodeB: string;
  timestamp: number;
  payload: string;
  status: 'CROSSOVER_MATCHED' | 'IN_MEMORY_LOCKED' | 'PERSISTED_ASYNC' | 'CONFLICT_RESOLVED';
  latencyMicros: number; // e.g. 28 microseconds
  dslSource: string;
}

export interface DslScriptPreset {
  id: string;
  name: string;
  description: string;
  category: 'instant_renew_session' | 'remanence_ordered' | 'reminance_ordered' | 'sensing_powered_data' | 'zero_copy_io';
  code: string;
}

export interface NodeMetrics {
  nodeId: string;
  name: string;
  status: 'ONLINE' | 'CROSSOVER_SYNC' | 'DRAINING';
  carrierFreqGhz: number; // 6G sub-THz e.g. 140GHz - 220GHz
  memoryThroughputTbps: number;
  zeroCopyCpuReductionPct: number;
  activeSessions: number;
  crossoverMatchedRate: number;
  remanenceHotRatio: number;
}

export interface BenchmarkMetrics {
  timestamp: string;
  whaleThroughputMops: number; // Million ops/sec
  legacyThroughputMops: number;
  whaleLatencyUs: number; // Microseconds
  legacyLatencyUs: number;
  whaleCpuPct: number; // Low with Zero-copy
  legacyCpuPct: number;
  zeroCopyTransferGbps: number;
}

export interface ScenarioEvent {
  id: string;
  timestamp: string;
  source: string;
  type: string;
  details: string;
  latency: string;
  consistency: string;
}
