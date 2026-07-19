'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface RealTimeMetricsProps {
  metrics: {
    stadiums: number;
    spectators: number;
    personnel: number;
    vehicles: number;
    decisions: number;
    uptime: number;
  };
}

export function RealTimeMetrics({ metrics }: RealTimeMetricsProps) {
  const [animatedMetrics, setAnimatedMetrics] = useState(metrics);

  useEffect(() => {
    // Simulate real-time updates
    const interval = setInterval(() => {
      setAnimatedMetrics(prev => ({
        ...prev,
        spectators: prev.spectators + Math.floor(Math.random() * 100 - 50),
        decisions: prev.decisions + Math.floor(Math.random() * 5),
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const metricItems = [
    { label: 'Active Stadiums', value: animatedMetrics.stadiums, icon: '🏟️' },
    { label: 'Spectators Present', value: animatedMetrics.spectators, icon: '👥' },
    { label: 'Personnel On Duty', value: animatedMetrics.personnel, icon: '👨‍💼' },
    { label: 'Vehicles Tracked', value: animatedMetrics.vehicles, icon: '🚗' },
    { label: 'AI Decisions Made', value: animatedMetrics.decisions, icon: '⚡' },
    { label: 'System Uptime', value: animatedMetrics.uptime, icon: '✓' },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {metricItems.map((item, idx) => (
        <motion.div
          key={idx}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: idx * 0.05 }}
          className="relative group"
        >
          {/* Glow effect */}
          <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-lg blur opacity-0 group-hover:opacity-20 transition duration-500 pointer-events-none"></div>

          <div className="relative bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-lg p-6 hover:border-cyan-500/50 transition-all">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-slate-400">{item.label}</h3>
              <span className="text-2xl">{item.icon}</span>
            </div>

            <motion.div
              key={`${item.label}-${item.value}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-3xl font-bold text-white"
            >
              {item.label === 'System Uptime' ? `${item.value}%` : item.value.toLocaleString()}
            </motion.div>

            {/* Live indicator */}
            <div className="mt-4 flex items-center space-x-2">
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-2 h-2 rounded-full bg-green-500"
              />
              <span className="text-xs text-green-400 font-medium">Live Update</span>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
