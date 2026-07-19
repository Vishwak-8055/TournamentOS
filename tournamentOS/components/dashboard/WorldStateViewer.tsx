'use client';

import { motion } from 'framer-motion';

export function WorldStateViewer() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative group"
    >
      {/* Glow effect */}
      <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg blur opacity-0 group-hover:opacity-20 transition duration-500 pointer-events-none"></div>

      <div className="relative bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-xl border border-slate-700/50 rounded-lg p-8 hover:border-purple-500/50 transition-all">
        <h2 className="text-xl font-bold text-white mb-6">World State Model</h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Events Processed', value: '2.4M', status: 'active' },
            { label: 'Active Entities', value: '847K', status: 'active' },
            { label: 'Relationships', value: '12.3M', status: 'active' },
            { label: 'State Updates/sec', value: '450K', status: 'active' },
            { label: 'Prediction Accuracy', value: '94.2%', status: 'optimal' },
            { label: 'Response Latency', value: '12ms', status: 'optimal' },
            { label: 'Memory Usage', value: '78%', status: 'healthy' },
            { label: 'Consensus', value: '99.7%', status: 'optimal' },
          ].map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.05 }}
              className="bg-slate-900/50 rounded-lg p-4 border border-slate-700/30"
            >
              <p className="text-xs text-slate-400 mb-2">{stat.label}</p>
              <p className="text-lg font-bold text-white">{stat.value}</p>
              <div className="mt-2 flex items-center space-x-1">
                <div className={`w-2 h-2 rounded-full ${stat.status === 'active' ? 'bg-blue-400 animate-pulse' : 'bg-green-400'}`}></div>
                <span className="text-xs text-slate-500 capitalize">{stat.status}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* State Sync Info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-8 pt-8 border-t border-slate-700/50"
        >
          <p className="text-sm text-slate-400 mb-4">DISTRIBUTED STATE CONSENSUS</p>
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-400">Nodes in Consensus</span>
              <span className="text-green-400 font-semibold">47/50</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-400">Causal Consistency</span>
              <span className="text-cyan-400 font-semibold">100%</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-400">Last Sync</span>
              <span className="text-purple-400 font-semibold">12ms ago</span>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
