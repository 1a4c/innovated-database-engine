import { MemoryChunk, CrossoverTransaction, DslScriptPreset, NodeMetrics } from '../types';

export const INITIAL_NODES: NodeMetrics[] = [
  {
    nodeId: 'node-whale-alpha-01',
    name: 'Whale-Alpha (Tokyo Sub-THz Edge)',
    status: 'ONLINE',
    carrierFreqGhz: 142.5,
    memoryThroughputTbps: 4.82,
    zeroCopyCpuReductionPct: 84.6,
    activeSessions: 142850,
    crossoverMatchedRate: 99.998,
    remanenceHotRatio: 78.4,
  },
  {
    nodeId: 'node-whale-beta-02',
    name: 'Whale-Beta (Osaka CXL Cluster)',
    status: 'ONLINE',
    carrierFreqGhz: 156.2,
    memoryThroughputTbps: 5.14,
    zeroCopyCpuReductionPct: 86.2,
    activeSessions: 189200,
    crossoverMatchedRate: 99.999,
    remanenceHotRatio: 82.1,
  },
  {
    nodeId: 'node-whale-gamma-03',
    name: 'Whale-Gamma (Singapore ISAC Hub)',
    status: 'ONLINE',
    carrierFreqGhz: 148.8,
    memoryThroughputTbps: 3.96,
    zeroCopyCpuReductionPct: 83.1,
    activeSessions: 112400,
    crossoverMatchedRate: 99.994,
    remanenceHotRatio: 74.9,
  },
  {
    nodeId: 'node-whale-delta-04',
    name: 'Whale-Delta (Seoul Terahertz Core)',
    status: 'CROSSOVER_SYNC',
    carrierFreqGhz: 162.0,
    memoryThroughputTbps: 4.45,
    zeroCopyCpuReductionPct: 85.0,
    activeSessions: 165300,
    crossoverMatchedRate: 99.997,
    remanenceHotRatio: 79.5,
  }
];

export const INITIAL_CHUNKS: MemoryChunk[] = [
  {
    id: 'chk-001',
    key: 'metaverse.user_session.0x8f2a.avatar_pos',
    sizeKb: 64,
    remanenceHeat: 98,
    tier: 'HOT_L1_MEMORY',
    accessCount: 4230,
    lastAccessTime: Date.now() - 200,
    zeroCopyAddress: '0x7FFF_9A10_0000',
    crossoverState: 'MATCHED',
    nodeOrigin: 'Whale-Alpha',
    payloadType: 'METAVERSE_AVATAR'
  },
  {
    id: 'chk-002',
    key: 'instant_renew_session.tx.cross_shard.998124',
    sizeKb: 128,
    remanenceHeat: 94,
    tier: 'HOT_L1_MEMORY',
    accessCount: 3120,
    lastAccessTime: Date.now() - 1200,
    zeroCopyAddress: '0x7FFF_9A10_0080',
    crossoverState: 'MATCHED',
    nodeOrigin: 'Whale-Beta',
    payloadType: 'LEDGER_TX'
  },
  {
    id: 'chk-003',
    key: '6G-whale_system.sensing_powered_data.isac_tensor_v4',
    sizeKb: 512,
    remanenceHeat: 88,
    tier: 'HOT_L1_MEMORY',
    accessCount: 1840,
    lastAccessTime: Date.now() - 4000,
    zeroCopyAddress: '0x7FFF_9A10_0200',
    crossoverState: 'MATCHED',
    nodeOrigin: 'Whale-Alpha',
    payloadType: 'SENSING_VECTOR'
  },
  {
    id: 'chk-004',
    key: 'mongodb_memory.established_crossover_matched.auth_token_8871',
    sizeKb: 32,
    remanenceHeat: 76,
    tier: 'HOT_L1_MEMORY',
    accessCount: 940,
    lastAccessTime: Date.now() - 8500,
    zeroCopyAddress: '0x7FFF_9A10_0400',
    crossoverState: 'MATCHED',
    nodeOrigin: 'Whale-Gamma',
    payloadType: 'SESSION_STATE'
  },
  {
    id: 'chk-005',
    key: 'orderbook.hft_settlement.pair_usdc_sol_4482',
    sizeKb: 256,
    remanenceHeat: 58,
    tier: 'WARM_OPTANE_NVRAM',
    accessCount: 420,
    lastAccessTime: Date.now() - 32000,
    zeroCopyAddress: '0x6FFF_2000_1000',
    crossoverState: 'COMMITTED',
    nodeOrigin: 'Whale-Beta',
    payloadType: 'LEDGER_TX'
  },
  {
    id: 'chk-006',
    key: 'metaverse.land_nft.parcel_grid_4081_textures',
    sizeKb: 1024,
    remanenceHeat: 45,
    tier: 'WARM_OPTANE_NVRAM',
    accessCount: 190,
    lastAccessTime: Date.now() - 78000,
    zeroCopyAddress: '0x6FFF_2000_1400',
    crossoverState: 'COMMITTED',
    nodeOrigin: 'Whale-Delta',
    payloadType: 'METAVERSE_AVATAR'
  },
  {
    id: 'chk-007',
    key: 'history_archive.reminance_decay.batch_20260815_09',
    sizeKb: 4096,
    remanenceHeat: 12,
    tier: 'COLD_DISAGGREGATED_DISK',
    accessCount: 12,
    lastAccessTime: Date.now() - 450000,
    zeroCopyAddress: '0x5FFF_0000_0000',
    crossoverState: 'COMMITTED',
    nodeOrigin: 'Whale-Gamma',
    payloadType: 'SESSION_STATE'
  },
  {
    id: 'chk-008',
    key: 'disaggregated_backup.cold_wal.snapshot_seg_9921',
    sizeKb: 8192,
    remanenceHeat: 4,
    tier: 'COLD_DISAGGREGATED_DISK',
    accessCount: 2,
    lastAccessTime: Date.now() - 1200000,
    zeroCopyAddress: '0x5FFF_0000_2000',
    crossoverState: 'COMMITTED',
    nodeOrigin: 'Whale-Alpha',
    payloadType: 'LEDGER_TX'
  }
];

export const INITIAL_TRANSACTIONS: CrossoverTransaction[] = [
  {
    id: 'tx-wh-88190',
    sessionId: 'sess-usr-90821-tokyo',
    nodeA: 'Whale-Alpha',
    nodeB: 'Whale-Beta',
    timestamp: Date.now() - 300,
    payload: 'Instant 100k USDT Transfer -> Metaverse Asset Registry (0x4a9b)',
    status: 'CROSSOVER_MATCHED',
    latencyMicros: 26.4,
    dslSource: 'mongodb_memory.established_crossover_matched'
  },
  {
    id: 'tx-wh-88191',
    sessionId: 'sess-usr-44102-osaka',
    nodeA: 'Whale-Beta',
    nodeB: 'Whale-Gamma',
    timestamp: Date.now() - 800,
    payload: '6G Sensing Doppler Vector Sync -> Autonomous Car Stream (LIDAR)',
    status: 'CROSSOVER_MATCHED',
    latencyMicros: 31.8,
    dslSource: '6G-whale_system.sensing_powered_data'
  },
  {
    id: 'tx-wh-88192',
    sessionId: 'sess-usr-77309-seoul',
    nodeA: 'Whale-Delta',
    nodeB: 'Whale-Alpha',
    timestamp: Date.now() - 1400,
    payload: 'instant_renew_session -> Multi-Node Atomic Lock Token #771',
    status: 'CROSSOVER_MATCHED',
    latencyMicros: 22.1,
    dslSource: 'instant_renew_session'
  },
  {
    id: 'tx-wh-88193',
    sessionId: 'sess-usr-11093-singapore',
    nodeA: 'Whale-Gamma',
    nodeB: 'Whale-Delta',
    timestamp: Date.now() - 2100,
    payload: 'reminance_ordered -> Decay Trigger Tier Migration (Hot -> Warm)',
    status: 'PERSISTED_ASYNC',
    latencyMicros: 39.5,
    dslSource: 'reminance_ordered'
  }
];

export const DSL_PRESETS: DslScriptPreset[] = [
  {
    id: 'preset-instant-renew',
    name: '1. 瞬時會話同步 (Instant Renew Session)',
    description: '在記憶體中進行跨節點交叉匹配 (Crossover Matched)，無須等待磁碟 I/O，保證元宇宙金融分散式一致性。',
    category: 'instant_renew_session',
    code: `// --- DSL Execution: Instant Session Crossover Matching ---
USE_ARCHITECTURE("6G-Whale-Scale-Streaming-v2026");

mongodb_memory.established_crossover_matched({
  target_session: "sess_metaverse_fin_0x9a8f",
  nodes: ["Whale-Alpha", "Whale-Beta", "Whale-Gamma"],
  crossover_policy: {
    matching_strategy: "ZERO_STALL_IN_MEMORY_CROSSOVER",
    lock_free_ring_buffer: true,
    max_crossover_timeout_us: 50,
    enforce_distributed_consensus: "STRICT_SERIALIZABILITY"
  },
  action: instant_renew_session({
    balance_delta: +250000.00,
    asset_id: "NFT_METAVERSE_DISTRICT_4",
    sync_to_disk_policy: "ASYNC_REM_ORDERED_STREAMING"
  })
});

EMIT_TELEMETRY("crossover_match_status");`
  },
  {
    id: 'preset-reminance-ordered',
    name: '2. 殘留排序存儲 (Remanence-Ordered Storage)',
    description: '依據殘留熱度自動分層儲存 (Hot/Warm/Cold)，並啟動零拷貝 (Zero-copy DMA) 避免 CPU 開銷。',
    category: 'reminance_ordered',
    code: `// --- DSL Execution: Remanence-Ordered Tiering & Zero-Copy ---
6G-whale_system.sensing_powered_data.configure_io_layer({
  protocol_integration: "DIRECT_6G_MAC_PHY_TO_MEMORY",
  zero_copy: {
    enabled: true,
    kernel_bypass_engine: "eBPF_XDP_DIRECT_DMA",
    buffer_ring_pages: 65536,
    cpu_offload_ratio: 0.85
  },
  storage_tiering: reminance_ordered({
    decay_lambda: 0.045, // Exponential heat decay factor
    hot_tier_memory: "L1_HBM3e_RDMA",
    warm_tier_memory: "CXL_OPTANE_PERSISTENT_RAM",
    cold_tier_storage: "DISAGGREGATED_NVME_OVER_FABRIC",
    hot_threshold_score: 70.0,
    warm_threshold_score: 30.0
  })
});

EXECUTE_PIPELINE("STREAMING_PERSISTENCE_SWEEP");`
  },
  {
    id: 'preset-sensing-data',
    name: '3. 6G 感知賦能數據 (Sensing-Powered Data Stream)',
    description: '將 6G ISAC (通感一體化) 高頻寬無線電數據直接寫入資料庫 I/O 記憶體管道。',
    category: 'sensing_powered_data',
    code: `// --- DSL Execution: 6G Sensing-Powered High-Throughput Stream ---
6G-whale_system.sensing_powered_data.stream_ingress({
  carrier_frequency: "142.5_GHZ_SUB_TERAHERTZ",
  bandwidth_channel: "100_GBPS_PER_BEAM",
  isac_radar_points: 1200000,
  memory_pipeline: {
    direct_dma_ingress: true,
    crossover_match_with: ["autonomous_fleet_shard_01", "fleet_shard_02"],
    remanence_decay_priority: "ULTRA_HIGH_SENSING"
  }
});`
  },
  {
    id: 'preset-zero-copy',
    name: '4. 零拷貝 I/O 驗證 (Zero-Copy DMA Benchmark)',
    description: '比較傳統內核拷貝 (Kernel copy) 與鯨級零拷貝在 10M IOPS 負載下的 CPU 耗損。',
    category: 'zero_copy_io',
    code: `// --- DSL Execution: Zero-Copy Kernel Bypass Evaluation ---
EVALUATE_PERFORMANCE({
  pipeline_mode: "ZERO_COPY_USERSPACE_DIRECT_IO",
  simulated_workload: "METAVERSE_10M_IOPS_BURST",
  trace_parameters: [
    "CPU_SYS_CALL_INTERRUPTS",
    "DMA_RING_LATENCY_NANOSECONDS",
    "MEMORY_BANDWIDTH_UTILIZATION",
    "CROSSOVER_COLLISION_RATE"
  ]
});`
  }
];
