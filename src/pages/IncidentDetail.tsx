import React from 'react';
import { motion } from 'motion/react';
import { 
  Shield, AlertTriangle, Clock, User, 
  ChevronLeft, Share2, MoreHorizontal,
  Target, Zap, Lock, Terminal, FileText,
  Network, Cpu, CheckCircle2, XCircle,
  ArrowRight, ExternalLink, Download,
  MessageSquare, History, Search, Filter, Radar,
  Activity, Globe, Database
} from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { cn } from '@/src/lib/utils';

export default function IncidentDetail() {
  const { id } = useParams();
  
  // Mock data for the incident
  const incident = {
    id: id || 'INC-2026-8842',
    title: 'Ransomware Heuristic: Possible WannaCry Variant',
    severity: 'Critical',
    status: 'Investigating',
    analyst: 'Hari Prasetyo',
    detectedAt: '2026-04-08 03:22:41 UTC',
    updatedAt: '2 mins ago',
    description: 'Heuristic engine detected a process attempting to encrypt multiple files in the /Users/Shared directory. The process behavior matches known ransomware patterns including shadow copy deletion attempts.',
    mitre: ['T1486 - Data Encrypted for Impact', 'T1490 - Inhibit System Recovery'],
    endpoints: [
      { name: 'SRV-PROD-01', ip: '10.0.4.12', os: 'Windows Server 2022', status: 'Isolated' }
    ],
    artifacts: [
      { type: 'Process', value: 'svchost_update.exe', risk: 'High' },
      { type: 'SHA-256', value: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855', risk: 'High' },
      { type: 'IP Address', value: '185.220.101.44', risk: 'Medium' }
    ],
    timeline: [
      { time: '03:22:41', event: 'Initial detection by Behavioral AI engine', type: 'system' },
      { time: '03:22:42', event: 'Automated host isolation triggered', type: 'action' },
      { time: '03:22:45', event: 'Process svchost_update.exe suspended', type: 'action' },
      { time: '03:25:10', event: 'Analyst Hari Prasetyo assigned to incident', type: 'user' },
      { time: '03:28:00', event: 'Memory dump initiated for forensic analysis', type: 'user' },
    ]
  };

  return (
    <div className="flex h-screen bg-background overflow-hidden font-sans">
      {/* Sidebar (Reused from Dashboard for consistency) */}
      <aside className="w-64 border-r border-white/5 flex flex-col bg-black/40 backdrop-blur-xl shrink-0">
        <div className="p-6 border-b border-white/5">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-8 h-8 bg-primary rounded flex items-center justify-center">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-black tracking-tighter uppercase">Kurohitsu</span>
          </Link>
        </div>
        <nav className="flex-grow p-4 space-y-2">
          <Link to="/dashboard" className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm text-muted hover:bg-white/5 hover:text-white transition-all">
            <ChevronLeft className="w-4 h-4" />
            Back to Overview
          </Link>
          <Link to="/incidents" className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm text-muted hover:bg-white/5 hover:text-white transition-all">
            <AlertTriangle className="w-4 h-4" />
            Incidents
          </Link>
          <Link to="/endpoints" className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm text-muted hover:bg-white/5 hover:text-white transition-all">
            <Activity className="w-4 h-4" />
            Endpoint Status
          </Link>
          <Link to="/network" className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm text-muted hover:bg-white/5 hover:text-white transition-all">
            <Globe className="w-4 h-4" />
            Network Map
          </Link>
          <Link to="/datalake" className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm text-muted hover:bg-white/5 hover:text-white transition-all">
            <Database className="w-4 h-4" />
            Data Lake
          </Link>
          <Link to="/automation" className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm text-muted hover:bg-white/5 hover:text-white transition-all">
            <Terminal className="w-4 h-4" />
            Automation
          </Link>
          <Link to="/hunting" className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm text-muted hover:bg-white/5 hover:text-white transition-all">
            <Search className="w-4 h-4" />
            Threat Hunting
          </Link>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-grow flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-20 border-b border-white/5 flex items-center justify-between px-8 bg-black/20">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-primary/20 border border-primary/30">
              <AlertTriangle className="w-6 h-6 text-primary" />
            </div>
            <div>
              <div className="flex items-center gap-3 mb-1">
                <h1 className="text-xl font-black tracking-tight uppercase">{incident.id}</h1>
                <span className="px-2 py-0.5 rounded bg-primary text-[10px] font-black uppercase tracking-widest text-white">Critical</span>
                <span className="px-2 py-0.5 rounded bg-white/10 text-[10px] font-bold uppercase tracking-widest text-muted">{incident.status}</span>
              </div>
              <p className="text-sm text-muted font-medium">{incident.title}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <button className="p-2 text-muted hover:text-white transition-colors border border-white/5 rounded-lg hover:bg-white/5">
              <Share2 className="w-4 h-4" />
            </button>
            <button className="p-2 text-muted hover:text-white transition-colors border border-white/5 rounded-lg hover:bg-white/5">
              <Download className="w-4 h-4" />
            </button>
            <div className="h-8 w-px bg-white/5 mx-2" />
            <button className="px-4 py-2 bg-primary text-white text-xs font-black uppercase tracking-widest rounded-lg hover:neon-glow transition-all">
              Resolve Incident
            </button>
            <button className="p-2 text-muted hover:text-white transition-colors">
              <MoreHorizontal className="w-5 h-5" />
            </button>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-grow overflow-y-auto p-8 custom-scrollbar">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column: Details & Timeline */}
            <div className="lg:col-span-2 space-y-8">
              {/* Summary Card */}
              <section className="p-8 rounded-2xl border border-white/5 bg-white/[0.02]">
                <h2 className="text-lg font-bold mb-6 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-primary" />
                  Incident Summary
                </h2>
                <p className="text-muted leading-relaxed mb-8">
                  {incident.description}
                </p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  <div>
                    <div className="text-[10px] font-bold text-muted uppercase tracking-widest mb-1">Detected</div>
                    <div className="text-sm font-mono">{incident.detectedAt}</div>
                  </div>
                  <div>
                    <div className="text-[10px] font-bold text-muted uppercase tracking-widest mb-1">Assigned To</div>
                    <div className="text-sm flex items-center gap-2">
                      <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center text-[10px] font-bold text-primary">HP</div>
                      {incident.analyst}
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] font-bold text-muted uppercase tracking-widest mb-1">Last Updated</div>
                    <div className="text-sm">{incident.updatedAt}</div>
                  </div>
                  <div>
                    <div className="text-[10px] font-bold text-muted uppercase tracking-widest mb-1">MITRE Tactic</div>
                    <div className="flex gap-2">
                      <span className="px-1.5 py-0.5 rounded bg-white/5 text-[10px] font-mono text-accent">Impact</span>
                    </div>
                  </div>
                </div>
              </section>

              {/* Timeline */}
              <section className="p-8 rounded-2xl border border-white/5 bg-white/[0.02]">
                <div className="flex justify-between items-center mb-8">
                  <h2 className="text-lg font-bold flex items-center gap-2">
                    <History className="w-5 h-5 text-primary" />
                    Activity Timeline
                  </h2>
                  <button className="text-xs text-muted hover:text-white flex items-center gap-1">
                    <Filter className="w-3 h-3" /> Filter
                  </button>
                </div>
                <div className="relative space-y-8 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-px before:bg-white/5">
                  {incident.timeline.map((item, i) => (
                    <div key={i} className="relative pl-10">
                      <div className={cn(
                        "absolute left-0 top-1 w-6 h-6 rounded-full border-4 border-background flex items-center justify-center z-10",
                        item.type === 'system' ? "bg-primary" : 
                        item.type === 'action' ? "bg-accent" : "bg-muted"
                      )}>
                        {item.type === 'system' && <Shield className="w-2 h-2 text-white" />}
                        {item.type === 'action' && <Zap className="w-2 h-2 text-white" />}
                        {item.type === 'user' && <User className="w-2 h-2 text-white" />}
                      </div>
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="text-sm font-medium mb-1">{item.event}</p>
                          <p className="text-[10px] text-muted uppercase tracking-widest">{item.type} event</p>
                        </div>
                        <span className="text-[10px] font-mono text-muted">{item.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            {/* Right Column: Assets & Artifacts */}
            <div className="space-y-8">
              {/* Affected Endpoints */}
              <section className="p-6 rounded-2xl border border-white/5 bg-white/[0.02]">
                <h3 className="text-sm font-bold uppercase tracking-widest text-muted mb-6 flex items-center gap-2">
                  <Cpu className="w-4 h-4" />
                  Affected Assets
                </h3>
                <div className="space-y-4">
                  {incident.endpoints.map((ep, i) => (
                    <div key={i} className="p-4 rounded-xl border border-white/5 bg-white/[0.02] group hover:border-primary/30 transition-all cursor-pointer">
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-sm font-bold group-hover:text-primary transition-colors">{ep.name}</span>
                        <span className="px-2 py-0.5 rounded bg-primary/20 text-[8px] font-black uppercase text-primary">{ep.status}</span>
                      </div>
                      <div className="text-[10px] text-muted space-y-1">
                        <div>IP: {ep.ip}</div>
                        <div>OS: {ep.os}</div>
                      </div>
                      <div className="mt-4 flex gap-2">
                        <button className="flex-grow py-1.5 bg-white/5 rounded text-[10px] font-bold hover:bg-white/10 transition-colors">View Details</button>
                        <button className="p-1.5 bg-white/5 rounded hover:bg-red-500/20 hover:text-red-500 transition-colors">
                          <Lock className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Artifacts */}
              <section className="p-6 rounded-2xl border border-white/5 bg-white/[0.02]">
                <h3 className="text-sm font-bold uppercase tracking-widest text-muted mb-6 flex items-center gap-2">
                  <Target className="w-4 h-4" />
                  Key Artifacts
                </h3>
                <div className="space-y-3">
                  {incident.artifacts.map((art, i) => (
                    <div key={i} className="p-3 rounded-xl border border-white/5 bg-white/[0.01] flex justify-between items-center">
                      <div>
                        <div className="text-[10px] font-bold text-muted uppercase tracking-widest mb-1">{art.type}</div>
                        <div className="text-xs font-mono truncate max-w-[180px]">{art.value}</div>
                      </div>
                      <div className={cn(
                        "w-2 h-2 rounded-full",
                        art.risk === 'High' ? "bg-primary" : "bg-orange-500"
                      )} />
                    </div>
                  ))}
                </div>
                <button className="w-full mt-6 py-2 border border-white/5 rounded-lg text-xs font-bold text-muted hover:text-white hover:bg-white/5 transition-all flex items-center justify-center gap-2">
                  <Search className="w-3 h-3" />
                  Hunt for Artifacts
                </button>
              </section>

              {/* MITRE ATT&CK */}
              <section className="p-6 rounded-2xl border border-white/5 bg-white/[0.02]">
                <h3 className="text-sm font-bold uppercase tracking-widest text-muted mb-6 flex items-center gap-2">
                  <Radar className="w-4 h-4" />
                  MITRE ATT&CK Mapping
                </h3>
                <div className="space-y-2">
                  {incident.mitre.map((tech, i) => (
                    <div key={i} className="p-3 rounded-lg bg-white/5 border border-white/5 text-[10px] font-medium flex justify-between items-center group cursor-pointer hover:bg-white/10">
                      {tech}
                      <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
