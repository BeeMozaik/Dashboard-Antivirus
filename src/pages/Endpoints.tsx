import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Shield, Activity, Search, Filter, 
  ChevronDown, MoreVertical, Download, 
  Plus, CheckCircle2, Clock, User,
  ArrowUpDown, LayoutGrid, List,
  ExternalLink, Trash2, UserPlus,
  RefreshCw, Target, Globe, Database,
  Terminal, Monitor, Laptop, Server,
  Cpu, HardDrive, Wifi, ShieldCheck,
  AlertOctagon, Info, X, Zap, Lock,
  Unlock, Terminal as TerminalIcon, FileText,
  History, Settings, XCircle, AlertCircle, ShieldAlert,
  ChevronRight, RotateCcw, Network
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '@/src/lib/utils';
import Sidebar from '../components/Sidebar';
import { useAppContext } from '../contexts/AppContext';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer, Cell, LineChart, Line
} from 'recharts';

const resourceData = [
  { name: 'SRV-PROD-01', cpu: 42, ram: 65 },
  { name: 'LAPTOP-WKS-99', cpu: 88, ram: 92 },
  { name: 'GATEWAY-04', cpu: 12, ram: 15 },
  { name: 'DEV-BOX-ALPHA', cpu: 24, ram: 45 },
  { name: 'EP-HR-05', cpu: 35, ram: 55 },
];

const telemetryHistory = [
  { time: '10:00', cpu: 20, ram: 45 },
  { time: '10:05', cpu: 25, ram: 46 },
  { time: '10:10', cpu: 88, ram: 70 },
  { time: '10:15', cpu: 45, ram: 65 },
  { time: '10:20', cpu: 30, ram: 60 },
];

export default function Endpoints() {
  const { endpoints, isolateEndpoint } = useAppContext();
  const [selectedIds, setSelectedIds] = React.useState<string[]>([]);
  const [activeEndpoint, setActiveEndpoint] = React.useState<any | null>(null);
  const [searchQuery, setSearchQuery] = React.useState('');
  const [filterStatus, setFilterStatus] = React.useState('All');

  const filteredEndpoints = endpoints.filter(ep => {
    const matchesSearch = ep.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         ep.ip.includes(searchQuery) || 
                         ep.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = filterStatus === 'All' || ep.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const toggleSelect = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedIds(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Online': return <CheckCircle2 className="w-3 h-3 text-green-500" />;
      case 'Offline': return <XCircle className="w-3 h-3 text-muted" />;
      default: return <AlertCircle className="w-3 h-3 text-yellow-500" />;
    }
  };

  const getSecurityBadge = (security: string) => {
    switch (security) {
      case 'Secure': return "bg-green-500/20 text-green-500";
      case 'Warning': return "bg-yellow-500/20 text-yellow-500";
      case 'At Risk': return "bg-orange-500/20 text-orange-500";
      case 'Compromised': return "bg-danger/20 text-danger";
      case 'Isolated': return "bg-blue-500/20 text-blue-500";
      default: return "bg-white/10 text-muted";
    }
  };

  const getTypeIcon = (os: string) => {
    if (os.includes('Windows')) return <Monitor className="w-4 h-4" />;
    if (os.includes('macOS')) return <Laptop className="w-4 h-4" />;
    return <Server className="w-4 h-4" />;
  };

  return (
    <div className="flex h-screen bg-background overflow-hidden font-sans">
      <Sidebar />

      {/* Main Content */}
      <main className="flex-grow flex flex-col overflow-hidden relative">
        {/* Header */}
        <header className="h-20 border-b border-white/5 flex items-center justify-between px-8 bg-black/20 shrink-0">
          <div className="flex items-center gap-4">
            <h1 className="text-2xl font-black tracking-tight uppercase">Endpoint Status</h1>
            <div className="h-6 w-px bg-white/10 mx-2" />
            <div className="flex gap-2">
              <span className="px-2 py-1 rounded bg-white/5 text-[10px] font-bold text-muted uppercase tracking-widest">Total: {endpoints.length}</span>
              <span className="px-2 py-1 rounded bg-green-500/10 text-[10px] font-bold text-green-500 uppercase tracking-widest">Online: {endpoints.filter(e => e.status === 'Online').length}</span>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <button className="p-2 text-muted hover:text-white border border-white/5 rounded-lg hover:bg-white/5 transition-colors">
              <RefreshCw className="w-4 h-4" />
            </button>
            <button className="p-2 text-muted hover:text-white border border-white/5 rounded-lg hover:bg-white/5 transition-colors">
              <Download className="w-4 h-4" />
            </button>
            <button className="px-4 py-2 bg-primary text-white text-xs font-black uppercase tracking-widest rounded-lg hover:neon-glow transition-all flex items-center gap-2">
              <Zap className="w-4 h-4" />
              Scan All
            </button>
          </div>
        </header>

        {/* Filters Bar */}
        <div className="px-8 py-4 border-b border-white/5 bg-black/10 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-4">
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
              <input 
                type="text" 
                placeholder="Search by name, IP, or ID..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-primary transition-colors"
              />
            </div>
            <div className="flex bg-black/40 p-1 rounded-lg border border-white/5">
              {['All', 'Online', 'Offline'].map((status) => (
                <button 
                  key={status}
                  onClick={() => setFilterStatus(status)}
                  className={cn(
                    "px-3 py-1 rounded text-[10px] font-bold uppercase transition-all",
                    filterStatus === status ? "bg-primary text-white" : "text-muted hover:text-white"
                  )}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <AnimatePresence>
              {selectedIds.length > 0 && (
                <motion.div 
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="flex items-center gap-2 mr-4"
                >
                  <span className="text-[10px] font-bold text-primary uppercase tracking-widest">{selectedIds.length} Selected</span>
                  <button 
                    onClick={() => { selectedIds.forEach(id => isolateEndpoint(id)); setSelectedIds([]); }}
                    className="px-3 py-1.5 bg-primary/20 text-primary border border-primary/30 rounded text-[10px] font-bold uppercase hover:bg-primary/30 transition-all"
                  >Isolate</button>
                  <button className="px-3 py-1.5 bg-white/5 border border-white/10 rounded text-[10px] font-bold uppercase hover:bg-white/10 transition-all">Update Agent</button>
                </motion.div>
              )}
            </AnimatePresence>
            <button className="p-2 text-muted hover:text-white border border-white/5 rounded-lg hover:bg-white/5 transition-colors" title="Remote Shell">
              <Terminal className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Table Area */}
        <div className="flex-grow overflow-auto custom-scrollbar">
          <table className="w-full text-left border-collapse">
            <thead className="sticky top-0 z-10 bg-black/80 backdrop-blur-md border-b border-white/10">
              <tr>
                <th className="p-4 w-12">
                  <input 
                    type="checkbox" 
                    checked={selectedIds.length === filteredEndpoints.length && filteredEndpoints.length > 0}
                    onChange={() => setSelectedIds(prev => prev.length === filteredEndpoints.length ? [] : filteredEndpoints.map(e => e.id))}
                    className="w-4 h-4 rounded border-white/10 bg-white/5 text-primary focus:ring-primary"
                  />
                </th>
                <th className="p-4 text-[10px] font-bold uppercase tracking-widest text-muted">Endpoint Name</th>
                <th className="p-4 text-[10px] font-bold uppercase tracking-widest text-muted">Status</th>
                <th className="p-4 text-[10px] font-bold uppercase tracking-widest text-muted">Security</th>
                <th className="p-4 text-[10px] font-bold uppercase tracking-widest text-muted">OS & IP</th>
                <th className="p-4 text-[10px] font-bold uppercase tracking-widest text-muted">Resource Usage</th>
                <th className="p-4 text-[10px] font-bold uppercase tracking-widest text-muted">Last Seen</th>
                <th className="p-4 w-12"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredEndpoints.map((ep) => (
                <tr 
                  key={ep.id} 
                  className={cn(
                    "group hover:bg-white/[0.02] transition-colors cursor-pointer",
                    selectedIds.includes(ep.id) && "bg-primary/5",
                    activeEndpoint?.id === ep.id && "bg-white/[0.05]"
                  )}
                  onClick={() => setActiveEndpoint(ep)}
                >
                  <td className="p-4" onClick={(e) => e.stopPropagation()}>
                    <input 
                      type="checkbox" 
                      checked={selectedIds.includes(ep.id)}
                      onChange={(e) => toggleSelect(ep.id, e as any)}
                      className="w-4 h-4 rounded border-white/10 bg-white/5 text-primary focus:ring-primary"
                    />
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-white/5 text-muted group-hover:text-primary transition-colors">
                        {getTypeIcon(ep.os)}
                      </div>
                      <div>
                        <div className="text-sm font-bold">{ep.name}</div>
                        <div className="text-[10px] font-mono text-muted uppercase tracking-widest">{ep.id}</div>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      {getStatusIcon(ep.status)}
                      <span className="text-xs text-muted">{ep.status}</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className={cn(
                      "inline-flex px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-tighter",
                      getSecurityBadge(ep.security)
                    )}>
                      {ep.security}
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="text-xs font-medium">{ep.os}</div>
                    <div className="text-[10px] font-mono text-muted">{ep.ip}</div>
                  </td>
                  <td className="p-4">
                    <div className="space-y-1.5 w-32">
                      <div className="flex justify-between text-[8px] uppercase font-bold text-muted">
                        <span>CPU: 42%</span>
                        <span>RAM: 8.2GB</span>
                      </div>
                      <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden flex">
                        <div 
                          className="h-full bg-primary" 
                          style={{ width: '42%' }} 
                        />
                        <div 
                          className="h-full bg-accent opacity-50" 
                          style={{ width: '65%' }} 
                        />
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="text-xs text-muted">Just now</div>
                  </td>
                  <td className="p-4" onClick={(e) => e.stopPropagation()}>
                    <button className="p-1 text-muted hover:text-white transition-colors">
                      <MoreVertical className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredEndpoints.length === 0 && (
            <div className="p-20 text-center">
              <Search className="w-12 h-12 text-muted mx-auto mb-4 opacity-20" />
              <h3 className="text-lg font-bold text-muted">No endpoints found</h3>
              <p className="text-sm text-muted/60">Try adjusting your search or filters</p>
            </div>
          )}
        </div>

        {/* Detailed Side Panel */}
        <AnimatePresence>
          {activeEndpoint && (
            <motion.div 
              initial={{ x: 450 }}
              animate={{ x: 0 }}
              exit={{ x: 450 }}
              className="absolute top-0 right-0 w-[450px] h-full bg-black/90 backdrop-blur-2xl border-l border-white/10 z-30 flex flex-col shadow-2xl"
            >
              <div className="p-8 border-b border-white/5 flex justify-between items-start">
                <div className="flex items-center gap-4">
                  <div className={cn("p-3 rounded-2xl", 
                    activeEndpoint.security === 'Compromised' ? "bg-danger/10 text-danger" : "bg-primary/10 text-primary"
                  )}>
                    {getTypeIcon(activeEndpoint.os)}
                  </div>
                  <div>
                    <h2 className="text-2xl font-black uppercase tracking-tight">{activeEndpoint.name}</h2>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono text-muted uppercase tracking-widest">{activeEndpoint.id}</span>
                      <div className="w-1 h-1 rounded-full bg-white/20" />
                      <span className="text-[10px] font-bold text-accent uppercase tracking-widest">PROD.LOCAL</span>
                    </div>
                  </div>
                </div>
                <button 
                  onClick={() => setActiveEndpoint(null)}
                  className="p-2 hover:bg-white/5 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5 text-muted" />
                </button>
              </div>

              <div className="flex-grow overflow-y-auto p-8 space-y-8 custom-scrollbar">
                {/* Quick Stats */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                    <div className="text-[10px] font-bold text-muted uppercase mb-2">Security Posture</div>
                    <div className={cn(
                      "text-sm font-black uppercase",
                      activeEndpoint.security === 'Secure' ? "text-green-500" : 
                      activeEndpoint.security === 'Compromised' ? "text-danger" : "text-orange-500"
                    )}>
                      {activeEndpoint.security}
                    </div>
                  </div>
                  <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                    <div className="text-[10px] font-bold text-muted uppercase mb-2">Agent Version</div>
                    <div className="text-sm font-black uppercase text-accent">v2.4.1</div>
                  </div>
                </div>

                {/* Telemetry Chart */}
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-xs font-bold text-white uppercase tracking-widest">Live Telemetry</h3>
                    <div className="flex gap-3">
                      <div className="flex items-center gap-1.5">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                        <span className="text-[8px] font-bold text-muted uppercase">CPU</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                        <span className="text-[8px] font-bold text-muted uppercase">RAM</span>
                      </div>
                    </div>
                  </div>
                  <div className="h-32 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={telemetryHistory}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                        <Tooltip 
                          contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #ffffff10', borderRadius: '8px' }}
                          itemStyle={{ fontSize: '10px' }}
                        />
                        <Line type="monotone" dataKey="cpu" stroke="#e11d48" strokeWidth={2} dot={false} />
                        <Line type="monotone" dataKey="ram" stroke="#00f5ff" strokeWidth={2} dot={false} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* System Details */}
                <div className="space-y-4">
                  <h3 className="text-xs font-bold text-white uppercase tracking-widest">System Properties</h3>
                  <div className="space-y-2">
                    {[
                      { icon: Laptop, label: 'Operating System', value: activeEndpoint.os },
                      { icon: Network, label: 'IP Address', value: activeEndpoint.ip },
                      { icon: HardDrive, label: 'Disk Usage', value: '242GB / 512GB' },
                      { icon: User, label: 'Logged User', value: activeEndpoint.user },
                      { icon: Clock, label: 'Uptime', value: '12d 4h 22m' },
                    ].map((item, i) => (
                      <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-white/[0.02] border border-white/5">
                        <div className="flex items-center gap-3">
                          <item.icon className="w-3 h-3 text-muted" />
                          <span className="text-[10px] font-bold text-muted uppercase">{item.label}</span>
                        </div>
                        <span className="text-[10px] font-mono text-white">{item.value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recent Alerts */}
                <div className="space-y-4">
                  <h3 className="text-xs font-bold text-white uppercase tracking-widest">Recent Security Events</h3>
                  <div className="space-y-2">
                    {[
                      { type: 'Suspicious Process', time: '2m ago', sev: 'Critical' },
                      { type: 'Unauthorized Login', time: '1h ago', sev: 'High' },
                      { type: 'Network Scan', time: '4h ago', sev: 'Medium' },
                    ].map((alert, i) => (
                      <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-white/[0.02] border border-white/5 group hover:bg-white/5 transition-colors">
                        <div className="flex items-center gap-3">
                          <ShieldAlert className={cn(
                            "w-3 h-3",
                            alert.sev === 'Critical' ? "text-primary" : "text-orange-500"
                          )} />
                          <div>
                            <div className="text-[10px] font-bold text-white">{alert.type}</div>
                            <div className="text-[8px] text-muted uppercase">{alert.time}</div>
                          </div>
                        </div>
                        <ChevronRight className="w-3 h-3 text-muted group-hover:text-white transition-colors" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Footer */}
              <div className="p-8 border-t border-white/5 bg-black/40 grid grid-cols-2 gap-4">
                <button 
                  onClick={() => isolateEndpoint(activeEndpoint.id)}
                  className={cn(
                    "flex items-center justify-center gap-2 py-3 border rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all",
                    activeEndpoint.security === 'Isolated' 
                      ? "bg-green-500/10 border-green-500/20 text-green-500 hover:bg-green-500/20"
                      : "bg-primary/10 border-primary/20 text-primary hover:bg-primary/20"
                  )}
                >
                  {activeEndpoint.security === 'Isolated' ? <Unlock className="w-3 h-3" /> : <Lock className="w-3 h-3" />}
                  {activeEndpoint.security === 'Isolated' ? 'Rejoin Network' : 'Isolate Host'}
                </button>
                <button className="flex items-center justify-center gap-2 py-3 bg-white/5 border border-white/10 text-white rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-white/10 transition-all">
                  <Terminal className="w-3 h-3" />
                  Live Shell
                </button>
                <button className="flex items-center justify-center gap-2 py-3 bg-white/5 border border-white/10 text-white rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-white/10 transition-all">
                  <RotateCcw className="w-3 h-3" />
                  Restart Agent
                </button>
                <button className="flex items-center justify-center gap-2 py-3 bg-white/5 border border-white/10 text-white rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-white/10 transition-all">
                  <Download className="w-3 h-3" />
                  Collect Logs
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Resource Usage Chart Rail */}
        <div className="h-48 border-t border-white/5 bg-black/40 p-6 shrink-0 z-20">
          <div className="flex justify-between items-center mb-4">
            <div className="text-[10px] font-bold text-muted uppercase tracking-widest">Fleet Resource Distribution</div>
            <div className="flex gap-4">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-primary" />
                <span className="text-[8px] font-bold text-muted uppercase">CPU Load</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-accent" />
                <span className="text-[8px] font-bold text-muted uppercase">RAM Usage</span>
              </div>
            </div>
          </div>
          <div className="h-24 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={resourceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                <XAxis dataKey="name" hide />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #ffffff10', borderRadius: '8px' }}
                  itemStyle={{ fontSize: '10px' }}
                />
                <Bar dataKey="cpu" fill="#e11d48" radius={[2, 2, 0, 0]} barSize={40}>
                  {resourceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.cpu > 80 ? '#e11d48' : '#e11d4880'} />
                  ))}
                </Bar>
                <Bar dataKey="ram" fill="#00f5ff" radius={[2, 2, 0, 0]} barSize={40}>
                   {resourceData.map((entry, index) => (
                    <Cell key={`cell-ram-${index}`} fill={entry.ram > 80 ? '#00f5ff' : '#00f5ff80'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </main>
    </div>
  );
}
