'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ModuleFactory } from '@/modules';
import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { AIInsightCard } from '@/components/dashboard/AIInsightCard';
import { RealTimeMetrics } from '@/components/dashboard/RealTimeMetrics';
import { WorldStateViewer } from '@/components/dashboard/WorldStateViewer';
import { ModuleGrid } from '@/components/dashboard/ModuleGrid';
import { DecisionCenter } from '@/components/dashboard/DecisionCenter';

export default function Dashboard() {
  const [modules, setModules] = useState<any[]>([]);
  const [activeModule, setActiveModule] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [metrics, setMetrics] = useState({
    stadiums: 98,
    spectators: 2450000,
    personnel: 45000,
    vehicles: 12000,
    decisions: 450,
    uptime: 99.97,
  });

  useEffect(() => {
    // Load modules
    const allModules = ModuleFactory.getAllModules();
    setModules(allModules.slice(0, 12)); // Show first 12 on dashboard
    setIsLoading(false);
  }, []);

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <DashboardLayout>
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="space-y-8"
      >
        {/* Header Section */}
        <motion.div variants={item} className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600">
                TournamentOS
              </h1>
              <p className="text-slate-400 mt-2">Autonomous Tournament Intelligence & Operations</p>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold text-green-400">{metrics.uptime}%</div>
              <p className="text-slate-400 text-sm">System Uptime</p>
            </div>
          </div>
        </motion.div>

        {/* Real-time Metrics */}
        <motion.div variants={item}>
          <RealTimeMetrics metrics={metrics} />
        </motion.div>

        {/* World State Viewer */}
        <motion.div variants={item}>
          <WorldStateViewer />
        </motion.div>

        {/* AI Insights */}
        <motion.div variants={item}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <AIInsightCard
              title="Disaster Prevention"
              insight="Detected potential crowd surge in Stadium A at 14:30 UTC. Autonomous intervention deployed."
              severity="high"
              confidence={0.94}
            />
            <AIInsightCard
              title="Resource Optimization"
              insight="Reallocating 12 security personnel to North Gate. Predicted congestion reduced by 40%."
              severity="medium"
              confidence={0.87}
            />
            <AIInsightCard
              title="Performance Analysis"
              insight="Athlete biometrics optimal. Injury risk in next 48h: 2.3%. Recovery protocols activated."
              severity="low"
              confidence={0.91}
            />
          </div>
        </motion.div>

        {/* Active Modules */}
        <motion.div variants={item}>
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-white">Active Modules (50 Total)</h2>
            <ModuleGrid modules={modules} onModuleClick={setActiveModule} />
          </div>
        </motion.div>

        {/* Decision Center */}
        <motion.div variants={item}>
          <DecisionCenter />
        </motion.div>

        {/* Statistics Section */}
        <motion.div variants={item}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: 'Stadiums', value: metrics.stadiums, unit: 'active' },
              { label: 'Spectators', value: (metrics.spectators / 1000000).toFixed(1), unit: 'M' },
              { label: 'Personnel', value: (metrics.personnel / 1000).toFixed(1), unit: 'K' },
              { label: 'Vehicles', value: metrics.vehicles, unit: 'tracked' },
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                variants={item}
                className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg border border-slate-700/50 p-6 hover:border-cyan-500/50 transition-colors"
              >
                <p className="text-slate-400 text-sm">{stat.label}</p>
                <p className="text-3xl font-bold text-white mt-2">
                  {stat.value}
                  <span className="text-cyan-400 text-lg ml-2">{stat.unit}</span>
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </DashboardLayout>
  );
}
