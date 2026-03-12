import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ExternalLink, Activity, Clock, Shield, Database, LayoutTemplate } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { Team, APIStatus } from '@/lib/data';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const getStatusColor = (status: APIStatus) => {
  switch (status) {
    case 'Active': return 'text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border-emerald-500/20';
    case 'Beta': return 'text-amber-600 dark:text-amber-400 bg-amber-500/10 border-amber-500/20';
    case 'Maintenance': return 'text-rose-600 dark:text-rose-400 bg-rose-500/10 border-rose-500/20';
    default: return 'text-slate-500 bg-slate-500/10 border-slate-500/20';
  }
};

const getTypeIcon = (type: string) => {
  switch (type.toLowerCase()) {
    case 'rest': return <LayoutTemplate className="w-3.5 h-3.5" />;
    case 'graphql': return <Database className="w-3.5 h-3.5" />;
    case 'grpc': return <Activity className="w-3.5 h-3.5" />;
    default: return <Database className="w-3.5 h-3.5" />;
  }
};

const getTeamColorClass = (color: string) => {
  switch (color) {
    case 'alpha': return 'from-red-500/15 to-transparent border-red-500/25';
    case 'bravo': return 'from-blue-500/15 to-transparent border-blue-500/25';
    case 'delta': return 'from-purple-500/15 to-transparent border-purple-500/25';
    default: return 'from-slate-500/15 to-transparent border-slate-500/25';
  }
};

const getTeamGlowClass = (color: string) => {
  switch (color) {
    case 'alpha': return 'group-hover:shadow-[0_0_30px_-5px_rgba(204,0,0,0.2)]';
    case 'bravo': return 'group-hover:shadow-[0_0_30px_-5px_rgba(0,61,165,0.2)]';
    case 'delta': return 'group-hover:shadow-[0_0_30px_-5px_rgba(91,45,142,0.2)]';
    default: return '';
  }
};

const getTeamTextClass = (color: string) => {
  switch (color) {
    case 'alpha': return 'text-red-600 dark:text-red-400';
    case 'bravo': return 'text-blue-700 dark:text-blue-400';
    case 'delta': return 'text-purple-700 dark:text-purple-400';
    default: return 'text-foreground';
  }
};

interface TeamCardProps {
  team: Team;
}

export function TeamCard({ team }: TeamCardProps) {
  const [expandedApi, setExpandedApi] = useState<string | null>(null);

  const toggleApi = (id: string) => {
    setExpandedApi(expandedApi === id ? null : id);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-2xl bg-card border transition-all duration-500",
        getTeamColorClass(team.color),
        getTeamGlowClass(team.color)
      )}
    >
      {/* Top Gradient Mesh */}
      <div className={cn(
        "absolute top-0 left-0 right-0 h-32 bg-gradient-to-b opacity-30 dark:opacity-40 mix-blend-multiply dark:mix-blend-overlay pointer-events-none transition-opacity duration-500 group-hover:opacity-60 dark:group-hover:opacity-80",
        team.color === 'alpha' ? 'from-red-400 dark:from-red-600' : team.color === 'bravo' ? 'from-blue-400 dark:from-blue-600' : 'from-purple-400 dark:from-purple-600'
      )} />

      <div className="relative z-10 p-6 flex flex-col h-full">
        {/* Header */}
        <div className="flex justify-between items-start mb-4">
          <div>
            <h2 className="text-2xl font-display font-bold text-foreground tracking-wide">
              {team.name}
            </h2>
            <p className="text-sm text-muted-foreground mt-1.5 font-sans">
              {team.description}
            </p>
          </div>
          <div className={cn("p-2 rounded-lg bg-muted border border-border", getTeamTextClass(team.color))}>
            <Activity className="w-5 h-5" />
          </div>
        </div>

        {/* Subteams */}
        <div className="mb-6">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">Subteams</h3>
          <div className="flex flex-wrap gap-2">
            {team.subteams.map(subteam => (
              <a
                key={subteam.name}
                href={subteam.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium glass-pill text-foreground hover:text-primary transition-all group/link"
              >
                {subteam.name}
                <ExternalLink className="w-3 h-3 opacity-50 group-hover/link:opacity-100 transition-opacity" />
              </a>
            ))}
          </div>
        </div>

        <div className="h-px w-full bg-border/50 mb-6" />

        {/* APIs */}
        <div className="flex-1">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3 flex items-center gap-2">
            Managed APIs
            <span className="bg-muted border border-border px-1.5 py-0.5 rounded text-[10px] text-muted-foreground">{team.apis.length}</span>
          </h3>
          
          <div className="space-y-2.5">
            {team.apis.map(api => {
              const isExpanded = expandedApi === api.id;
              
              return (
                <div 
                  key={api.id}
                  className={cn(
                    "rounded-xl border transition-all duration-300 overflow-hidden",
                    isExpanded 
                      ? "bg-muted/60 border-border" 
                      : "bg-muted/30 border-border hover:border-border hover:bg-muted/50"
                  )}
                >
                  <button
                    onClick={() => toggleApi(api.id)}
                    className="w-full flex items-center justify-between p-3.5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
                  >
                    <div className="flex items-center gap-3">
                      <div className={cn("p-1.5 rounded-md border", getStatusColor(api.status))}>
                        {getTypeIcon(api.type)}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-sm text-foreground">{api.name}</span>
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-muted border border-border text-muted-foreground font-mono">{api.version}</span>
                        </div>
                        <div className="text-xs text-muted-foreground mt-0.5 font-mono">
                          {api.endpoint}
                        </div>
                      </div>
                    </div>
                    <ChevronDown className={cn("w-4 h-4 text-muted-foreground transition-transform duration-300", isExpanded && "rotate-180")} />
                  </button>

                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                      >
                        <div className="px-3.5 pb-3.5 pt-1">
                          <div className="grid grid-cols-2 gap-2 p-3 rounded-lg bg-muted border border-border">
                            <div className="space-y-1">
                              <span className="text-[10px] uppercase tracking-wider text-muted-foreground flex items-center gap-1">
                                <Activity className="w-3 h-3" /> Volume
                              </span>
                              <p className="text-sm font-semibold text-foreground">
                                {api.requestsPerDay.toLocaleString()}<span className="text-xs text-muted-foreground font-normal">/day</span>
                              </p>
                            </div>
                            <div className="space-y-1">
                              <span className="text-[10px] uppercase tracking-wider text-muted-foreground flex items-center gap-1">
                                <Clock className="w-3 h-3" /> Uptime
                              </span>
                              <p className="text-sm font-semibold text-foreground">
                                {api.uptime}%
                              </p>
                            </div>
                            <div className="space-y-1 mt-2">
                              <span className="text-[10px] uppercase tracking-wider text-muted-foreground flex items-center gap-1">
                                <Shield className="w-3 h-3" /> Auth
                              </span>
                              <p className="text-xs font-medium text-foreground bg-muted border border-border px-2 py-0.5 rounded inline-block">
                                {api.authType}
                              </p>
                            </div>
                            <div className="space-y-1 mt-2">
                              <span className="text-[10px] uppercase tracking-wider text-muted-foreground">
                                Status
                              </span>
                              <p className={cn("text-xs font-medium inline-block", getStatusColor(api.status).split(' ')[0])}>
                                • {api.status}
                              </p>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
