import React from 'react';
import { 
  X, 
  Flame, 
  Zap, 
  HardDrive, 
  GitMerge, 
  Layers, 
  Clock, 
  Server, 
  ShieldCheck 
} from 'lucide-react';
import { MemoryChunk } from '../types';

interface ChunkDetailModalProps {
  chunk: MemoryChunk | null;
  onClose: () => void;
  onReheat: (chunkId: string) => void;
}

export const ChunkDetailModal: React.FC<ChunkDetailModalProps> = ({
  chunk,
  onClose,
  onReheat
}) => {
  if (!chunk) return null;

  const isHot = chunk.tier === 'HOT_L1_MEMORY';
  const isWarm = chunk.tier === 'WARM_OPTANE_NVRAM';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
      <div className="bg-slate-900 border border-cyan-800/80 rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-4 relative text-slate-200 font-sans">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-white rounded-lg bg-slate-950 border border-slate-800 cursor-pointer transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3">
          <div className={`p-2.5 rounded-xl border ${
            isHot ? 'bg-red-950/60 border-red-700 text-red-400' :
            isWarm ? 'bg-amber-950/60 border-amber-700 text-amber-400' :
            'bg-blue-950/60 border-blue-700 text-blue-400'
          }`}>
            <Flame className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${
                isHot ? 'bg-red-950 text-red-300 border-red-700/60' :
                isWarm ? 'bg-amber-950 text-amber-300 border-amber-700/60' :
                'bg-blue-950 text-blue-300 border-blue-700/60'
              }`}>
                {chunk.tier.replace(/_/g, ' ')}
              </span>
              <span className="text-xs font-mono text-cyan-400 font-bold">{chunk.sizeKb} KB</span>
            </div>
            <h3 className="font-bold text-white text-base mt-1 font-mono truncate max-w-[340px]">
              {chunk.key}
            </h3>
          </div>
        </div>

        {/* Technical Attributes Grid */}
        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs space-y-2.5">
          <div className="flex justify-between border-b border-slate-900 pb-1.5">
            <span className="text-slate-400">分塊識別碼 (Chunk ID):</span>
            <span className="text-cyan-300 font-bold">{chunk.id}</span>
          </div>

          <div className="flex justify-between border-b border-slate-900 pb-1.5">
            <span className="text-slate-400">殘留熱度分 (Remanence Heat):</span>
            <span className="text-amber-400 font-bold">{chunk.remanenceHeat.toFixed(1)}° / 100°</span>
          </div>

          <div className="flex justify-between border-b border-slate-900 pb-1.5">
            <span className="text-slate-400">零拷貝 DMA 實體位址:</span>
            <span className="text-emerald-400">{chunk.zeroCopyAddress}</span>
          </div>

          <div className="flex justify-between border-b border-slate-900 pb-1.5">
            <span className="text-slate-400">交叉匹配狀態:</span>
            <span className="text-blue-300">{chunk.crossoverState}</span>
          </div>

          <div className="flex justify-between border-b border-slate-900 pb-1.5">
            <span className="text-slate-400">累積訪問次數:</span>
            <span className="text-white">{chunk.accessCount.toLocaleString()} 次</span>
          </div>

          <div className="flex justify-between">
            <span className="text-slate-400">來源 Whale 節點:</span>
            <span className="text-cyan-300">{chunk.nodeOrigin}</span>
          </div>
        </div>

        {/* Heat Meter */}
        <div>
          <div className="flex justify-between text-xs font-mono mb-1">
            <span className="text-slate-400">熱度衰減條 (Heat Meter):</span>
            <span className="text-amber-400 font-bold">{chunk.remanenceHeat.toFixed(1)}%</span>
          </div>
          <div className="w-full h-2.5 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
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

        {/* Action Buttons */}
        <div className="flex gap-2 pt-2">
          <button
            onClick={() => onReheat(chunk.id)}
            className="flex-1 py-2.5 px-4 rounded-xl bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 text-white font-bold font-mono text-xs flex items-center justify-center gap-1.5 cursor-pointer shadow-lg shadow-amber-950 transition-all"
          >
            <Flame className="w-4 h-4 text-amber-200" />
            <span>立即訪問升溫 (Touch & Reheat +25°)</span>
          </button>

          <button
            onClick={onClose}
            className="py-2.5 px-4 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 text-slate-300 font-mono text-xs cursor-pointer transition-colors"
          >
            關閉
          </button>
        </div>
      </div>
    </div>
  );
};
