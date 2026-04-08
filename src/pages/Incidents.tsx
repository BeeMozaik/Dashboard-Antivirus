import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Shield, AlertTriangle, Search, Filter, 
  ChevronDown, MoreVertical, Download, 
  Plus, CheckCircle2, Clock, User,
  ArrowUpDown, LayoutGrid, List,
  ExternalLink, Trash2, UserPlus,
  RefreshCw, Target, Activity, Globe, Database,
  Terminal, X, MessageSquare, FileText,
  History, Share2, ShieldAlert, Zap,
  ChevronRight, Eye, MoreHorizontal
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '@/src/lib/utils';
import Sidebar from '../components/Sidebar';
import { useAppContext } from '../contexts/AppContext';

export default function Incidents() {
  const { incidents, resolveIncident } = useAppContext();
  const [filter, setFilter] = React.useState<'All' | 'Critical' | 'High' | 'Medium'>('All');
  const [search, setSearch] = React.useState('');
  const [selectedIncidents, setSelectedIncidents] = React.useState<string[]>([]);
  const [viewedIncident, setViewedIncident] = React.useState<typeof incidents[0] | null>(null);

  const toggleSelect = (id: string) => {
    setSelectedIncidents(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const toggleSelectAll = () => {
    setSelectedIncidents(prev => 
      prev.length === filteredIncidents.length ? [] : filteredIncidents.map(i => i.id)
    );
  };

  const filteredIncidents = incidents.filter(inc => {
    const matchesFilter = filter === 'All' || inc.severity === filter;
    const matchesSearch = inc.title.toLowerCase().includes(search.toLowerCase()) || 
                         inc.target.toLowerCase().includes(search.toLowerCase()) ||
                         inc.id.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="flex h-screen bg-background overflow-hidden font-sans">
      <Sidebar />

      {/* Main Content */}
      <main className="flex-grow flex flex-col overflow-hidden relative">
        {/* Header */}
        <header className="h-20 border-b border-white/5 flex items-center justify-between px-8 bg-black/20 shrink-0">
          <div className="flex items-center gap-4">
            <h1 className="text-2xl font-black tracking-tight uppercase">Incidents</h1>
            <div className="h-6 w-px bg-white/10 mx-2" />
            <div className="flex gap-2">
              <span className="px-2 py-1 rounded bg-white/5 text-[10px] font-bold text-muted uppercase tracking-widest">Active: {incidents.filter(i => i.status !== 'Resolved').length}</span>
              <span className="px-2 py-1 rounded bg-danger/10 text-[10px] font-bold text-danger uppercase tracking-widest">Critical: {incidents.filter(i => i.severity === 'Critical').length}</span>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
              <input 
                type="text" 
                placeholder="Search incidents..." 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="bg-white/5 border border-white/10 rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-primary transition-colors w-64"
              />
            </div>
            <button className="px-4 py-2 bg-primary text-white text-xs font-black uppercase tracking-widest rounded-lg hover:neon-glow transition-all flex items-center gap-2 shadow-lg shadow-primary/20">
              <Plus className="w-4 h-4" />
              Create Incident
            </button>
          </div>
        </header>

        {/* Filters Bar */}
        <div className="px-8 py-4 border-b border-white/5 bg-white/[0.02] flex items-center justify-between shrink-0">
          <div className="flex items-center gap-4">
            <div className="flex bg-black/40 p-1 rounded-lg border border-white/5">
              {['All', 'Critical', 'High', 'Medium'].map((f) => (
                <button 
                  key={f}
                  onClick={() => setFilter(f as any)}
                  className={cn(
                    "px-3 py-1 rounded text-[10px] font-bold uppercase transition-all",
                    filter === f ? "bg-primary text-white" : "text-muted hover:text-white"
                  )}
                >{f}</button>
              ))}
            </div>
            <div className="h-4 w-px bg-white/10" />
            <button className="flex items-center gap-2 text-[10px] font-bold text-muted uppercase hover:text-white transition-colors">
              <Filter className="w-3 h-3" />
              Advanced Filters
            </button>
          </div>
          
          <div className="flex items-center gap-4">
            <AnimatePresence>
              {selectedIncidents.length > 0 && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="flex items-center gap-3"
                >
                  <span className="text-xs font-bold text-primary">{selectedIncidents.length} Selected</span>
                  <div className="h-4 w-px bg-white/10 mx-1" />
                  <button className="p-2 text-muted hover:text-white border border-white/5 rounded-lg hover:bg-white/5 transition-colors" title="Assign">
                    <UserPlus className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => { selectedIncidents.forEach(id => resolveIncident(id)); setSelectedIncidents([]); }}
                    className="p-2 text-muted hover:text-white border border-white/5 rounded-lg hover:bg-white/5 transition-colors" 
                    title="Resolve"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
            <button className="p-2 text-muted hover:text-white transition-colors"><ArrowUpDown className="w-4 h-4" /></button>
            <button className="p-2 text-muted hover:text-white transition-colors"><Download className="w-4 h-4" /></button>
          </div>
        </div>

        {/* Incidents Table */}
        <div className="flex-grow overflow-auto custom-scrollbar">
          <table className="w-full text-left border-collapse">
            <thead className="sticky top-0 z-10 bg-black/80 backdrop-blur-md border-b border-white/10">
              <tr>
                <th className="p-4 w-12 text-center">
                  <input 
                    type="checkbox" 
                    checked={selectedIncidents.length === filteredIncidents.length && filteredIncidents.length > 0}
                    onChange={toggleSelectAll}
                    className="w-4 h-4 rounded border-white/10 bg-white/5 text-primary focus:ring-primary"
                  />
                </th>
                <th className="p-4 text-[10px] font-black uppercase tracking-widest text-muted">Incident ID</th>
                <th className="p-4 text-[10px] font-black uppercase tracking-widest text-muted">Title</th>
                <th className="p-4 text-[10px] font-black uppercase tracking-widest text-muted">Severity</th>
                <th className="p-4 text-[10px] font-black uppercase tracking-widest text-muted">Status</th>
                <th className="p-4 text-[10px] font-black uppercase tracking-widest text-muted">Target Asset</th>
                <th className="p-4 text-[10px] font-black uppercase tracking-widest text-muted">Time</th>
                <th className="p-4 text-[10px] font-black uppercase tracking-widest text-muted text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredIncidents.map((incident, i) => (
                <motion.tr 
                  key={incident.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.05 }}
                  className={cn(
                    "hover:bg-white/[0.02] transition-colors group cursor-pointer",
                    selectedIncidents.includes(incident.id) && "bg-primary/5",
                    viewedIncident?.id === incident.id && "bg-white/[0.05]"
                  )}
                  onClick={() => setViewedIncident(incident)}
                >
                  <td className="p-4 text-center" onClick={(e) => e.stopPropagation()}>
                    <input 
                      type="checkbox" 
                      checked={selectedIncidents.includes(incident.id)}
                      onChange={() => toggleSelect(incident.id)}
                      className="w-4 h-4 rounded border-white/10 bg-white/5 text-primary focus:ring-primary"
                    />
                  </td>
                  <td className="p-4 text-xs font-mono text-muted">{incident.id}</td>
                  <td className="p-4">
                    <div className="flex flex-col">
                      <span className="text-sm font-black uppercase tracking-tight group-hover:text-primary transition-colors">{incident.title}</span>
                      <span className="text-[10px] text-muted uppercase font-bold tracking-widest">{incident.type}</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className={cn(
                      "px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-widest",
                      incident.severity === 'Critical' ? "bg-danger/20 text-danger" : 
                      incident.severity === 'High' ? "bg-orange-500/20 text-orange-500" : 
                      incident.severity === 'Medium' ? "bg-yellow-500/20 text-yellow-500" : "bg-green-500/20 text-green-500"
                    )}>
                      {incident.severity}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className={cn(
                      "flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest",
                      incident.status === 'Investigating' || incident.status === 'New' ? "text-danger" : 
                      incident.status === 'Resolved' ? "text-green-500" : "text-muted"
                    )}>
                      <div className={cn("w-1.5 h-1.5 rounded-full", 
                        incident.status === 'Investigating' || incident.status === 'New' ? "bg-danger animate-pulse" : 
                        incident.status === 'Resolved' ? "bg-green-500" : "bg-muted"
                      )} />
                      {incident.status}
                    </span>
                  </td>
                  <td className="p-4 text-xs font-mono text-muted uppercase">{incident.target}</td>
                  <td className="p-4 text-xs text-muted font-bold">{incident.time}</td>
                  <td className="p-4 text-right" onClick={(e) => e.stopPropagation()}>
                    <div className="flex gap-2 justify-end opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-1.5 bg-white/5 rounded-lg hover:bg-primary/20 hover:text-primary transition-all">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="p-1.5 bg-white/5 rounded-lg hover:bg-white/10 transition-all">
                        <MoreHorizontal className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="p-4 border-t border-white/5 bg-black/20 flex items-center justify-between shrink-0">
          <div className="text-[10px] font-black text-muted uppercase tracking-widest">
            Showing <span className="text-white">1-{filteredIncidents.length}</span> of <span className="text-white">{filteredIncidents.length}</span> records
          </div>
          <div className="flex gap-2">
            <button className="px-4 py-1.5 bg-white/5 border border-white/10 rounded-lg text-[10px] font-black uppercase tracking-widest disabled:opacity-50" disabled>Previous</button>
            <button className="px-4 py-1.5 bg-white/5 border border-white/10 rounded-lg text-[10px] font-black uppercase tracking-widest disabled:opacity-50" disabled>Next</button>
          </div>
        </div>

        {/* Incident Detail Drawer */}
        <AnimatePresence>
          {viewedIncident && (
            <motion.div 
              initial={{ x: 500 }}
              animate={{ x: 0 }}
              exit={{ x: 500 }}
              className="absolute top-0 right-0 w-[500px] h-full bg-black/90 backdrop-blur-2xl border-l border-white/10 z-50 flex flex-col shadow-2xl"
            >
              <div className="p-8 border-b border-white/5 flex justify-between items-start">
                <div className="flex items-center gap-4">
                  <div className={cn(
                    "p-3 rounded-2xl",
                    viewedIncident.severity === 'Critical' ? "bg-danger/10 text-danger" : "bg-accent/10 text-accent"
                  )}>
                    <ShieldAlert className="w-6 h-6" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-black uppercase tracking-tight">{viewedIncident.title}</h2>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono text-muted uppercase tracking-widest">{viewedIncident.id}</span>
                      <div className="w-1 h-1 rounded-full bg-white/20" />
                      <span className="text-[10px] font-bold text-danger uppercase tracking-widest">{viewedIncident.status}</span>
                    </div>
                  </div>
                </div>
                <button 
                  onClick={() => setViewedIncident(null)}
                  className="p-2 hover:bg-white/5 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5 text-muted" />
                </button>
              </div>

              <div className="flex-grow overflow-y-auto p-8 space-y-8 custom-scrollbar">
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
                    <div className="text-[8px] font-black text-muted uppercase tracking-widest mb-1">Target Asset</div>
                    <div className="text-xs font-black text-white uppercase">{viewedIncident.target}</div>
                  </div>
                  <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
                    <div className="text-[8px] font-black text-muted uppercase tracking-widest mb-1">Assigned To</div>
                    <div className="text-xs font-black text-white uppercase">{viewedIncident.analyst}</div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-xs font-black text-white uppercase tracking-widest flex items-center gap-2">
                    <History className="w-4 h-4 text-primary" />
                    Incident Timeline
                  </h3>
                  <div className="space-y-4 relative before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-px before:bg-white/5">
                    {[
                      { time: '03:22:41', event: 'Initial alert triggered by EDR', type: 'System' },
                      { time: '03:25:12', event: 'Automated isolation playbook started', type: 'Automation' },
                      { time: '03:26:05', event: 'Incident assigned to Security Analyst', type: 'User' },
                      { time: '03:30:00', event: 'Manual investigation in progress', type: 'User' },
                    ].map((step, i) => (
                      <div key={i} className="relative pl-8">
                        <div className="absolute left-0 top-1.5 w-5 h-5 rounded-full bg-black border border-white/10 flex items-center justify-center">
                          <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                        </div>
                        <div className="text-[10px] font-black text-white uppercase tracking-tight">{step.event}</div>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-[8px] font-mono text-muted">{step.time}</span>
                          <span className="text-[8px] font-bold text-primary uppercase tracking-widest">{step.type}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-xs font-black text-white uppercase tracking-widest flex items-center gap-2">
                    <FileText className="w-4 h-4 text-accent" />
                    Evidence & Artifacts
                  </h3>
                  <div className="grid grid-cols-1 gap-2">
                    {[
                      { name: 'process_dump.bin', size: '12.4 MB', type: 'Binary' },
                      { name: 'network_capture.pcap', size: '45.2 MB', type: 'Network' },
                      { name: 'memory_strings.txt', size: '1.2 MB', type: 'Text' },
                    ].map((file, i) => (
                      <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-white/[0.02] border border-white/5 hover:bg-white/5 transition-colors cursor-pointer group">
                        <div className="flex items-center gap-3">
                          <FileText className="w-4 h-4 text-muted group-hover:text-accent transition-colors" />
                          <div>
                            <div className="text-[10px] font-black text-white uppercase tracking-tight">{file.name}</div>
                            <div className="text-[8px] font-bold text-muted uppercase">{file.size} • {file.type}</div>
                          </div>
                        </div>
                        <Download className="w-4 h-4 text-muted" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-8 border-t border-white/5 bg-black/40 grid grid-cols-2 gap-4">
                <button className="flex items-center justify-center gap-2 py-3 bg-primary text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:neon-glow transition-all">
                  <CheckCircle2 className="w-4 h-4" />
                  Resolve
                </button>
                <button className="flex items-center justify-center gap-2 py-3 bg-white/5 border border-white/10 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-all">
                  <Share2 className="w-4 h-4" />
                  Escalate
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
