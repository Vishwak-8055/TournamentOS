'use client';

import { motion } from 'framer-motion';

interface AIInsightCardProps {
  title: string;
  insight: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  confidence: number;
}

export function AIInsightCard({
  title,
  insight,
  severity,
  confidence,
}: AIInsightCardProps) {
  const severityColors = {
    low: 'from-green-500/20 border-green-500/50',
    medium: 'from-yellow-500/20 border-yellow-500/50',
    high: 'from-orange-500/20 border-orange-500/50',
    critical: 'from-red-500/20 border-red-500/50',
  };

  const severityBadgeColors = {
    low: 'bg-green-500/20 text-green-400 border-green-500/50',
    medium: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/50',
    high: 'bg-orange-500/20 text-orange-400 border-orange-500/50',
    critical: 'bg-red-500/20 text-red-400 border-red-500/50',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`bg-gradient-to-br ${severityColors[severity]} to-slate-900 rounded-lg border p-6 backdrop-blur-xl hover:border-opacity-100 transition-all`}
    >
      <div className="flex items-start justify-between mb-4">
        <h3 className="font-semibold text-white">{title}</h3>
        <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${severityBadgeColors[severity]}`}>
          {severity.toUpperCase()}
        </span>
      </div>

      <p className="text-sm text-slate-300 mb-4 leading-relaxed">{insight}</p>

      <div className="flex items-center justify-between">
        <span className="text-xs text-slate-400">AI Confidence</span>
        <div className="flex items-center space-x-2">
          <div className="w-24 h-1.5 bg-slate-700 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${confidence * 100}%` }}
              transition={{ duration: 1 }}
              className="h-full bg-gradient-to-r from-cyan-400 to-blue-500"
            />
          </div>
          <span className="text-xs font-semibold text-cyan-400">{(confidence * 100).toFixed(0)}%</span>
        </div>
      </div>
    </motion.div>
  );
}
