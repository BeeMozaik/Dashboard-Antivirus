import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Shield, Globe, Activity, Zap, 
  Search, Filter, ChevronDown, 
  MoreVertical, LayoutGrid, AlertTriangle,
  Target, Database, RefreshCw, Download,
  Wifi, ShieldAlert, ArrowUpRight, ArrowDownLeft,
  Server, Cpu, Laptop, Smartphone, X,
  Info, ExternalLink, Terminal,
  Maximize2, Minimize2, Layers,
  Lock, Unlock, Radio, Signal
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '@/src/lib/utils';
import Sidebar from '../components/Sidebar';
import { useAppContext } from '../contexts/AppContext';

// Mock data for nodes
const nodes = [
  { id: 'node-1', name: 'US-EAST-DC', type: 'Data Center', x: 25, y: 35, status: 'Secure', traffic: '1.2 GB/s', region: 'North America' },
  { id: 'node-2', name: 'EU-WEST-AWS', type: 'Cloud', x: 48, y: 30, status: 'Warning', traffic: '850 MB/s', region: 'Europe' },
  { id: 'node-3', name: 'APAC-SG-01', type: 'Data Center', x: 75, y: 55, status: 'Secure', traffic: '2.1 GB/s', region: 'Asia Pacific' },
  { id: 'node-4', name: 'LATAM-BR-02', type: 'Edge', x: 35, y: 70, status: 'Secure', traffic: '400 MB/s', region: 'South America' },
  { id: 'node-5', name: 'HQ-OFFICE-NY', type: 'Office', x: 22, y: 38, status: 'At Risk', traffic: '150 MB/s', region: 'North America' },
  { id: 'node-6', name: 'REMOTE-VPN-01', type: 'VPN', x: 15, y: 50, status: 'Secure', traffic: '45 MB/s', region: 'Global' },
];

const connections = [
  { from: 'node-1', to: 'node-2', type: 'Backbone', latency: '65ms' },
  { from: 'node-1', to: 'node-3', type: 'Backbone', latency: '180ms' },
  { from: 'node-2', to: 'node-3', type: 'Backbone', latency: '140ms' },
  { from: 'node-1', to: 'node-4', type: 'Fiber', latency: '90ms' },
  { from: 'node-1', to: 'node-5', type: 'Intranet', latency: '2ms' },
  { from: 'node-5', to: 'node-6', type: 'VPN', latency: '45ms' },
];

export default function NetworkMap() {
  const { endpoints, incidents } = useAppContext();
  const [selectedNode, setSelectedNode] = React.useState<typeof nodes[0] | null>(null);
  const [viewMode, setViewMode] = React.useState<'global' | 'topology'>('global');
  const [threatView, setThreatView] = React.useState(false);
  const [zoom, setZoom] = React.useState(1);

  return (
    <div className="flex h-screen bg-background overflow-hidden font-sans">
      <Sidebar />

      {/* Main Content */}
      <main className="flex-grow flex flex-col overflow-hidden relative">
        {/* Header */}
        <header className="h-20 border-b border-white/5 flex items-center justify-between px-8 bg-black/20 z-20 shrink-0">
          <div className="flex items-center gap-4">
            <h1 className="text-2xl font-black tracking-tight uppercase">Network Map</h1>
            <div className="h-6 w-px bg-white/10 mx-2" />
            <div className="flex gap-2">
              <span className="px-2 py-1 rounded bg-white/5 text-[10px] font-bold text-muted uppercase tracking-widest">Nodes: {nodes.length}</span>
              <span className="px-2 py-1 rounded bg-accent/10 text-[10px] font-bold text-accent uppercase tracking-widest">Active Links: {connections.length}</span>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex bg-black/40 p-1 rounded-lg border border-white/5">
              <button 
                onClick={() => setViewMode('global')}
                className={cn(
                  "px-4 py-1.5 rounded text-[10px] font-black uppercase tracking-widest transition-all",
                  viewMode === 'global' ? "bg-primary text-white" : "text-muted hover:text-white"
                )}
              >
                Global
              </button>
              <button 
                onClick={() => setViewMode('topology')}
                className={cn(
                  "px-4 py-1.5 rounded text-[10px] font-black uppercase tracking-widest transition-all",
                  viewMode === 'topology' ? "bg-primary text-white" : "text-muted hover:text-white"
                )}
              >
                Topology
              </button>
            </div>
            
            <button 
              onClick={() => setThreatView(!threatView)}
              className={cn(
                "px-4 py-2 text-xs font-black uppercase tracking-widest rounded-lg transition-all flex items-center gap-2 border",
                threatView 
                  ? "bg-primary text-white border-primary hover:neon-glow" 
                  : "bg-white/5 text-muted border-white/10 hover:text-white"
              )}
            >
              <ShieldAlert className="w-4 h-4" />
              Threat View
            </button>

            <div className="h-6 w-px bg-white/10 mx-2" />
            
            <div className="flex gap-2">
              <button onClick={() => setZoom(prev => Math.min(prev + 0.1, 2))} className="p-2 text-muted hover:text-white border border-white/5 rounded-lg hover:bg-white/5 transition-colors">
                <Maximize2 className="w-4 h-4" />
              </button>
              <button onClick={() => setZoom(prev => Math.max(prev - 0.1, 0.5))} className="p-2 text-muted hover:text-white border border-white/5 rounded-lg hover:bg-white/5 transition-colors">
                <Minimize2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        </header>

        {/* Map Canvas Area */}
        <div className="flex-grow relative bg-[#020408] overflow-hidden">
          {/* Tech Grid Background */}
          <div className="absolute inset-0 tech-grid opacity-10 pointer-events-none" />
          
          <motion.div 
            className="w-full h-full relative"
            animate={{ scale: zoom }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          >
            {/* SVG Map Layer */}
            <svg className="w-full h-full absolute inset-0 z-0" viewBox="0 0 100 100" preserveAspectRatio="none">
              {/* World Map Outline (Simplified) */}
              <path 
                d="M10,30 Q20,20 30,35 T50,25 T70,40 T90,30 V70 Q80,80 70,65 T50,75 T30,60 T10,70 Z" 
                fill="none" 
                stroke="rgba(255,255,255,0.03)" 
                strokeWidth="0.5"
              />
              
              {/* Connection Lines */}
              {connections.map((conn, i) => {
                const from = nodes.find(n => n.id === conn.from)!;
                const to = nodes.find(n => n.id === conn.to)!;
                return (
                  <g key={i}>
                    <motion.line 
                      x1={from.x} y1={from.y} x2={to.x} y2={to.y}
                      stroke={threatView && (from.status === 'At Risk' || to.status === 'At Risk') ? "rgba(225,29,72,0.4)" : "rgba(0,245,255,0.1)"}
                      strokeWidth={threatView && (from.status === 'At Risk' || to.status === 'At Risk') ? "0.6" : "0.3"}
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 2, delay: i * 0.2 }}
                    />
                    {/* Traffic Flow Animation */}
                    <motion.circle
                      r="0.4"
                      fill={threatView && (from.status === 'At Risk' || to.status === 'At Risk') ? "#e11d48" : "#00f5ff"}
                      initial={{ offset: 0 }}
                      animate={{ 
                        cx: [from.x, to.x],
                        cy: [from.y, to.y],
                      }}
                      transition={{ 
                        duration: 3, 
                        repeat: Infinity, 
                        ease: "linear",
                        delay: i * 0.5
                      }}
                    />
                  </g>
                );
              })}
            </svg>

            {/* Nodes Layer */}
            {nodes.map((node) => (
              <motion.button
                key={node.id}
                className="absolute z-10 -translate-x-1/2 -translate-y-1/2 group"
                style={{ left: `${node.x}%`, top: `${node.y}%` }}
                whileHover={{ scale: 1.2 }}
                onClick={() => setSelectedNode(node)}
              >
                {/* Pulse Effect */}
                <div className={cn(
                  "absolute inset-0 rounded-full animate-ping opacity-20",
                  node.status === 'Secure' ? "bg-green-500" : 
                  node.status === 'Warning' ? "bg-yellow-500" : "bg-danger"
                )} />
                
                {/* Node Core */}
                <div className={cn(
                  "w-5 h-5 rounded-full border-2 border-background shadow-lg transition-all flex items-center justify-center",
                  node.status === 'Secure' ? "bg-green-500" : 
                  node.status === 'Warning' ? "bg-yellow-500" : "bg-danger",
                  selectedNode?.id === node.id && "ring-4 ring-primary/40 scale-125"
                )}>
                  {node.type === 'Data Center' && <Server className="w-2.5 h-2.5 text-white" />}
                  {node.type === 'Cloud' && <Globe className="w-2.5 h-2.5 text-white" />}
                  {node.type === 'Office' && <Laptop className="w-2.5 h-2.5 text-white" />}
                  {node.type === 'VPN' && <Lock className="w-2.5 h-2.5 text-white" />}
                </div>

                {/* Label */}
                <div className="absolute top-8 left-1/2 -translate-x-1/2 whitespace-nowrap">
                  <div className="px-2 py-1 rounded bg-black/80 backdrop-blur-md border border-white/10 text-[8px] font-black text-white uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-2">
                    {node.name}
                    <div className={cn(
                      "w-1 h-1 rounded-full",
                      node.status === 'Secure' ? "bg-green-500" : "bg-primary"
                    )} />
                  </div>
                </div>
              </motion.button>
            ))}
          </motion.div>

          {/* Floating Legend */}
          <div className="absolute bottom-8 left-8 p-6 rounded-2xl border border-white/5 bg-black/60 backdrop-blur-xl z-20 space-y-4">
            <div className="text-[10px] font-black text-muted uppercase tracking-widest border-b border-white/5 pb-2">Network Intelligence</div>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]" />
                <span className="text-[10px] text-muted uppercase font-bold tracking-widest">Secure Node</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-yellow-500 shadow-[0_0_8px_rgba(234,179,8,0.5)]" />
                <span className="text-[10px] text-muted uppercase font-bold tracking-widest">Warning / Latency</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-danger shadow-[0_0_8px_rgba(225,29,72,0.5)]" />
                <span className="text-[10px] text-muted uppercase font-bold tracking-widest">Active Threat</span>
              </div>
              <div className="h-px bg-white/10 my-2" />
              <div className="flex items-center gap-3">
                <div className="w-4 h-0.5 bg-accent opacity-40" />
                <span className="text-[10px] text-muted uppercase font-bold tracking-widest">Backbone Link</span>
              </div>
            </div>
          </div>

          {/* Node Detail Panel */}
          <AnimatePresence>
            {selectedNode && (
              <motion.div 
                initial={{ x: 400 }}
                animate={{ x: 0 }}
                exit={{ x: 400 }}
                className="absolute top-0 right-0 w-96 h-full bg-black/80 backdrop-blur-2xl border-l border-white/10 z-30 p-8 shadow-2xl flex flex-col"
              >
                <div className="flex justify-between items-start mb-8">
                  <div>
                    <div className="text-[10px] font-black text-primary uppercase tracking-widest mb-1">{selectedNode.type}</div>
                    <h2 className="text-2xl font-black uppercase tracking-tight">{selectedNode.name}</h2>
                    <div className="text-[10px] text-muted uppercase font-bold tracking-widest">{selectedNode.region}</div>
                  </div>
                  <button 
                    onClick={() => setSelectedNode(null)}
                    className="p-2 hover:bg-white/5 rounded-lg transition-colors"
                  >
                    <X className="w-5 h-5 text-muted" />
                  </button>
                </div>

                <div className="flex-grow space-y-6 overflow-y-auto custom-scrollbar pr-2">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
                      <div className="text-[8px] font-black text-muted uppercase tracking-widest mb-1">Status</div>
                      <div className={cn(
                        "text-xs font-black uppercase",
                        selectedNode.status === 'Secure' ? "text-green-500" : "text-danger"
                      )}>{selectedNode.status}</div>
                    </div>
                    <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
                      <div className="text-[8px] font-black text-muted uppercase tracking-widest mb-1">Traffic</div>
                      <div className="text-xs font-black text-accent uppercase">{selectedNode.traffic}</div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="text-[10px] font-black uppercase tracking-widest text-muted">Performance Metrics</h4>
                    <div className="space-y-3">
                      {[
                        { label: 'CPU Usage', value: '42%', color: 'bg-primary' },
                        { label: 'Memory', value: '68%', color: 'bg-accent' },
                        { label: 'Disk I/O', value: '12%', color: 'bg-green-500' },
                      ].map((stat) => (
                        <div key={stat.label} className="space-y-1">
                          <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest">
                            <span className="text-muted">{stat.label}</span>
                            <span className="text-white">{stat.value}</span>
                          </div>
                          <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                            <motion.div 
                              initial={{ width: 0 }}
                              animate={{ width: stat.value }}
                              className={cn("h-full", stat.color)}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="text-[10px] font-black uppercase tracking-widest text-muted">Active Connections</h4>
                    <div className="space-y-2">
                      {connections.filter(c => c.from === selectedNode.id || c.to === selectedNode.id).map((conn, i) => {
                        const other = nodes.find(n => n.id === (conn.from === selectedNode.id ? conn.to : conn.from))!;
                        return (
                          <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-white/[0.02] border border-white/5 group hover:bg-white/5 transition-colors">
                            <div className="flex items-center gap-3">
                              <div className={cn(
                                "w-2 h-2 rounded-full",
                                other.status === 'Secure' ? "bg-green-500" : "bg-danger"
                              )} />
                              <span className="text-xs font-black uppercase tracking-tight">{other.name}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-[10px] font-mono text-muted">{conn.latency}</span>
                              <Signal className="w-3 h-3 text-accent" />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div className="pt-8 space-y-3">
                  <button className="w-full py-3 bg-primary text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:neon-glow transition-all flex items-center justify-center gap-2">
                    <ShieldAlert className="w-4 h-4" />
                    Isolate Node
                  </button>
                  <button className="w-full py-3 bg-white/5 border border-white/10 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-all flex items-center justify-center gap-2">
                    <Terminal className="w-4 h-4" />
                    Access Terminal
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Bottom Stats Rail */}
        <div className="h-12 border-t border-white/5 bg-black/40 flex items-center px-8 justify-between shrink-0 z-20">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <Activity className="w-3 h-3 text-muted" />
              <span className="text-[10px] font-black text-muted uppercase tracking-widest">Global Latency: 42ms (Avg)</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap className="w-3 h-3 text-danger" />
              <span className="text-[10px] font-black text-muted uppercase tracking-widest">Packet Loss: 0.002%</span>
            </div>
            <div className="flex items-center gap-2">
              <Radio className="w-3 h-3 text-accent" />
              <span className="text-[10px] font-black text-muted uppercase tracking-widest">Bandwidth: 12.4 TB/s</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-[10px] text-muted uppercase font-black tracking-widest">Map Engine:</span>
            <span className="flex items-center gap-1.5 text-[10px] font-black text-accent uppercase tracking-widest">
              <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
              Live Vector Stream
            </span>
          </div>
        </div>
      </main>
    </div>
  );
}
