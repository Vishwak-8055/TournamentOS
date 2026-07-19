'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

interface ModuleGridProps {
  modules: any[];
  onModuleClick: (id: string) => void;
}

export function ModuleGrid({ modules, onModuleClick }: ModuleGridProps) {
  const categoryColors: Record<string, string> = {
    'Core Intelligence': 'from-cyan-500/20 border-cyan-500/50',
    'Prediction & Forecasting': 'from-blue-500/20 border-blue-500/50',
    'Security & Safety': 'from-red-500/20 border-red-500/50',
    'Operational Excellence': 'from-green-500/20 border-green-500/50',
    'Spectator & Experience': 'from-purple-500/20 border-purple-500/50',
    'Athlete & Performance': 'from-orange-500/20 border-orange-500/50',
    'Broadcast & Media': 'from-pink-500/20 border-pink-500/50',
    'Governance & Compliance': 'from-indigo-500/20 border-indigo-500/50',
    'Innovation & Learning': 'from-violet-500/20 border-violet-500/50',
    'Integration & Extensibility': 'from-teal-500/20 border-teal-500/50',
  };

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
    >
      {modules.map((module, idx) => (
        <motion.div
          key={module.id}
          variants={item}
          onClick={() => onModuleClick(module.id)}
          className="cursor-pointer group"
        >
          <div className={`bg-gradient-to-br ${categoryColors[module.category] || 'from-slate-600/20 border-slate-500/50'} to-slate-900 rounded-lg border p-4 hover:border-opacity-100 transition-all h-full backdrop-blur-xl`}>
            {/* Status Indicator */}
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-white text-sm line-clamp-2">{module.name}</h3>
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse flex-shrink-0 ml-2"></div>
            </div>

            {/* Description */}
            <p className="text-xs text-slate-400 line-clamp-2 mb-4">{module.description}</p>

            {/* AI Capability Tag */}
            <div className="flex flex-wrap gap-1 mb-4">
              <span className="text-xs bg-slate-700/50 text-slate-300 px-2 py-1 rounded">
                {module.aiCapability?.split(',')[0] || 'AI'}
              </span>
            </div>

            {/* Features Preview */}
            <div className="text-xs text-slate-500 space-y-1">
              <p>Features: {module.keyFeatures?.slice(0, 2).join(', ') || 'Advanced'}</p>
            </div>

            {/* Hover Action */}
            <div className="mt-4 pt-4 border-t border-slate-700/30 opacity-0 group-hover:opacity-100 transition-opacity">
              <p className="text-xs text-cyan-400 font-semibold">View Details →</p>
            </div>
          </div>
        </motion.div>
      ))}

      {/* View All Modules Card */}
      <motion.div variants={item}>
        <Link href="/modules" className="group">
          <div className="bg-gradient-to-br from-slate-700/20 to-slate-900 rounded-lg border border-slate-600/50 p-4 hover:border-cyan-500/50 transition-all h-full flex items-center justify-center backdrop-blur-xl">
            <div className="text-center">
              <div className="text-3xl mb-2">⚙️</div>
              <p className="font-semibold text-white text-sm">View All</p>
              <p className="text-xs text-slate-400 mt-1">50 Modules</p>
            </div>
          </div>
        </Link>
      </motion.div>
    </motion.div>
  );
}
