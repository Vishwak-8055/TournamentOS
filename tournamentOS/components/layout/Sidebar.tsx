'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';

interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void;
}

export function Sidebar({ isOpen, onToggle }: SidebarProps) {
  const pathname = usePathname();

  const menuItems = [
    { href: '/dashboard', label: 'Dashboard', icon: '📊' },
    { href: '/world-state', label: 'World State', icon: '🌍' },
    { href: '/modules', label: 'Modules', icon: '⚙️' },
    { href: '/decisions', label: 'Decisions', icon: '🧠' },
    { href: '/stadiums', label: 'Stadiums', icon: '🏟️' },
    { href: '/security', label: 'Security', icon: '🔒' },
    { href: '/analytics', label: 'Analytics', icon: '📈' },
    { href: '/predictions', label: 'Predictions', icon: '🔮' },
    { href: '/broadcast', label: 'Broadcast', icon: '📡' },
    { href: '/settings', label: 'Settings', icon: '⚡' },
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onToggle}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm lg:hidden z-40"
        />
      )}

      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{ x: isOpen ? 0 : '-100%' }}
        className="fixed lg:relative lg:translate-x-0 w-64 h-screen bg-gradient-to-b from-slate-950 to-slate-900 border-r border-slate-700/50 overflow-y-auto z-50 lg:z-auto"
      >
        <div className="p-6">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 mb-8">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg blur opacity-75"></div>
              <div className="relative w-8 h-8 bg-slate-900 rounded-lg flex items-center justify-center">
                <span className="text-cyan-400 font-bold text-lg">⚡</span>
              </div>
            </div>
            <div>
              <p className="font-bold text-white">TournamentOS</p>
              <p className="text-xs text-cyan-400">v1.0.0</p>
            </div>
          </Link>

          {/* Navigation Menu */}
          <nav className="space-y-2">
            {menuItems.map((item, idx) => {
              const isActive = pathname === item.href;
              return (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                >
                  <Link
                    href={item.href}
                    className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all ${
                      isActive
                        ? 'bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-500/50 text-cyan-400'
                        : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                    }`}
                  >
                    <span className="text-xl">{item.icon}</span>
                    <span className="font-medium">{item.label}</span>
                    {isActive && (
                      <motion.div
                        layoutId="sidebar-indicator"
                        className="ml-auto w-2 h-2 rounded-full bg-cyan-400"
                      />
                    )}
                  </Link>
                </motion.div>
              );
            })}
          </nav>

          {/* Footer Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-8 pt-8 border-t border-slate-700/50 space-y-4"
          >
            <div className="text-xs text-slate-500">SYSTEM STATUS</div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-400">Uptime</span>
                <span className="text-green-400 font-semibold">99.97%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Latency</span>
                <span className="text-cyan-400 font-semibold">12ms</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Active Modules</span>
                <span className="text-purple-400 font-semibold">50/50</span>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.aside>
    </>
  );
}
