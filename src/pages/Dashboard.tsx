import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { 
  Shield, Activity, AlertTriangle, Users, Globe, 
  Search, Bell, Settings, LayoutDashboard, 
  Target, Zap, Lock, Terminal, Filter,
  ChevronDown, MoreVertical, ExternalLink,
  Radar, Fingerprint, Database, Cpu, ArrowUpRight, ArrowDownRight,
  ShieldAlert, ShieldCheck, ShieldX, Info, RotateCcw,
  ChevronRight, MoreHorizontal, Download, Share2, X
} from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer, BarChart, Bar,
  PieChart, Pie, Cell, LineChart, Line
} from 'recharts';
import { cn } from '@/src/lib/utils';
import Sidebar from '../components/Sidebar';
import { useAppContext } from '../contexts/AppContext';

const chartData = [
  { name: '00:00', threats: 12, blocks: 450 },
  { name: '04:00', threats: 18, blocks: 520 },
  { name: '08:00', threats: 45, blocks: 890 },
  { name: '12:00', threats: 32, blocks: 760 },
  { name: '16:00', threats: 65, blocks: 1200 },
  { name: '20:00', threats: 28, blocks: 680 },
  { name: '23:59', threats: 15, blocks: 490 },
];

const severityData = [
  { name: 'Critical', value: 12, color: '#e11d48' },
  { name: 'High', value: 25, color: '#f97316' },
  { name: 'Medium', value: 45, color: '#eab308' },
  { name: 'Low', value: 120, color: '#22c55e' },
];

const attackVectorData = [
  { name: 'Phishing', value: 450 },
  { name: 'Brute Force', value: 320 },
  { name: 'Exploit', value: 280 },
  { name: 'Malware', value: 610 },
  { name: 'Insider', value: 120 },
];

export default function Dashboard() {
  const { incidents, endpoints } = useAppContext();
  const [selectedStat, setSelectedStat] = React.useState<string | null>(null);
  const [isAuditing, setIsAuditing] = React.useState(false);
  const [showPostureDetail, setShowPostureDetail] = React.useState(false);
  const [postureScore, setPostureScore] = React.useState(84);

  const runAudit = () => {
    setIsAuditing(true);
    // Simulate audit process
    setTimeout(() => {
      setIsAuditing(false);
      setPostureScore(prev => Math.min(prev + Math.floor(Math.random() * 5), 100));
    }, 3000);
  };

  const criticalIncidents = incidents.filter(i => i.severity === 'Critical' && i.status !== 'Resolved');
  const onlineEndpoints = endpoints.filter(e => e.status === 'Online');

  return (
    <div className="flex h-screen bg-background overflow-hidden font-sans">
      <Sidebar />

      {/* Main Content */}
      <main className="flex-grow flex flex-col overflow-hidden relative">
        {/* Header */}
        <header className="h-20 border-b border-white/5 flex items-center justify-between px-8 bg-black/20 shrink-0">
          <div className="flex items-center gap-4 flex-grow max-w-xl">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
              <input 
                type="text" 
                placeholder="Search endpoints, hashes, or incidents..." 
                className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-primary transition-colors"
              />
            </div>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-green-500/10 border border-green-500/20">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-[10px] font-black text-green-500 uppercase tracking-widest">System Optimal</span>
            </div>
            
            <button className="relative p-2 text-muted hover:text-white transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary rounded-full border-2 border-background" />
            </button>
            
            <div className="flex items-center gap-3 pl-6 border-l border-white/5">
              <div className="text-right">
                <div className="text-sm font-black uppercase tracking-tight">Hari Prasetyo</div>
                <div className="text-[10px] text-muted uppercase tracking-widest font-bold">Senior Analyst</div>
              </div>
              <div className="w-10 h-10 rounded-2xl bg-primary/20 border border-primary/40 flex items-center justify-center font-black text-primary shadow-lg shadow-primary/10">
                HP
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard View */}
        <div className="flex-grow overflow-y-auto p-8 space-y-8 custom-scrollbar">
          {/* Top Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { id: 'incidents', label: 'Active Incidents', value: incidents.filter(i => i.status !== 'Resolved').length, change: '+12%', icon: AlertTriangle, color: 'text-danger' },
              { id: 'endpoints', label: 'Endpoints Online', value: onlineEndpoints.length, change: '+2.4%', icon: Activity, color: 'text-green-500' },
              { id: 'threats', label: 'Threats Blocked', value: '14.2k', change: '+18%', icon: Shield, color: 'text-accent' },
              { id: 'data', label: 'Data Ingested', value: '1.4 PB', change: '-2%', icon: Database, color: 'text-blue-500' },
            ].map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                onClick={() => setSelectedStat(stat.id)}
                className={cn(
                  "p-6 rounded-3xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-all cursor-pointer group relative overflow-hidden",
                  selectedStat === stat.id && "border-primary/50 bg-primary/5 ring-1 ring-primary/20"
                )}
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full -mr-12 -mt-12 blur-2xl group-hover:bg-primary/10 transition-colors" />
                <div className="flex justify-between items-start mb-4 relative z-10">
                  <div className={cn("p-3 rounded-2xl bg-white/5", stat.color)}>
                    <stat.icon className="w-6 h-6" />
                  </div>
                  <span className={cn("text-[10px] font-black px-2 py-1 rounded-lg bg-white/5 uppercase tracking-widest", 
                    stat.change.startsWith('+') ? "text-green-500" : "text-red-500"
                  )}>
                    {stat.change}
                  </span>
                </div>
                <div className="text-4xl font-black mb-1 tracking-tighter relative z-10">{stat.value}</div>
                <div className="text-[10px] uppercase tracking-widest text-muted font-black relative z-10">{stat.label}</div>
              </motion.div>
            ))}
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 p-8 rounded-3xl border border-white/5 bg-white/[0.02]">
              <div className="flex justify-between items-center mb-8">
                <div>
                  <h3 className="text-xl font-black uppercase tracking-tight">Threat Intelligence Activity</h3>
                  <p className="text-[10px] text-muted uppercase font-bold tracking-widest mt-1">Real-time monitoring of blocked vs detected threats</p>
                </div>
                <div className="flex gap-6">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                    <span className="text-[10px] font-black uppercase text-muted tracking-widest">Detected</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-accent" />
                    <span className="text-[10px] font-black uppercase text-muted tracking-widest">Blocked</span>
                  </div>
                </div>
              </div>
              <div className="h-[350px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData}>
                    <defs>
                      <linearGradient id="colorThreats" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#e11d48" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#e11d48" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorBlocked" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#00f5ff" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#00f5ff" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                    <XAxis dataKey="name" stroke="#ffffff20" fontSize={10} tickLine={false} axisLine={false} />
                    <YAxis stroke="#ffffff20" fontSize={10} tickLine={false} axisLine={false} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#000', border: '1px solid #ffffff10', borderRadius: '16px', padding: '12px' }}
                      itemStyle={{ fontSize: '10px', fontWeight: 'bold', textTransform: 'uppercase' }}
                    />
                    <Area type="monotone" dataKey="threats" stroke="#e11d48" strokeWidth={3} fillOpacity={1} fill="url(#colorThreats)" />
                    <Area type="monotone" dataKey="blocks" stroke="#00f5ff" strokeWidth={3} fillOpacity={1} fill="url(#colorBlocked)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="p-8 rounded-3xl border border-white/5 bg-white/[0.02] flex flex-col group/posture">
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-xl font-black uppercase tracking-tight">Security Posture</h3>
                <button 
                  onClick={() => setShowPostureDetail(true)}
                  className="p-2 rounded-xl bg-white/5 text-muted hover:text-primary transition-all"
                >
                  <Info className="w-4 h-4" />
                </button>
              </div>
              <div className="flex-grow flex flex-col items-center justify-center relative">
                <div 
                  className="relative w-48 h-48 cursor-pointer group/gauge"
                  onClick={() => setShowPostureDetail(true)}
                >
                  <div className="absolute inset-0 bg-primary/5 blur-3xl rounded-full scale-0 group-hover/gauge:scale-100 transition-transform duration-500" />
                  <svg className="w-full h-full -rotate-90 relative z-10">
                    <circle cx="96" cy="96" r="88" stroke="currentColor" strokeWidth="12" fill="transparent" className="text-white/5" />
                    <motion.circle 
                      cx="96" 
                      cy="96" 
                      r="88" 
                      stroke="currentColor" 
                      strokeWidth="12" 
                      fill="transparent" 
                      initial={{ strokeDashoffset: 552 }}
                      animate={{ strokeDashoffset: 552 * (1 - postureScore / 100) }}
                      transition={{ duration: 1.5, ease: "easeOut" }}
                      strokeDasharray={552} 
                      className="text-primary" 
                      strokeLinecap="round" 
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
                    <motion.div 
                      key={postureScore}
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="text-5xl font-black tracking-tighter"
                    >
                      {postureScore}
                    </motion.div>
                    <div className="text-[10px] text-muted uppercase font-black tracking-widest">Score</div>
                  </div>
                </div>
                <div className="mt-8 grid grid-cols-2 gap-4 w-full">
                  <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 text-center hover:border-green-500/30 transition-colors cursor-help">
                    <div className="text-xl font-black text-green-500">92%</div>
                    <div className="text-[8px] text-muted uppercase font-black tracking-widest">Compliance</div>
                  </div>
                  <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 text-center hover:border-danger/30 transition-colors cursor-help">
                    <div className="text-xl font-black text-danger">12</div>
                    <div className="text-[8px] text-muted uppercase font-black tracking-widest">Vulnerabilities</div>
                  </div>
                </div>
              </div>
              <button 
                onClick={runAudit}
                disabled={isAuditing}
                className={cn(
                  "mt-8 w-full py-3 bg-white/5 border border-white/10 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center justify-center gap-2 overflow-hidden relative",
                  isAuditing ? "cursor-wait" : "hover:bg-white/10"
                )}
              >
                {isAuditing ? (
                  <>
                    <motion.div 
                      className="absolute inset-0 bg-primary/10"
                      initial={{ x: "-100%" }}
                      animate={{ x: "100%" }}
                      transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                    />
                    <RotateCcw className="w-4 h-4 text-primary animate-spin" />
                    <span>Auditing System...</span>
                  </>
                ) : (
                  <>
                    <ShieldCheck className="w-4 h-4 text-green-500" />
                    <span>Run Security Audit</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Bottom Row: Alerts and Assets */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="p-8 rounded-3xl border border-white/5 bg-white/[0.02]">
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-xl font-black uppercase tracking-tight">Critical Incident Feed</h3>
                <Link to="/incidents" className="text-[10px] text-primary font-black uppercase tracking-widest hover:underline">View All</Link>
              </div>
              <div className="space-y-4">
                {incidents.filter(i => i.severity === 'Critical' || i.severity === 'High').slice(0, 4).map((alert, i) => (
                  <Link 
                    key={i} 
                    to="/incidents"
                    className="p-4 rounded-2xl border border-white/5 bg-white/[0.01] flex items-center justify-between group hover:bg-white/[0.03] transition-all cursor-pointer block"
                  >
                    <div className="flex items-center gap-4">
                      <div className={cn("p-2 rounded-xl", 
                        alert.severity === 'Critical' ? "bg-danger/10 text-danger" : "bg-orange-500/10 text-orange-500"
                      )}>
                        <ShieldAlert className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-sm font-black uppercase tracking-tight group-hover:text-primary transition-colors">{alert.title}</div>
                        <div className="text-[9px] text-muted uppercase tracking-widest font-bold mt-1">Target: {alert.target} • {alert.id}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-[9px] font-black text-muted uppercase mb-1">{alert.time}</div>
                      <div className={cn("text-[8px] font-black px-2 py-0.5 rounded-lg uppercase tracking-widest",
                        alert.severity === 'Critical' ? "bg-danger/20 text-danger" : "bg-orange-500/20 text-orange-500"
                      )}>
                        {alert.severity}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            <div className="p-8 rounded-3xl border border-white/5 bg-white/[0.02]">
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-xl font-black uppercase tracking-tight">High-Risk Assets</h3>
                <Link to="/endpoints" className="text-[10px] text-primary font-black uppercase tracking-widest hover:underline">View All</Link>
              </div>
              <div className="space-y-4">
                {endpoints.filter(e => e.security === 'At Risk' || e.security === 'Compromised').slice(0, 4).map((asset, i) => (
                  <div key={i} className="p-4 rounded-2xl border border-white/5 bg-white/[0.01] flex items-center justify-between group hover:bg-white/[0.03] transition-all">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center relative">
                        <Cpu className="w-6 h-6 text-muted group-hover:text-primary transition-colors" />
                        <div className={cn("absolute -top-1 -right-1 w-3 h-3 rounded-full border-2 border-background", 
                          asset.security === 'Compromised' ? "bg-primary" : "bg-orange-500"
                        )} />
                      </div>
                      <div>
                        <div className="text-sm font-black uppercase tracking-tight">{asset.name}</div>
                        <div className="text-[9px] text-muted uppercase tracking-widest font-bold">{asset.os} • {asset.ip}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className={cn("text-2xl font-black tracking-tighter", asset.security === 'Compromised' ? "text-danger" : "text-orange-500")}>
                        {asset.security === 'Compromised' ? '98' : '84'}
                      </div>
                      <div className="text-[8px] text-muted uppercase font-black tracking-widest">Risk Score</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Stat Detail Overlay */}
        <AnimatePresence>
          {selectedStat && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-8"
              onClick={() => setSelectedStat(null)}
            >
              <motion.div 
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-black/90 border border-white/10 rounded-[40px] w-full max-w-4xl max-h-full overflow-hidden flex flex-col shadow-2xl shadow-primary/20"
                onClick={e => e.stopPropagation()}
              >
                <div className="p-8 border-b border-white/5 flex justify-between items-center">
                  <h2 className="text-2xl font-black uppercase tracking-tight">Detailed Analysis: {selectedStat}</h2>
                  <button onClick={() => setSelectedStat(null)} className="p-2 hover:bg-white/5 rounded-2xl transition-colors">
                    <X className="w-6 h-6 text-muted" />
                  </button>
                </div>
                <div className="p-8 overflow-y-auto custom-scrollbar space-y-8">
                  <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                        <XAxis dataKey="name" stroke="#ffffff20" fontSize={10} tickLine={false} axisLine={false} />
                        <YAxis stroke="#ffffff20" fontSize={10} tickLine={false} axisLine={false} />
                        <Tooltip contentStyle={{ backgroundColor: '#000', border: '1px solid #ffffff10', borderRadius: '16px' }} />
                        <Line type="monotone" dataKey="threats" stroke="#e11d48" strokeWidth={4} dot={{ r: 6, fill: '#e11d48', strokeWidth: 0 }} />
                        <Line type="monotone" dataKey="blocks" stroke="#00f5ff" strokeWidth={4} dot={{ r: 6, fill: '#00f5ff', strokeWidth: 0 }} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="grid grid-cols-3 gap-6">
                    {[1, 2, 3].map(i => (
                      <div key={i} className="p-6 rounded-3xl bg-white/[0.02] border border-white/5">
                        <div className="text-[10px] font-black text-muted uppercase tracking-widest mb-2">Metric {i}</div>
                        <div className="text-3xl font-black tracking-tighter">1,24{i}</div>
                        <div className="text-[10px] font-bold text-green-500 uppercase tracking-widest mt-1">+12.4% vs last week</div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Posture Detail Modal */}
        <AnimatePresence>
          {showPostureDetail && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setShowPostureDetail(false)}
                className="absolute inset-0 bg-black/80 backdrop-blur-md"
              />
              <motion.div 
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="relative w-full max-w-2xl bg-[#0a0a0a] border border-white/10 rounded-[2.5rem] overflow-hidden shadow-2xl"
              >
                <div className="p-8 border-b border-white/5 bg-white/[0.02] flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-2xl bg-primary/10 text-primary">
                      <ShieldCheck className="w-6 h-6" />
                    </div>
                    <div>
                      <h2 className="text-xl font-black uppercase tracking-tight">Security Posture Analysis</h2>
                      <p className="text-[10px] text-muted uppercase font-bold tracking-widest mt-1">Detailed breakdown of enterprise defense score</p>
                    </div>
                  </div>
                  <button onClick={() => setShowPostureDetail(false)} className="p-2 hover:bg-white/5 rounded-xl transition-colors">
                    <X className="w-6 h-6 text-muted" />
                  </button>
                </div>

                <div className="p-8 space-y-8">
                  <div className="grid grid-cols-2 gap-6">
                    {[
                      { label: 'Endpoint Security', score: 92, icon: Cpu, color: 'text-green-500' },
                      { label: 'Network Defense', score: 78, icon: Globe, color: 'text-primary' },
                      { label: 'Identity & Access', score: 85, icon: Fingerprint, color: 'text-accent' },
                      { label: 'Data Protection', score: 81, icon: Database, color: 'text-blue-500' },
                    ].map((item, i) => (
                      <div key={i} className="p-6 rounded-3xl bg-white/[0.02] border border-white/5">
                        <div className="flex justify-between items-start mb-4">
                          <div className={cn("p-2 rounded-xl bg-white/5", item.color)}>
                            <item.icon className="w-4 h-4" />
                          </div>
                          <span className="text-lg font-black tracking-tighter">{item.score}</span>
                        </div>
                        <div className="text-[10px] font-black uppercase tracking-widest text-muted mb-3">{item.label}</div>
                        <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${item.score}%` }}
                            transition={{ duration: 1, delay: i * 0.1 }}
                            className={cn("h-full", 
                              item.score > 90 ? "bg-green-500" : 
                              item.score > 80 ? "bg-primary" : "bg-accent"
                            )}
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="p-6 rounded-3xl bg-primary/5 border border-primary/20">
                    <h4 className="text-sm font-black uppercase tracking-tight mb-4 flex items-center gap-2">
                      <Zap className="w-4 h-4 text-primary" />
                      Top Recommendations
                    </h4>
                    <div className="space-y-3">
                      {[
                        'Enable MFA for 12 unprivileged accounts',
                        'Isolate 3 endpoints with critical vulnerabilities',
                        'Update firewall rules for legacy VLAN-4'
                      ].map((rec, i) => (
                        <div key={i} className="flex items-center gap-3 text-xs text-muted">
                          <div className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                          {rec}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="p-8 border-t border-white/5 bg-white/[0.02] flex justify-end">
                  <button 
                    onClick={() => setShowPostureDetail(false)}
                    className="px-8 py-3 bg-primary text-white rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-primary/80 transition-all shadow-xl shadow-primary/20"
                  >
                    Close Analysis
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
