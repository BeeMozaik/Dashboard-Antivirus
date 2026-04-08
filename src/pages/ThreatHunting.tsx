import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Target, Search, Filter, Terminal, 
  Shield, Activity, Globe, Database,
  LayoutGrid, AlertTriangle, ChevronRight,
  Zap, Crosshair, Bug, Eye,
  Lock, Network, Cpu, HardDrive,
  RefreshCw, Download, MoreVertical,
  Play, Save, X, ExternalLink,
  Layers, FileText, Info, AlertCircle,
  CheckCircle2, Radar, Fingerprint,
  Share2, Bookmark, Plus
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '@/src/lib/utils';
import Sidebar from '../components/Sidebar';
import { useAppContext } from '../contexts/AppContext';

const huntingHypotheses = [
  { 
    id: 'HYP-01', 
    title: 'Lateral Movement via SMB', 
    severity: 'High', 
    status: 'In Progress',
    description: 'Detecting unusual SMB traffic patterns between workstations that might indicate lateral movement.',
    tags: ['Network', 'Lateral Movement', 'SMB']
  },
  { 
    id: 'HYP-02', 
    title: 'Stale Admin Account Usage', 
    severity: 'Medium', 
    status: 'Completed',
    description: 'Identifying logins from administrative accounts that have been inactive for more than 90 days.',
    tags: ['Identity', 'Privilege Abuse']
  },
  { 
    id: 'HYP-03', 
    title: 'DNS Tunneling Detection', 
    severity: 'Critical', 
    status: 'New',
    description: 'Searching for high-volume DNS requests to non-standard domains indicating potential C2 communication.',
    tags: ['Network', 'C2', 'Exfiltration']
  },
  { 
    id: 'HYP-04', 
    title: 'Living off the Land (LotL)', 
    severity: 'High', 
    status: 'In Progress',
    description: 'Monitoring for suspicious use of native tools like PowerShell, WMI, and Certutil.',
    tags: ['Endpoint', 'PowerShell', 'WMI']
  },
];

const threatIntel = [
  { id: 'IOC-882', type: 'IP', value: '185.244.25.12', source: 'AlienVault', confidence: 'High', date: '2h ago' },
  { id: 'IOC-881', type: 'Domain', value: 'update-service.cc', source: 'CrowdStrike', confidence: 'Critical', date: '5h ago' },
  { id: 'IOC-880', type: 'Hash', value: 'e3b0c44298fc1c149afbf4c8996fb924', source: 'VirusTotal', confidence: 'Medium', date: '1d ago' },
];

export default function ThreatHunting() {
  const { endpoints, incidents } = useAppContext();
  const [activeTab, setActiveTab] = React.useState<'hypotheses' | 'lab' | 'intel'>('hypotheses');
  const [selectedHypothesis, setSelectedHypothesis] = React.useState<typeof huntingHypotheses[0] | null>(null);

  return (
    <div className="flex h-screen bg-background overflow-hidden font-sans">
      <Sidebar />

      {/* Main Content */}
      <main className="flex-grow flex flex-col overflow-hidden relative">
        {/* Header */}
        <header className="h-20 border-b border-white/5 flex items-center justify-between px-8 bg-black/20 shrink-0">
          <div className="flex items-center gap-4">
            <h1 className="text-2xl font-black tracking-tight uppercase">Threat Hunting</h1>
            <div className="h-6 w-px bg-white/10 mx-2" />
            <div className="flex gap-2">
              <span className="px-2 py-1 rounded bg-white/5 text-[10px] font-bold text-muted uppercase tracking-widest">Active Hunts: 8</span>
              <span className="px-2 py-1 rounded bg-primary/10 text-[10px] font-bold text-primary uppercase tracking-widest">Findings: 12 (MTD)</span>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex bg-black/40 p-1 rounded-lg border border-white/5">
              {['hypotheses', 'lab', 'intel'].map((tab) => (
                <button 
                  key={tab}
                  onClick={() => setActiveTab(tab as any)}
                  className={cn(
                    "px-4 py-1.5 rounded text-[10px] font-black uppercase tracking-widest transition-all",
                    activeTab === tab ? "bg-primary text-white shadow-lg shadow-primary/20" : "text-muted hover:text-white"
                  )}
                >
                  {tab}
                </button>
              ))}
            </div>
            <div className="h-6 w-px bg-white/10 mx-2" />
            <button className="px-4 py-2 bg-primary text-white text-xs font-black uppercase tracking-widest rounded-lg hover:neon-glow transition-all flex items-center gap-2">
              <Plus className="w-4 h-4" />
              New Hypothesis
            </button>
          </div>
        </header>

        <div className="flex-grow overflow-y-auto custom-scrollbar p-8">
          {activeTab === 'hypotheses' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {huntingHypotheses.map((hyp, i) => (
                <motion.div 
                  key={hyp.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => setSelectedHypothesis(hyp)}
                  className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-primary/30 transition-all group relative overflow-hidden cursor-pointer"
                >
                  <div className="absolute top-0 left-0 w-1 h-full bg-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                  
                  <div className="flex justify-between items-start mb-6">
                    <div className={cn(
                      "p-3 rounded-xl",
                      hyp.severity === 'Critical' ? "bg-danger/10 text-danger" : "bg-accent/10 text-accent"
                    )}>
                      <Radar className="w-6 h-6" />
                    </div>
                    <div className={cn(
                      "px-2 py-1 rounded text-[8px] font-black uppercase tracking-widest",
                      hyp.status === 'In Progress' ? "bg-blue-500/20 text-blue-500" : 
                      hyp.status === 'Completed' ? "bg-green-500/20 text-green-500" : "bg-white/10 text-muted"
                    )}>
                      {hyp.status}
                    </div>
                  </div>

                  <div className="space-y-1 mb-6">
                    <h3 className="text-lg font-black tracking-tight group-hover:text-primary transition-colors uppercase">{hyp.title}</h3>
                    <p className="text-xs text-muted line-clamp-2">{hyp.description}</p>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {hyp.tags.map((tag, j) => (
                      <span key={j} className="px-2 py-0.5 rounded bg-white/5 text-[8px] font-bold text-muted uppercase tracking-widest">{tag}</span>
                    ))}
                  </div>

                  <div className="mt-6 flex gap-2">
                    <button className="flex-grow py-2 bg-white/5 border border-white/10 rounded-lg text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-all">Launch Hunt</button>
                    <button className="p-2 bg-white/5 border border-white/10 rounded-lg text-muted hover:text-white transition-all">
                      <Bookmark className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {activeTab === 'lab' && (
            <div className="flex flex-col h-[calc(100vh-12rem)] border border-white/5 rounded-2xl overflow-hidden bg-black/40">
              <div className="p-4 border-b border-white/5 bg-white/[0.02] flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="p-2 rounded-lg bg-primary/10 text-primary">
                    <Terminal className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-black uppercase tracking-widest">Advanced Query Lab</span>
                </div>
                <div className="flex gap-2">
                  <button className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-[10px] font-bold uppercase tracking-widest hover:bg-white/10 transition-all flex items-center gap-2">
                    <Save className="w-3 h-3" /> Save Query
                  </button>
                  <button className="px-3 py-1.5 bg-primary text-white rounded-lg text-[10px] font-bold uppercase tracking-widest hover:neon-glow transition-all flex items-center gap-2">
                    <Play className="w-3 h-3" /> Run Query
                  </button>
                </div>
              </div>
              <div className="flex-grow flex">
                <div className="w-64 border-r border-white/5 p-4 space-y-4">
                  <h4 className="text-[10px] font-black uppercase tracking-widest text-muted">Schema Explorer</h4>
                  <div className="space-y-2">
                    {['Endpoints', 'NetworkLogs', 'AuthEvents', 'ProcessTree', 'FileSystem'].map((table) => (
                      <div key={table} className="flex items-center justify-between p-2 rounded hover:bg-white/5 cursor-pointer group">
                        <span className="text-[10px] font-bold text-muted group-hover:text-white transition-colors">{table}</span>
                        <ChevronRight className="w-3 h-3 text-muted" />
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex-grow p-6 font-mono text-sm">
                  <div className="text-primary mb-2">SELECT</div>
                  <div className="pl-8 text-white mb-2">timestamp, source_ip, destination_ip, bytes_sent</div>
                  <div className="text-primary mb-2">FROM</div>
                  <div className="pl-8 text-white mb-2">NetworkLogs</div>
                  <div className="text-primary mb-2">WHERE</div>
                  <div className="pl-8 text-white mb-2">bytes_sent &gt; 100000000</div>
                  <div className="text-primary mb-2">ORDER BY</div>
                  <div className="pl-8 text-white">timestamp DESC</div>
                  <motion.div 
                    animate={{ opacity: [0.2, 1, 0.2] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="w-2 h-5 bg-primary inline-block ml-1 align-middle"
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'intel' && (
            <div className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5">
                  <div className="flex items-center gap-3 mb-4">
                    <Globe className="w-5 h-5 text-primary" />
                    <h4 className="text-xs font-black uppercase tracking-widest">Global Threat Level</h4>
                  </div>
                  <div className="text-3xl font-black text-danger uppercase">Elevated</div>
                  <p className="text-[10px] text-muted mt-2 uppercase tracking-widest">Increased activity from APT-28</p>
                </div>
                <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5">
                  <div className="flex items-center gap-3 mb-4">
                    <Fingerprint className="w-5 h-5 text-accent" />
                    <h4 className="text-xs font-black uppercase tracking-widest">New Signatures</h4>
                  </div>
                  <div className="text-3xl font-black text-white uppercase">1,442</div>
                  <p className="text-[10px] text-muted mt-2 uppercase tracking-widest">Updated 12m ago</p>
                </div>
                <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5">
                  <div className="flex items-center gap-3 mb-4">
                    <Share2 className="w-5 h-5 text-green-500" />
                    <h4 className="text-xs font-black uppercase tracking-widest">Intel Feeds</h4>
                  </div>
                  <div className="text-3xl font-black text-white uppercase">12 Active</div>
                  <p className="text-[10px] text-muted mt-2 uppercase tracking-widest">All systems operational</p>
                </div>
              </div>

              <div className="bg-black/40 border border-white/5 rounded-2xl overflow-hidden">
                <div className="p-4 border-b border-white/5 bg-white/[0.02] flex items-center justify-between">
                  <h4 className="text-xs font-black uppercase tracking-widest">Recent Indicators of Compromise (IoCs)</h4>
                  <button className="text-[10px] font-bold text-primary uppercase tracking-widest hover:underline">Refresh Feed</button>
                </div>
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-white/5">
                      <th className="p-4 text-[10px] font-black uppercase tracking-widest text-muted">Indicator ID</th>
                      <th className="p-4 text-[10px] font-black uppercase tracking-widest text-muted">Type</th>
                      <th className="p-4 text-[10px] font-black uppercase tracking-widest text-muted">Value</th>
                      <th className="p-4 text-[10px] font-black uppercase tracking-widest text-muted">Source</th>
                      <th className="p-4 text-[10px] font-black uppercase tracking-widest text-muted">Confidence</th>
                      <th className="p-4 text-[10px] font-black uppercase tracking-widest text-muted">Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {threatIntel.map((ioc) => (
                      <tr key={ioc.id} className="hover:bg-white/[0.02] transition-colors">
                        <td className="p-4 text-[10px] font-mono text-muted">{ioc.id}</td>
                        <td className="p-4 text-xs font-bold uppercase">{ioc.type}</td>
                        <td className="p-4 text-xs font-mono text-accent">{ioc.value}</td>
                        <td className="p-4 text-xs text-muted">{ioc.source}</td>
                        <td className="p-4">
                          <span className={cn(
                            "px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-widest",
                            ioc.confidence === 'High' || ioc.confidence === 'Critical' ? "bg-danger/20 text-danger" : "bg-white/10 text-muted"
                          )}>
                            {ioc.confidence}
                          </span>
                        </td>
                        <td className="p-4 text-xs text-muted">{ioc.date}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Stats Rail */}
        <div className="h-12 border-t border-white/5 bg-black/40 flex items-center px-8 justify-between shrink-0">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <Crosshair className="w-3 h-3 text-primary" />
              <span className="text-[10px] font-black text-muted uppercase tracking-widest">Detection Coverage: 88%</span>
            </div>
            <div className="flex items-center gap-2">
              <Bug className="w-3 h-3 text-accent" />
              <span className="text-[10px] font-black text-muted uppercase tracking-widest">Known Vulnerabilities: 12</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-[10px] text-muted uppercase font-black tracking-widest">Engine Status:</span>
            <span className="flex items-center gap-1.5 text-[10px] font-black text-green-500 uppercase tracking-widest">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
              Operational
            </span>
          </div>
        </div>
      </main>

      {/* Hypothesis Detail Drawer */}
      <AnimatePresence>
        {selectedHypothesis && (
          <motion.div 
            initial={{ x: 450 }}
            animate={{ x: 0 }}
            exit={{ x: 450 }}
            className="absolute top-0 right-0 w-[450px] h-full bg-black/90 backdrop-blur-2xl border-l border-white/10 z-50 flex flex-col shadow-2xl"
          >
            <div className="p-8 border-b border-white/5 flex justify-between items-start">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-2xl bg-primary/10 text-primary">
                  <Radar className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-2xl font-black uppercase tracking-tight">{selectedHypothesis.title}</h2>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono text-muted uppercase tracking-widest">{selectedHypothesis.id}</span>
                    <div className="w-1 h-1 rounded-full bg-white/20" />
                    <span className="text-[10px] font-bold text-accent uppercase tracking-widest">{selectedHypothesis.severity} Severity</span>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => setSelectedHypothesis(null)}
                className="p-2 hover:bg-white/5 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-muted" />
              </button>
            </div>

            <div className="flex-grow overflow-y-auto p-8 space-y-8 custom-scrollbar">
              <div className="space-y-4">
                <h3 className="text-xs font-bold text-white uppercase tracking-widest">Hypothesis Description</h3>
                <p className="text-sm text-muted leading-relaxed">{selectedHypothesis.description}</p>
              </div>

              <div className="space-y-4">
                <h3 className="text-xs font-bold text-white uppercase tracking-widest">Hunt Methodology</h3>
                <div className="space-y-3">
                  {[
                    { label: 'Baseline normal SMB traffic', type: 'Analysis' },
                    { label: 'Identify outliers in connection volume', type: 'Query' },
                    { label: 'Cross-reference with known admin activity', type: 'Correlation' },
                    { label: 'Validate suspicious nodes', type: 'Action' },
                  ].map((step, i) => (
                    <div key={i} className="flex items-center gap-4 p-4 rounded-xl bg-white/[0.02] border border-white/5">
                      <div className="w-6 h-6 rounded-full bg-white/5 flex items-center justify-center text-[10px] font-black text-muted">{i + 1}</div>
                      <div className="flex-grow">
                        <div className="text-[10px] font-black uppercase text-white">{step.label}</div>
                        <div className="text-[8px] font-bold text-muted uppercase">{step.type}</div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-muted" />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-8 border-t border-white/5 bg-black/40 grid grid-cols-2 gap-4">
              <button className="flex items-center justify-center gap-2 py-3 bg-primary/10 border border-primary/20 text-primary rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-primary/20 transition-all">
                <Play className="w-3 h-3" />
                Start Hunt
              </button>
              <button className="flex items-center justify-center gap-2 py-3 bg-white/5 border border-white/10 text-white rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-white/10 transition-all">
                <Save className="w-3 h-3" />
                Save Hypo
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
