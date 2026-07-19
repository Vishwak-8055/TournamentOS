'use client';

import { motion } from 'framer-motion';

export function DecisionCenter() {
  const decisions = [
    {
      id: 1,
      type: 'Resource Allocation',
      status: 'executed',
      action: 'Deployed 15 security personnel to North Entrance',
      confidence: 0.94,
      impact: 'Reduced crowd density by 35%',
    },
    {
      id: 2,
      type: 'Disaster Prevention',
      status: 'proposed',
      action: 'Evacuate Section D - Predicted crowd surge in 3 minutes',
      confidence: 0.89,
      impact: 'Prevent potential incident',
    },
    {
      id: 3,
      type: 'Performance Optimization',
      status: 'executed',
      action: 'Adjusted HVAC settings for optimal comfort',
      confidence: 0.91,
      impact: 'Improved satisfaction by 12%',
    },
    {
      id: 4,
      type: 'Revenue Optimization',
      status: 'pending',
      action: 'Adjust dynamic ticket pricing for remaining inventory',
      confidence: 0.87,
      impact: 'Projected $2.3M additional revenue',
    },
  ];

  const statusColors = {
    proposed: { bg: 'bg-blue-500/20', border: 'border-blue-500/50', text: 'text-blue-400' },
    pending: { bg: 'bg-yellow-500/20', border: 'border-yellow-500/50', text: 'text-yellow-400' },
    executed: { bg: 'bg-green-500/20', border: 'border-green-500/50', text: 'text-green-400' },
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative group"
    >
      {/* Glow effect */}
      <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 to-cyan-600 rounded-lg blur opacity-0 group-hover:opacity-20 transition duration-500 pointer-events-none"></div>

      <div className="relative bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-xl border border-slate-700/50 rounded-lg p-8 hover:border-purple-500/50 transition-all">
        <h2 className="text-xl font-bold text-white mb-6 flex items-center space-x-2">
          <span>🧠</span>
          <span>AI Decision Center</span>
        </h2>

        <div className="space-y-4">
          {decisions.map((decision, idx) => {
            const status = decision.status as keyof typeof statusColors;
            const colors = statusColors[status] || statusColors.proposed;

            return (
              <motion.div
                key={decision.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                className={`${colors.bg} ${colors.border} border rounded-lg p-4 backdrop-blur-lg`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="font-semibold text-white text-sm">{decision.type}</p>
                    <p className="text-xs text-slate-400 mt-1">{decision.action}</p>
                  </div>
                  <span className={`text-xs font-bold px-2 py-1 rounded uppercase ${colors.text}`}>
                    {status}
                  </span>
                </div>

                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center space-x-4">
                    <div>
                      <span className="text-slate-400">Confidence: </span>
                      <span className="text-cyan-400 font-semibold">{(decision.confidence * 100).toFixed(0)}%</span>
                    </div>
                    <div>
                      <span className="text-slate-400">Impact: </span>
                      <span className="text-purple-400 font-semibold">{decision.impact}</span>
                    </div>
                  </div>

                  {status === 'proposed' && (
                    <div className="flex space-x-2">
                      <button className="px-3 py-1 bg-green-500/20 text-green-400 rounded text-xs font-semibold hover:bg-green-500/30 transition">
                        Approve
                      </button>
                      <button className="px-3 py-1 bg-red-500/20 text-red-400 rounded text-xs font-semibold hover:bg-red-500/30 transition">
                        Reject
                      </button>
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-6 pt-6 border-t border-slate-700/50 flex items-center justify-between text-sm"
        >
          <span className="text-slate-400">Total Decisions Today: <span className="text-purple-400 font-semibold">450</span></span>
          <button className="text-cyan-400 hover:text-cyan-300 transition font-semibold">View History →</button>
        </motion.div>
      </div>
    </motion.div>
  );
}
