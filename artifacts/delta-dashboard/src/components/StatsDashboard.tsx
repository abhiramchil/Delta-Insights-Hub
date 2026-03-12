import React, { useMemo } from 'react';
import { useTheme } from '@/context/ThemeContext';
import { TEAMS } from '@/lib/data';
import { Activity, Server, ShieldCheck, Zap } from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell,
  PieChart, Pie
} from 'recharts';

export function StatsDashboard() {
  const { theme } = useTheme();

  const stats = useMemo(() => {
    let totalApis = 0;
    let totalRequests = 0;
    let active = 0;
    let beta = 0;
    let maintenance = 0;
    let uptimeSum = 0;

    const teamData = TEAMS.map(team => {
      let teamReqs = 0;
      team.apis.forEach(api => {
        totalApis++;
        totalRequests += api.requestsPerDay;
        teamReqs += api.requestsPerDay;
        uptimeSum += api.uptime;
        
        if (api.status === 'Active') active++;
        else if (api.status === 'Beta') beta++;
        else if (api.status === 'Maintenance') maintenance++;
      });

      return {
        name: team.name,
        requests: teamReqs,
        color: team.hex,
        short: team.id.charAt(0).toUpperCase() + team.id.slice(1)
      };
    });

    const statusData = [
      { name: 'Active', value: active, color: '#10b981' },
      { name: 'Beta', value: beta, color: '#f59e0b' },
      { name: 'Maint.', value: maintenance, color: '#f43f5e' }
    ];

    return {
      totalApis,
      totalRequests,
      avgUptime: (uptimeSum / totalApis).toFixed(2),
      teamData,
      statusData
    };
  }, []);

  const isDark = theme === 'dark';
  const axisColor = isDark ? '#64748b' : '#94a3b8';
  const tooltipBg = isDark ? '#111827' : '#ffffff';
  const tooltipBorder = isDark ? '#1f2937' : '#e2e8f0';
  const tooltipText = isDark ? '#f1f5f9' : '#1e293b';
  const cursorFill = isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.04)';

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-card border border-border p-3 rounded-lg shadow-xl">
          <p className="text-sm font-semibold text-foreground mb-1">{label}</p>
          <p className="text-xs text-muted-foreground">
            Requests: <span className="font-mono text-primary font-bold">{payload[0].value.toLocaleString()}</span>/day
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 w-full">
      {/* Left Column: KPI Metrics */}
      <div className="lg:col-span-4 grid grid-cols-2 gap-4">
        <div className="bg-card border border-border rounded-2xl p-5 hover:bg-muted/30 transition-colors">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 rounded-lg bg-primary/10 text-primary">
              <Server className="w-5 h-5" />
            </div>
            <h4 className="text-sm font-medium text-muted-foreground">Total APIs</h4>
          </div>
          <p className="text-3xl font-display font-bold text-foreground mt-4">{stats.totalApis}</p>
          <p className="text-xs text-muted-foreground mt-2 font-medium">Across {TEAMS.length} divisions</p>
        </div>

        <div className="bg-card border border-border rounded-2xl p-5 hover:bg-muted/30 transition-colors">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
              <Activity className="w-5 h-5" />
            </div>
            <h4 className="text-sm font-medium text-muted-foreground">Daily Traffic</h4>
          </div>
          <p className="text-3xl font-display font-bold text-foreground mt-4">{(stats.totalRequests / 1000).toFixed(1)}k</p>
          <p className="text-xs text-emerald-600 dark:text-emerald-400 mt-2 font-medium flex items-center gap-1">
            <Zap className="w-3 h-3" /> +12% vs last week
          </p>
        </div>

        <div className="bg-card border border-border rounded-2xl p-5 hover:bg-muted/30 transition-colors col-span-2">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 rounded-lg bg-blue-500/10 text-blue-700 dark:text-blue-400">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h4 className="text-sm font-medium text-muted-foreground">System Health</h4>
          </div>
          <div className="flex items-end justify-between mt-4">
            <div>
              <p className="text-3xl font-display font-bold text-foreground">{stats.avgUptime}%</p>
              <p className="text-xs text-muted-foreground mt-1">Average Uptime</p>
            </div>
            <div className="flex flex-col gap-1.5 items-end">
              {stats.statusData.map(s => (
                <div key={s.name} className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span>{s.name}: {s.value}</span>
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: s.color }} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Middle Column: Traffic Bar Chart */}
      <div className="lg:col-span-5 bg-card border border-border rounded-2xl p-5 flex flex-col">
        <h4 className="text-sm font-semibold text-foreground mb-6 uppercase tracking-wider">Traffic by Division</h4>
        <div className="flex-1 min-h-[200px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={stats.teamData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <XAxis dataKey="short" stroke={axisColor} fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke={axisColor} fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `${val/1000}k`} />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: cursorFill }} />
              <Bar dataKey="requests" radius={[4, 4, 0, 0]}>
                {stats.teamData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Right Column: Status Distribution */}
      <div className="lg:col-span-3 bg-card border border-border rounded-2xl p-5 flex flex-col">
        <h4 className="text-sm font-semibold text-foreground mb-2 uppercase tracking-wider text-center">API Status</h4>
        <div className="flex-1 min-h-[200px] w-full relative">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={stats.statusData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
                stroke="none"
              >
                {stats.statusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ backgroundColor: tooltipBg, borderColor: tooltipBorder, borderRadius: '8px' }}
                itemStyle={{ color: tooltipText }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none flex-col">
            <span className="text-2xl font-bold text-foreground">{stats.totalApis}</span>
            <span className="text-[10px] text-muted-foreground uppercase tracking-widest">Total</span>
          </div>
        </div>
      </div>
    </div>
  );
}
