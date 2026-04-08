import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Terminal, Play, Pause, Settings, 
  Trash2, Plus, Zap, Clock, 
  Shield, CheckCircle2, AlertCircle,
  ChevronRight, Search, Filter,
  Code, FileCode, Layers, Activity,
  LayoutGrid, AlertTriangle, Globe,
  Target, Database, History, Save,
  X, Copy, ExternalLink, Cpu,
  HardDrive, Network, User, Lock,
  Share2
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '@/src/lib/utils';
import Sidebar from '../components/Sidebar';
import { useAppContext } from '../contexts/AppContext';

const playbooks = [
  { 
    id: 'PB-01', 
    name: 'Ransomware Containment', 
    trigger: 'High Severity Alert', 
    steps: 12, 
    lastRun: '2h ago', 
    status: 'Active',
    description: 'Automatically isolates hosts and kills suspicious processes when ransomware patterns are detected.'
  },
  { 
    id: 'PB-02', 
    name: 'Phishing Triage', 
    trigger: 'User Report', 
    steps: 8, 
    lastRun: '15m ago', 
    status: 'Active',
    description: 'Analyzes reported emails, extracts URLs/attachments, and cross-references with threat intel.'
  },
  { 
    id: 'PB-03', 
    name: 'Brute Force Blocking', 
    trigger: 'Auth Failure Threshold', 
    steps: 5, 
    lastRun: '1d ago', 
    status: 'Paused',
    description: 'Temporarily blocks source IPs after 10 failed login attempts within 5 minutes.'
  },
  { 
    id: 'PB-04', 
    name: 'Data Exfiltration Block', 
    trigger: 'Network Anomaly', 
    steps: 15, 
    lastRun: '4h ago', 
    status: 'Active',
    description: 'Monitors large outbound transfers and requires manual approval for non-standard destinations.'
  },
];

const recentExecutions = [
  { id: 'EXE-442', playbook: 'Ransomware Containment', target: 'WKST-882', time: '2h ago', result: 'Success', duration: '45s' },
  { id: 'EXE-441', playbook: 'Phishing Triage', target: 'user@domain.com', time: '15m ago', result: 'Success', duration: '12s' },
  { id: 'EXE-440', playbook: 'Brute Force Blocking', target: '192.168.1.44', time: '1d ago', result: 'Failed', duration: '5s' },
];

export default function Automation() {
  const { endpoints, incidents } = useAppContext();
  const [activeTab, setActiveTab] = React.useState<'playbooks' | 'editor' | 'history'>('playbooks');
  const [selectedPlaybook, setSelectedPlaybook] = React.useState<typeof playbooks[0] | null>(null);

  return (
    <div className="flex h-screen bg-background overflow-hidden font-sans">
      <Sidebar />

      {/* Main Content */}
      <main className="flex-grow flex flex-col overflow-hidden relative">
        {/* Header */}
        <header className="h-20 border-b border-white/5 flex items-center justify-between px-8 bg-black/20 shrink-0">
          <div className="flex items-center gap-4">
            <h1 className="text-2xl font-black tracking-tight uppercase">Automation</h1>
            <div className="h-6 w-px bg-white/10 mx-2" />
            <div className="flex gap-2">
              <span className="px-2 py-1 rounded bg-white/5 text-[10px] font-bold text-muted uppercase tracking-widest">Active Playbooks: 12</span>
              <span className="px-2 py-1 rounded bg-primary/10 text-[10px] font-bold text-primary uppercase tracking-widest">MTTR Reduction: 42%</span>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex bg-black/40 p-1 rounded-lg border border-white/5">
              {['playbooks', 'editor', 'history'].map((tab) => (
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
            <button 
              onClick={() => setActiveTab('editor')}
              className="px-4 py-2 bg-primary text-white text-xs font-black uppercase tracking-widest rounded-lg hover:neon-glow transition-all flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              New Playbook
            </button>
          </div>
        </header>

        <div className="flex-grow overflow-y-auto custom-scrollbar p-8">
          {activeTab === 'playbooks' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {playbooks.map((pb, i) => (
                <motion.div 
                  key={pb.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => setSelectedPlaybook(pb)}
                  className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-primary/30 transition-all group relative overflow-hidden cursor-pointer"
                >
                  <div className="absolute top-0 left-0 w-1 h-full bg-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                  
                  <div className="flex justify-between items-start mb-6">
                    <div className="p-3 rounded-xl bg-white/5 text-primary">
                      <Zap className="w-6 h-6" />
                    </div>
                    <div className={cn(
                      "px-2 py-1 rounded text-[8px] font-black uppercase tracking-widest",
                      pb.status === 'Active' ? "bg-green-500/20 text-green-500" : "bg-white/10 text-muted"
                    )}>
                      {pb.status}
                    </div>
                  </div>

                  <div className="space-y-1 mb-6">
                    <h3 className="text-lg font-black tracking-tight group-hover:text-primary transition-colors uppercase">{pb.name}</h3>
                    <p className="text-xs text-muted line-clamp-2">{pb.description}</p>
                  </div>

                  <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/5">
                    <div>
                      <p className="text-[8px] uppercase tracking-widest text-muted font-bold mb-1">Trigger</p>
                      <p className="text-[10px] font-black uppercase truncate">{pb.trigger}</p>
                    </div>
                    <div>
                      <p className="text-[8px] uppercase tracking-widest text-muted font-bold mb-1">Steps</p>
                      <p className="text-[10px] font-black uppercase">{pb.steps} Actions</p>
                    </div>
                    <div>
                      <p className="text-[8px] uppercase tracking-widest text-muted font-bold mb-1">Last Run</p>
                      <p className="text-[10px] font-black uppercase">{pb.lastRun}</p>
                    </div>
                  </div>

                  <div className="mt-6 flex gap-2">
                    <button className="flex-grow py-2 bg-white/5 border border-white/10 rounded-lg text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-all">View Details</button>
                    <button className="p-2 bg-white/5 border border-white/10 rounded-lg text-muted hover:text-white transition-all">
                      <Settings className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {activeTab === 'editor' && (
            <div className="flex-grow flex overflow-hidden h-[calc(100vh-12rem)]">
              {/* Step List */}
              <div className="w-80 border-r border-white/5 bg-black/20 flex flex-col shrink-0">
                <div className="p-6 border-b border-white/5">
                  <h3 className="text-xs font-black uppercase tracking-widest text-muted">Available Actions</h3>
                </div>
                <div className="flex-grow overflow-y-auto p-4 space-y-2 custom-scrollbar">
                  {[
                    { icon: Lock, label: 'Isolate Host', cat: 'Endpoint' },
                    { icon: Terminal, label: 'Kill Process', cat: 'Endpoint' },
                    { icon: Shield, label: 'Block IP', cat: 'Network' },
                    { icon: Globe, label: 'DNS Sinkhole', cat: 'Network' },
                    { icon: User, label: 'Disable User', cat: 'Identity' },
                    { icon: FileCode, label: 'Collect Artifacts', cat: 'Forensics' },
                    { icon: AlertTriangle, label: 'Create Incident', cat: 'System' },
                    { icon: Share2, label: 'Notify Slack', cat: 'Communication' },
                  ].map((action, i) => (
                    <div key={i} className="p-3 rounded-xl bg-white/5 border border-white/5 hover:border-primary/30 transition-all cursor-move group">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-black/40 text-muted group-hover:text-primary transition-colors">
                          <action.icon className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-[10px] font-black uppercase text-white">{action.label}</div>
                          <div className="text-[8px] font-bold text-muted uppercase">{action.cat}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Canvas Area */}
              <div className="flex-grow bg-black/40 relative overflow-hidden flex flex-col">
                <div className="p-6 border-b border-white/5 flex justify-between items-center bg-white/[0.02]">
                  <div className="flex items-center gap-4">
                    <div className="p-2 rounded-lg bg-primary/10 text-primary">
                      <Code className="w-4 h-4" />
                    </div>
                    <input 
                      type="text" 
                      defaultValue="New Security Playbook"
                      className="bg-transparent border-none text-sm font-black uppercase tracking-widest focus:outline-none text-white w-64"
                    />
                  </div>
                  <div className="flex gap-2">
                    <button className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-all flex items-center gap-2">
                      <Save className="w-3 h-3" />
                      Save Draft
                    </button>
                    <button className="px-4 py-2 bg-primary text-white rounded-lg text-[10px] font-black uppercase tracking-widest hover:neon-glow transition-all flex items-center gap-2">
                      <Play className="w-3 h-3" />
                      Publish
                    </button>
                  </div>
                </div>

                <div className="flex-grow p-12 flex flex-col items-center space-y-8 overflow-y-auto custom-scrollbar">
                  <div className="p-4 rounded-2xl bg-green-500/10 border border-green-500/20 flex items-center gap-4 w-96">
                    <div className="p-2 rounded-lg bg-green-500 text-white">
                      <Zap className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-[10px] font-black uppercase text-white">Trigger: High Severity Alert</div>
                      <div className="text-[8px] font-bold text-muted uppercase">Condition: Severity == 'Critical'</div>
                    </div>
                  </div>

                  <div className="w-px h-8 bg-white/10" />

                  <div className="p-6 rounded-2xl bg-white/5 border border-white/10 w-96 relative group">
                    <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-primary flex items-center justify-center text-[10px] font-black">1</div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <Lock className="w-4 h-4 text-primary" />
                        <span className="text-[10px] font-black uppercase">Isolate Host</span>
                      </div>
                      <button className="p-1 text-muted hover:text-red-500 transition-colors">
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                    <div className="space-y-3">
                      <div className="p-2 rounded bg-black/40 border border-white/5">
                        <div className="text-[8px] font-bold text-muted uppercase mb-1">Target</div>
                        <div className="text-[10px] font-mono text-white">{"{{alert.source_host}}"}</div>
                      </div>
                    </div>
                  </div>

                  <div className="w-px h-8 bg-white/10" />

                  <button className="p-3 rounded-full bg-white/5 border border-dashed border-white/20 text-muted hover:text-primary hover:border-primary/30 transition-all">
                    <Plus className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'history' && (
            <div className="bg-black/40 border border-white/5 rounded-2xl overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/5 bg-white/[0.02]">
                    <th className="p-4 text-[10px] font-black uppercase tracking-widest text-muted">Execution ID</th>
                    <th className="p-4 text-[10px] font-black uppercase tracking-widest text-muted">Playbook</th>
                    <th className="p-4 text-[10px] font-black uppercase tracking-widest text-muted">Target</th>
                    <th className="p-4 text-[10px] font-black uppercase tracking-widest text-muted">Time</th>
                    <th className="p-4 text-[10px] font-black uppercase tracking-widest text-muted">Duration</th>
                    <th className="p-4 text-[10px] font-black uppercase tracking-widest text-muted">Result</th>
                    <th className="p-4 w-12"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {recentExecutions.map((exe) => (
                    <tr key={exe.id} className="group hover:bg-white/[0.02] transition-colors">
                      <td className="p-4 text-[10px] font-mono text-muted">{exe.id}</td>
                      <td className="p-4 text-xs font-bold uppercase">{exe.playbook}</td>
                      <td className="p-4 text-xs font-mono text-accent">{exe.target}</td>
                      <td className="p-4 text-xs text-muted">{exe.time}</td>
                      <td className="p-4 text-xs text-muted">{exe.duration}</td>
                      <td className="p-4">
                        <span className={cn(
                          "px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-widest",
                          exe.result === 'Success' ? "bg-green-500/20 text-green-500" : "bg-danger/20 text-danger"
                        )}>
                          {exe.result}
                        </span>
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
          )}
        </div>

        {/* Bottom Stats Rail */}
        <div className="h-12 border-t border-white/5 bg-black/40 flex items-center px-8 justify-between shrink-0">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <Activity className="w-3 h-3 text-primary" />
              <span className="text-[10px] font-black text-muted uppercase tracking-widest">System Load: 12%</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-3 h-3 text-green-500" />
              <span className="text-[10px] font-black text-muted uppercase tracking-widest">Worker Nodes: 4/4 Active</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-[10px] text-muted uppercase font-black tracking-widest">Last Sync:</span>
            <span className="text-[10px] font-black text-white uppercase tracking-widest">Just Now</span>
          </div>
        </div>
      </main>

      {/* Playbook Detail Drawer */}
      <AnimatePresence>
        {selectedPlaybook && (
          <motion.div 
            initial={{ x: 450 }}
            animate={{ x: 0 }}
            exit={{ x: 450 }}
            className="absolute top-0 right-0 w-[450px] h-full bg-black/90 backdrop-blur-2xl border-l border-white/10 z-50 flex flex-col shadow-2xl"
          >
            <div className="p-8 border-b border-white/5 flex justify-between items-start">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-2xl bg-primary/10 text-primary">
                  <Zap className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-2xl font-black uppercase tracking-tight">{selectedPlaybook.name}</h2>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono text-muted uppercase tracking-widest">{selectedPlaybook.id}</span>
                    <div className="w-1 h-1 rounded-full bg-white/20" />
                    <span className="text-[10px] font-bold text-accent uppercase tracking-widest">{selectedPlaybook.trigger}</span>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => setSelectedPlaybook(null)}
                className="p-2 hover:bg-white/5 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-muted" />
              </button>
            </div>

            <div className="flex-grow overflow-y-auto p-8 space-y-8 custom-scrollbar">
              <div className="space-y-4">
                <h3 className="text-xs font-bold text-white uppercase tracking-widest">Description</h3>
                <p className="text-sm text-muted leading-relaxed">{selectedPlaybook.description}</p>
              </div>

              <div className="space-y-4">
                <h3 className="text-xs font-bold text-white uppercase tracking-widest">Workflow Steps</h3>
                <div className="space-y-3">
                  {[
                    { label: 'Identify Source Host', type: 'Input' },
                    { label: 'Check Host Criticality', type: 'Condition' },
                    { label: 'Isolate Endpoint', type: 'Action' },
                    { label: 'Notify Security Team', type: 'Action' },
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
                Run Now
              </button>
              <button className="flex items-center justify-center gap-2 py-3 bg-white/5 border border-white/10 text-white rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-white/10 transition-all">
                <Settings className="w-3 h-3" />
                Configure
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
