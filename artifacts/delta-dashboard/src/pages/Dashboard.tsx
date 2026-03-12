import React from 'react';
import { TEAMS } from '@/lib/data';
import { TeamCard } from '@/components/TeamCard';
import { StatsDashboard } from '@/components/StatsDashboard';
import { AIAssistant } from '@/components/AIAssistant';
import { Bell, Search, Settings } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Dashboard() {
  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">
      {/* Dynamic Background Glow */}
      <img 
        src={`${import.meta.env.BASE_URL}images/bg-glow.png`} 
        alt="" 
        className="fixed inset-0 w-full h-full object-cover opacity-30 pointer-events-none mix-blend-screen"
      />

      {/* Navbar */}
      <nav className="sticky top-0 z-40 bg-background/80 backdrop-blur-xl border-b border-border">
        <div className="max-w-[1600px] mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img 
              src={`${import.meta.env.BASE_URL}images/delta-logo.png`} 
              alt="Delta Logo" 
              className="w-8 h-8 object-contain"
            />
            <span className="font-display font-bold text-xl tracking-tight text-white flex items-center gap-1">
              DELTA <span className="text-muted-foreground font-medium">Dashboard</span>
            </span>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center relative">
              <Search className="w-4 h-4 absolute left-3 text-muted-foreground" />
              <input 
                type="text" 
                placeholder="Search APIs, Teams..." 
                className="bg-black/20 border border-white/10 rounded-full pl-9 pr-4 py-1.5 text-sm text-white placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 focus:bg-black/40 transition-all w-64"
              />
            </div>
            <button className="p-2 rounded-full hover:bg-white/5 text-muted-foreground hover:text-white transition-colors relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-background" />
            </button>
            <button className="p-2 rounded-full hover:bg-white/5 text-muted-foreground hover:text-white transition-colors">
              <Settings className="w-5 h-5" />
            </button>
            <div className="w-px h-6 bg-border mx-1 hidden sm:block" />
            <div className="hidden sm:flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-slate-600 to-slate-800 border border-white/10 flex items-center justify-center text-xs font-bold text-white shadow-inner">
                JD
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 max-w-[1600px] mx-auto w-full px-4 sm:px-6 py-8 relative z-10 pb-24">
        
        {/* Page Header */}
        <div className="mb-10">
          <motion.h1 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-4xl font-display font-bold text-white mb-2"
          >
            Mission Control
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground text-lg"
          >
            Overview of internal divisions, managed APIs, and system health.
          </motion.p>
        </div>

        {/* Teams Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mb-12">
          {TEAMS.map((team, idx) => (
            <div key={team.id} style={{ animationDelay: `${idx * 0.15}s` }} className="animate-in fade-in slide-in-from-bottom-8 duration-700 fill-mode-both">
              <TeamCard team={team} />
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-8"
        >
          <div className="flex items-center gap-2 mb-6">
            <h2 className="text-xl font-display font-bold text-white">Global Metrics</h2>
            <div className="h-px flex-1 bg-gradient-to-r from-border to-transparent ml-4" />
          </div>
          <StatsDashboard />
        </motion.div>

      </main>

      {/* Persistent AI Chat */}
      <AIAssistant />
    </div>
  );
}
