import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Shield, Database, Activity, Globe, 
  Search, Filter, ChevronDown, 
  MoreVertical, LayoutGrid, AlertTriangle,
  Target, RefreshCw, Download,
  HardDrive, Zap, Layers, Clock,
  ArrowUpRight, ArrowDownRight,
  Plus, Settings, Trash2, Play,
  Pause, AlertCircle, CheckCircle2,
  FileText, Server, Cloud, Network,
  Info, ExternalLink, ChevronRight,
  BarChart3, PieChart as PieChartIcon,
  Terminal, History, Share2
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '@/src/lib/utils';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer, PieChart, Pie, Cell
} from 'recharts';
import Sidebar from '../components/Sidebar';
import { useAppContext } from '../contexts/AppContext';

const storageTiers = [
  { name: 'Hot Storage', type: 'SSD / NVMe', capacity: '42.5 TB', used: '38.2 TB', color: '#1e40af', retention: '30 Days' },
  { name: 'Warm Storage', type: 'HDD / Object', capacity: '250 TB', used: '185 TB', color: '#00f5ff', retention: '1 Year' },
  { name: 'Cold Storage', type: 'Glacier / Tape', capacity: '2.4 PB', used: '1.1 PB', color: '#ffffff40', retention: '7 Years' },
];

const ingestionPipelines = [
  { id: 'PIPE-01', name: 'AWS CloudTrail', status: 'Active', rate: '4.2k eps', latency: '12ms', source: 'Cloud' },
  { id: 'PIPE-02', name: 'Corporate Syslog', status: 'Active', rate: '12.8k eps', latency: '45ms', source: 'On-Prem' },
  { id: 'PIPE-03', name: 'Netflow V9', status: 'Warning', rate: '2.1k eps', latency: '850ms', source: 'Network' },
  { id: 'PIPE-04', name: 'Azure AD Logs', status: 'Paused', rate: '0 eps', latency: '-', source: 'Cloud' },
  { id: 'PIPE-05', name: 'Endpoint EDR', status: 'Active', rate: '25.4k eps', latency: '8ms', source: 'Agent' },
];

const growthData = [
  { name: 'Mon', hot: 32, warm: 120, cold: 800 },
  { name: 'Tue', hot: 35, warm: 125, cold: 810 },
  { name: 'Wed', hot: 38, warm: 140, cold: 850 },
  { name: 'Thu', hot: 34, warm: 160, cold: 900 },
  { name: 'Fri', hot: 42, warm: 175, cold: 950 },
  { name: 'Sat', hot: 45, warm: 180, cold: 1050 },
  { name: 'Sun', hot: 38, warm: 185, cold: 1100 },
];

const distributionData = [
  { name: 'Network', value: 45, color: '#1e40af' },
  { name: 'Cloud', value: 25, color: '#00f5ff' },
  { name: 'Endpoint', value: 20, color: '#ffffff' },
  { name: 'Auth', value: 10, color: '#ffffff40' },
];

export default function DataLake() {
  const { endpoints, incidents } = useAppContext();
  const [activeTab, setActiveTab] = React.useState<'overview' | 'pipelines' | 'explorer' | 'policies'>('overview');

  return (
    <div className="flex h-screen bg-background overflow-hidden font-sans">
      <Sidebar />

      {/* Main Content */}
      <main className="flex-grow flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-20 border-b border-white/5 flex items-center justify-between px-8 bg-black/20 shrink-0">
          <div className="flex items-center gap-4">
            <h1 className="text-2xl font-black tracking-tight uppercase">Data Lake</h1>
            <div className="h-6 w-px bg-white/10 mx-2" />
            <div className="flex gap-2">
              <span className="px-2 py-1 rounded bg-white/5 text-[10px] font-bold text-muted uppercase tracking-widest">Total Volume: 1.4 PB</span>
              <span className="px-2 py-1 rounded bg-primary/10 text-[10px] font-bold text-primary uppercase tracking-widest">Ingestion: 44.5k EPS</span>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex bg-black/40 p-1 rounded-lg border border-white/5">
              {['overview', 'pipelines', 'explorer', 'policies'].map((tab) => (
                <button 
                  key={tab}
                  onClick={() => setActiveTab(tab as any)}
                  className={cn(
                    "px-3 py-1 rounded text-[10px] font-bold uppercase transition-all", 
                    activeTab === tab ? "bg-primary text-white" : "text-muted hover:text-white"
                  )}
                >{tab}</button>
              ))}
            </div>
            <button className="px-4 py-2 bg-primary text-white text-xs font-black uppercase tracking-widest rounded-lg hover:neon-glow transition-all flex items-center gap-2">
              <Plus className="w-4 h-4" />
              Add Source
            </button>
          </div>
        </header>

        <div className="flex-grow overflow-y-auto custom-scrollbar p-8 space-y-8">
          {activeTab === 'overview' && (
            <>
              {/* Storage Tiers Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {storageTiers.map((tier, i) => (
                  <div key={i} className="p-6 rounded-2xl border border-white/5 bg-white/[0.02] relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                      <HardDrive className="w-12 h-12" />
                    </div>
                    <div className="flex justify-between items-start mb-6">
                      <div>
                        <div className="text-[10px] font-bold text-muted uppercase tracking-widest mb-1">{tier.type}</div>
                        <h3 className="text-lg font-black uppercase tracking-tight">{tier.name}</h3>
                      </div>
                      <div className="text-right">
                        <div className="text-[10px] font-bold text-muted uppercase tracking-widest mb-1">Retention</div>
                        <div className="text-xs font-black text-accent">{tier.retention}</div>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-[10px] font-bold uppercase">
                        <span className="text-muted">Usage: {tier.used} / {tier.capacity}</span>
                        <span className="text-white">{Math.round((parseInt(tier.used) / parseInt(tier.capacity)) * 100)}%</span>
                      </div>
                      <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${(parseInt(tier.used) / parseInt(tier.capacity)) * 100}%` }}
                          className="h-full"
                          style={{ backgroundColor: tier.color }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Charts Section */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 p-8 rounded-2xl border border-white/5 bg-white/[0.02]">
                  <div className="flex justify-between items-center mb-8">
                    <div>
                      <h3 className="text-lg font-black uppercase tracking-tight">Data Growth Trend</h3>
                      <p className="text-xs text-muted">Volume accumulation across storage tiers (7 Days)</p>
                    </div>
                    <div className="flex gap-4">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-primary" />
                        <span className="text-[10px] font-bold text-muted uppercase">Hot</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-accent" />
                        <span className="text-[10px] font-bold text-muted uppercase">Warm</span>
                      </div>
                    </div>
                  </div>
                  <div className="h-64 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={growthData}>
                        <defs>
                          <linearGradient id="colorHot" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#1e40af" stopOpacity={0.3}/>
                            <stop offset="95%" stopColor="#1e40af" stopOpacity={0}/>
                          </linearGradient>
                          <linearGradient id="colorWarm" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#00f5ff" stopOpacity={0.3}/>
                            <stop offset="95%" stopColor="#00f5ff" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                        <XAxis dataKey="name" stroke="#ffffff20" fontSize={10} tickLine={false} axisLine={false} />
                        <YAxis stroke="#ffffff20" fontSize={10} tickLine={false} axisLine={false} />
                        <Tooltip 
                          contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #ffffff10', borderRadius: '8px' }}
                          itemStyle={{ fontSize: '10px' }}
                        />
                        <Area type="monotone" dataKey="hot" stroke="#1e40af" fillOpacity={1} fill="url(#colorHot)" strokeWidth={2} />
                        <Area type="monotone" dataKey="warm" stroke="#00f5ff" fillOpacity={1} fill="url(#colorWarm)" strokeWidth={2} />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="p-8 rounded-2xl border border-white/5 bg-white/[0.02] flex flex-col">
                  <h3 className="text-lg font-black uppercase tracking-tight mb-2">Data Distribution</h3>
                  <p className="text-xs text-muted mb-8">Ingestion volume by source category</p>
                  <div className="flex-grow flex items-center justify-center relative">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={distributionData}
                          innerRadius={60}
                          outerRadius={80}
                          paddingAngle={5}
                          dataKey="value"
                        >
                          {distributionData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                          ))}
                        </Pie>
                        <Tooltip 
                          contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #ffffff10', borderRadius: '8px' }}
                          itemStyle={{ fontSize: '10px' }}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                      <div className="text-2xl font-black">100%</div>
                      <div className="text-[8px] font-bold text-muted uppercase">Analyzed</div>
                    </div>
                  </div>
                  <div className="mt-6 space-y-2">
                    {distributionData.map((item, i) => (
                      <div key={i} className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: item.color }} />
                          <span className="text-[10px] font-bold text-muted uppercase">{item.name}</span>
                        </div>
                        <span className="text-[10px] font-mono text-white">{item.value}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Recent Logs Preview */}
              <div className="rounded-2xl border border-white/5 bg-black/40 overflow-hidden">
                <div className="px-6 py-4 border-b border-white/5 flex justify-between items-center bg-white/[0.02]">
                  <div className="flex items-center gap-3">
                    <FileText className="w-4 h-4 text-primary" />
                    <h3 className="text-xs font-bold uppercase tracking-widest">Live Ingestion Stream</h3>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-[10px] font-bold text-green-500 uppercase flex items-center gap-1.5">
                      <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                      Streaming
                    </span>
                    <button 
                      onClick={() => setActiveTab('explorer')}
                      className="text-[10px] font-bold text-muted uppercase hover:text-white transition-colors"
                    >View All Logs</button>
                  </div>
                </div>
                <div className="p-4 font-mono text-[11px] space-y-1 custom-scrollbar max-h-48 overflow-y-auto bg-black/60">
                  <div className="text-muted"><span className="text-accent">[04:14:32]</span> <span className="text-primary">INFO</span> Ingestion pipeline PIPE-01 received 42 events from AWS-US-EAST-1</div>
                  <div className="text-muted"><span className="text-accent">[04:14:31]</span> <span className="text-yellow-500">WARN</span> Latency spike detected on PIPE-03 (850ms) - Throttling enabled</div>
                  <div className="text-muted"><span className="text-accent">[04:14:30]</span> <span className="text-primary">INFO</span> Indexing complete for warm_storage_shard_882</div>
                  <div className="text-muted"><span className="text-accent">[04:14:28]</span> <span className="text-green-500">SUCC</span> Retention policy 'GDPR-7Y' applied to 1.2M documents</div>
                  <div className="text-muted"><span className="text-accent">[04:14:25]</span> <span className="text-primary">INFO</span> New data source 'Azure-Sentinel-Connector' initialized</div>
                </div>
              </div>
            </>
          )}

          {activeTab === 'explorer' && (
            <div className="flex flex-col h-full space-y-6">
              {/* Query Bar */}
              <div className="p-6 border border-white/5 bg-white/[0.02] rounded-2xl space-y-4">
                <div className="flex gap-4">
                  <div className="flex-grow relative group">
                    <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                      <Terminal className="w-4 h-4 text-primary" />
                    </div>
                    <input 
                      type="text" 
                      placeholder="SELECT * FROM logs WHERE severity = 'CRITICAL' AND source = 'Firewall'..."
                      className="w-full bg-black/60 border border-white/10 rounded-xl pl-12 pr-4 py-4 text-sm font-mono focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-all placeholder:text-muted/50"
                    />
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-2">
                      <button className="p-2 text-muted hover:text-white hover:bg-white/5 rounded-lg transition-colors">
                        <History className="w-4 h-4" />
                      </button>
                      <button className="px-4 py-2 bg-primary text-white text-[10px] font-black uppercase tracking-widest rounded-lg hover:neon-glow transition-all">
                        Run Query
                      </button>
                    </div>
                  </div>
                  <div className="w-48 shrink-0">
                    <button className="w-full h-full bg-white/5 border border-white/10 rounded-xl flex items-center justify-between px-4 text-[10px] font-black uppercase tracking-widest text-muted hover:text-white hover:bg-white/10 transition-all">
                      Last 24 Hours
                      <ChevronDown className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                
                <div className="flex items-center gap-4 overflow-x-auto pb-2 no-scrollbar">
                  <span className="text-[10px] font-black text-muted uppercase tracking-widest shrink-0">Suggested:</span>
                  {['Failed Logins', 'High Volume Traffic', 'New Processes', 'DNS Anomalies', 'Admin Actions'].map((s) => (
                    <button key={s} className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-[10px] font-bold text-muted hover:text-primary hover:border-primary/30 transition-all whitespace-nowrap">
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Log Table */}
              <div className="bg-black/40 border border-white/5 rounded-2xl overflow-hidden flex-grow">
                <div className="px-6 py-4 border-b border-white/5 flex justify-between items-center bg-white/[0.02]">
                  <div className="flex items-center gap-4">
                    <span className="text-xs text-muted font-bold">Showing <span className="text-white">1,242</span> results</span>
                    <span className="text-xs text-muted font-bold">Query time: <span className="text-primary">142ms</span></span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="p-2 text-muted hover:text-white hover:bg-white/5 rounded-lg transition-colors">
                      <Download className="w-4 h-4" />
                    </button>
                    <button className="p-2 text-muted hover:text-white hover:bg-white/5 rounded-lg transition-colors">
                      <Share2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <div className="overflow-auto custom-scrollbar h-[500px]">
                  <table className="w-full text-left border-collapse">
                    <thead className="sticky top-0 z-10 bg-black/80 backdrop-blur-md border-b border-white/10">
                      <tr>
                        <th className="p-4 text-[10px] font-black uppercase tracking-widest text-muted">Timestamp</th>
                        <th className="p-4 text-[10px] font-black uppercase tracking-widest text-muted">Source</th>
                        <th className="p-4 text-[10px] font-black uppercase tracking-widest text-muted">Event ID</th>
                        <th className="p-4 text-[10px] font-black uppercase tracking-widest text-muted">Severity</th>
                        <th className="p-4 text-[10px] font-black uppercase tracking-widest text-muted">Message</th>
                        <th className="p-4 w-12"></th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15].map((i) => (
                        <tr key={i} className="group hover:bg-white/[0.02] transition-colors cursor-pointer">
                          <td className="p-4 text-[10px] font-mono text-muted whitespace-nowrap">2024-03-20 14:22:{10+i}.442</td>
                          <td className="p-4">
                            <div className="flex items-center gap-2">
                              <Server className="w-3 h-3 text-primary" />
                              <span className="text-xs font-bold whitespace-nowrap">SRV-PROD-SQL-01</span>
                            </div>
                          </td>
                          <td className="p-4 text-xs font-mono">4624</td>
                          <td className="p-4">
                            <span className={cn(
                              "px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-widest",
                              i % 3 === 0 ? "bg-danger/20 text-danger" : "bg-green-500/20 text-green-500"
                            )}>
                              {i % 3 === 0 ? 'Critical' : 'Info'}
                            </span>
                          </td>
                          <td className="p-4 text-xs text-muted font-mono truncate max-w-md">
                            An account was successfully logged on. Subject: Security ID: SYSTEM, Account Name: SYSTEM...
                          </td>
                          <td className="p-4">
                            <button className="p-1 text-muted hover:text-white opacity-0 group-hover:opacity-100 transition-all">
                              <ExternalLink className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'pipelines' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-black uppercase tracking-tight">Active Ingestion Pipelines</h3>
                <div className="flex gap-2">
                  <button className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-xs font-bold uppercase tracking-widest hover:bg-white/10 transition-colors">Restart All</button>
                </div>
              </div>
              <div className="grid grid-cols-1 gap-4">
                {ingestionPipelines.map((pipe, i) => (
                  <div key={i} className="p-6 rounded-2xl border border-white/5 bg-white/[0.02] flex items-center justify-between group hover:bg-white/[0.04] transition-all">
                    <div className="flex items-center gap-6">
                      <div className={cn(
                        "p-3 rounded-xl",
                        pipe.status === 'Active' ? "bg-green-500/10 text-green-500" : 
                        pipe.status === 'Warning' ? "bg-yellow-500/10 text-yellow-500" : "bg-white/5 text-muted"
                      )}>
                        {pipe.source === 'Cloud' ? <Cloud className="w-5 h-5" /> : 
                         pipe.source === 'Network' ? <Network className="w-5 h-5" /> : <Server className="w-5 h-5" />}
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="text-sm font-bold uppercase">{pipe.name}</h4>
                          <span className="text-[10px] font-mono text-muted">{pipe.id}</span>
                        </div>
                        <div className="flex items-center gap-4">
                          <span className="text-[10px] font-bold text-muted uppercase tracking-widest flex items-center gap-1">
                            <Zap className="w-3 h-3" /> {pipe.rate}
                          </span>
                          <span className="text-[10px] font-bold text-muted uppercase tracking-widest flex items-center gap-1">
                            <Clock className="w-3 h-3" /> {pipe.latency}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right mr-4">
                        <div className="text-[10px] font-bold text-muted uppercase tracking-widest mb-1">Status</div>
                        <div className={cn(
                          "text-[10px] font-black uppercase",
                          pipe.status === 'Active' ? "text-green-500" : 
                          pipe.status === 'Warning' ? "text-yellow-500" : "text-muted"
                        )}>{pipe.status}</div>
                      </div>
                      <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="p-2 bg-white/5 rounded-lg hover:text-primary transition-colors"><Pause className="w-4 h-4" /></button>
                        <button className="p-2 bg-white/5 rounded-lg hover:text-accent transition-colors"><Settings className="w-4 h-4" /></button>
                        <button className="p-2 bg-white/5 rounded-lg hover:text-red-500 transition-colors"><Trash2 className="w-4 h-4" /></button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'policies' && (
            <div className="p-20 text-center rounded-2xl border border-dashed border-white/10">
              <Layers className="w-12 h-12 text-muted mx-auto mb-4 opacity-20" />
              <h3 className="text-lg font-bold text-muted uppercase tracking-widest">Retention Policies</h3>
              <p className="text-sm text-muted/60 max-w-md mx-auto mt-2">Configure how long data is stored across different tiers and define automated archival workflows.</p>
              <button className="mt-8 px-6 py-2 bg-white/5 border border-white/10 rounded-lg text-xs font-bold uppercase tracking-widest hover:bg-white/10 transition-colors">Configure Policies</button>
            </div>
          )}
        </div>

        {/* Bottom Stats Rail */}
        <div className="h-12 border-t border-white/5 bg-black/40 flex items-center px-8 justify-between shrink-0">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <Layers className="w-3 h-3 text-muted" />
              <span className="text-[10px] font-bold text-muted uppercase tracking-widest">Index Shards: 1,442 Active</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap className="w-3 h-3 text-primary" />
              <span className="text-[10px] font-bold text-muted uppercase tracking-widest">Search Latency: 420ms</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-[10px] text-muted uppercase font-bold">Storage Health:</span>
            <span className="flex items-center gap-1.5 text-[10px] font-bold text-green-500 uppercase tracking-widest">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
              Optimal
            </span>
          </div>
        </div>
      </main>
    </div>
  );
}
