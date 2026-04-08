import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Shield, ShieldCheck, ShieldAlert, Lock, 
  Settings, Users, Plus, Search, 
  ChevronRight, Save, RotateCcw, Trash2,
  Zap, Activity, Globe, Database,
  Monitor, Server, Laptop, Info,
  CheckCircle2, AlertCircle, Clock, XCircle,
  Filter, MoreVertical, ExternalLink,
  Smartphone, HardDrive, Wifi, Cpu
} from 'lucide-react';
import { cn } from '@/src/lib/utils';
import Sidebar from '../components/Sidebar';
import { useAppContext, Policy } from '../contexts/AppContext';

export default function Policies() {
  const { policies, updatePolicy, createPolicy } = useAppContext();
  const [selectedPolicyId, setSelectedPolicyId] = React.useState<string>(policies[0]?.id || '');
  const [activeTab, setActiveTab] = React.useState<'settings' | 'assignments' | 'compliance'>('settings');
  const [moduleTab, setModuleTab] = React.useState<'malware' | 'firewall' | 'edr' | 'device'>('malware');
  const [isCreateModalOpen, setIsCreateModalOpen] = React.useState(false);

  const selectedPolicy = policies.find(p => p.id === selectedPolicyId);

  const handleToggle = (setting: keyof Policy['settings']) => {
    if (!selectedPolicy) return;
    updatePolicy(selectedPolicyId, {
      settings: {
        ...selectedPolicy.settings,
        [setting]: !selectedPolicy.settings[setting]
      }
    });
  };

  const handleValueChange = (setting: keyof Policy['settings'], value: any) => {
    if (!selectedPolicy) return;
    updatePolicy(selectedPolicyId, {
      settings: {
        ...selectedPolicy.settings,
        [setting]: value
      }
    });
  };

  const getModuleSettings = () => {
    switch (moduleTab) {
      case 'malware':
        return [
          { id: 'antiMalware', label: 'Real-time Scan', desc: 'Monitor file system activity for malicious patterns.' },
          { id: 'heuristicAnalysis', label: 'Heuristic Analysis', desc: 'Detect unknown threats based on suspicious behavior.' },
          { id: 'webProtection', label: 'Web Protection', desc: 'Block access to known malicious URLs and phishing sites.' },
          { id: 'downloadScanning', label: 'Download Scanning', desc: 'Scan files immediately after download completes.' },
        ];
      case 'firewall':
        return [
          { id: 'firewall', label: 'Network Firewall', desc: 'Control inbound and outbound network traffic.' },
          { id: 'firewallStealthMode', label: 'Stealth Mode', desc: 'Make the endpoint invisible to unauthorized network probes.' },
          { id: 'blockIncoming', label: 'Block All Incoming', desc: 'Strictly deny all unsolicited inbound connections.' },
          { id: 'allowCommonPorts', label: 'Allow Common Ports', desc: 'Permit traffic for HTTP, HTTPS, and DNS by default.' },
        ];
      case 'edr':
        return [
          { id: 'edr', label: 'EDR Agent', desc: 'Enable advanced endpoint detection and response capabilities.' },
          { id: 'behavioralMonitoring', label: 'Behavioral Monitoring', desc: 'Track process execution and memory injection attempts.' },
          { id: 'processIsolation', label: 'Process Isolation', desc: 'Run suspicious processes in a restricted sandbox environment.' },
          { id: 'networkSandboxing', label: 'Network Sandboxing', desc: 'Intercept and analyze suspicious network payloads.' },
        ];
      case 'device':
        return [
          { id: 'deviceControl', label: 'Device Control', desc: 'Manage access to external peripherals and storage.' },
          { id: 'blockUsb', label: 'Block USB Storage', desc: 'Prevent connection of unauthorized USB mass storage devices.' },
          { id: 'readOnlyUsb', label: 'Read-Only Mode', desc: 'Allow reading from USB devices but prevent data exfiltration.' },
          { id: 'allowEncryptedOnly', label: 'Encrypted Only', desc: 'Only permit connection of hardware-encrypted storage.' },
        ];
      default:
        return [];
    }
  };

  return (
    <div className="flex h-screen bg-background text-white overflow-hidden font-sans">
      <Sidebar />

      {/* Main Content */}
      <main className="flex-grow flex flex-col overflow-hidden relative">
        {/* Header */}
        <header className="h-20 border-b border-white/5 flex items-center justify-between px-8 bg-black/20 shrink-0">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-2xl bg-primary/10 text-primary">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-black uppercase tracking-tight">Protection Policies</h1>
              <p className="text-[10px] text-muted uppercase font-bold tracking-widest">Manage endpoint security configurations</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsCreateModalOpen(true)}
              className="px-4 py-2 bg-primary text-white rounded-xl text-xs font-black uppercase tracking-widest hover:bg-primary/80 transition-all flex items-center gap-2 shadow-lg shadow-primary/20"
            >
              <Plus className="w-4 h-4" />
              Create New Policy
            </button>
          </div>
        </header>

        <div className="flex-grow flex overflow-hidden">
          {/* Policy List Sidebar */}
          <div className="w-80 border-r border-white/5 bg-black/10 flex flex-col shrink-0">
            <div className="p-4 border-b border-white/5">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
                <input 
                  type="text" 
                  placeholder="Search policies..." 
                  className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-primary transition-colors"
                />
              </div>
            </div>
            <div className="flex-grow overflow-y-auto custom-scrollbar p-2 space-y-1">
              {policies.map((policy) => (
                <button
                  key={policy.id}
                  onClick={() => setSelectedPolicyId(policy.id)}
                  className={cn(
                    "w-full p-4 rounded-2xl text-left transition-all group relative overflow-hidden",
                    selectedPolicyId === policy.id 
                      ? "bg-primary/10 border border-primary/20" 
                      : "hover:bg-white/5 border border-transparent"
                  )}
                >
                  <div className="flex justify-between items-start mb-1">
                    <span className="text-sm font-black uppercase tracking-tight truncate pr-2">{policy.name}</span>
                    <div className={cn("w-2 h-2 rounded-full", 
                      policy.status === 'Active' ? "bg-green-500" : 
                      policy.status === 'Testing' ? "bg-yellow-500" : "bg-muted"
                    )} />
                  </div>
                  <div className="text-[10px] text-muted uppercase font-bold tracking-widest mb-3 line-clamp-1">{policy.description}</div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="px-2 py-0.5 rounded-lg bg-white/5 text-[8px] font-black uppercase tracking-widest text-muted">
                        {policy.type}
                      </div>
                      <div className="text-[8px] text-muted uppercase font-black tracking-widest">
                        {policy.assignedEndpoints} Endpoints
                      </div>
                    </div>
                    <ChevronRight className={cn("w-4 h-4 transition-transform", selectedPolicyId === policy.id ? "text-primary translate-x-0" : "text-muted -translate-x-2 opacity-0 group-hover:opacity-100 group-hover:translate-x-0")} />
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Policy Editor */}
          <div className="flex-grow flex flex-col overflow-hidden bg-black/5">
            {selectedPolicy ? (
              <>
                {/* Editor Header */}
                <div className="p-8 border-b border-white/5 bg-white/[0.01]">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <h2 className="text-3xl font-black uppercase tracking-tighter">{selectedPolicy.name}</h2>
                        <span className={cn("px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest",
                          selectedPolicy.status === 'Active' ? "bg-green-500/10 text-green-500 border border-green-500/20" :
                          selectedPolicy.status === 'Testing' ? "bg-yellow-500/10 text-yellow-500 border border-yellow-500/20" :
                          "bg-white/5 text-muted border border-white/10"
                        )}>
                          {selectedPolicy.status}
                        </span>
                      </div>
                      <p className="text-muted text-sm max-w-2xl">{selectedPolicy.description}</p>
                    </div>
                    <div className="flex gap-3">
                      <button className="p-3 rounded-2xl bg-white/5 border border-white/10 text-muted hover:text-white transition-colors">
                        <RotateCcw className="w-5 h-5" />
                      </button>
                      <button className="px-6 py-3 bg-primary text-white rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-primary/80 transition-all flex items-center gap-2 shadow-xl shadow-primary/20">
                        <Save className="w-4 h-4" />
                        Save Changes
                      </button>
                    </div>
                  </div>

                  <div className="flex gap-8">
                    {[
                      { id: 'settings', label: 'Protection Settings', icon: Settings },
                      { id: 'assignments', label: 'Assignments', icon: Users },
                      { id: 'compliance', label: 'Compliance Status', icon: Activity },
                    ].map(tab => (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id as any)}
                        className={cn(
                          "flex items-center gap-2 pb-4 text-[10px] font-black uppercase tracking-widest transition-all relative",
                          activeTab === tab.id ? "text-primary" : "text-muted hover:text-white"
                        )}
                      >
                        <tab.icon className="w-4 h-4" />
                        {tab.label}
                        {activeTab === tab.id && (
                          <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-1 bg-primary rounded-full" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Editor Body */}
                <div className="flex-grow overflow-y-auto custom-scrollbar p-8">
                  <AnimatePresence mode="wait">
                    {activeTab === 'settings' && (
                      <motion.div
                        key="settings"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="space-y-8"
                      >
                        {/* Module Tabs */}
                        <div className="flex gap-4 p-1 bg-white/5 rounded-2xl w-fit">
                          {[
                            { id: 'malware', label: 'Anti-Malware', icon: Shield },
                            { id: 'firewall', label: 'Firewall', icon: Lock },
                            { id: 'edr', label: 'EDR / XDR', icon: Zap },
                            { id: 'device', label: 'Device Control', icon: Smartphone },
                          ].map(mod => (
                            <button
                              key={mod.id}
                              onClick={() => setModuleTab(mod.id as any)}
                              className={cn(
                                "flex items-center gap-2 px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all",
                                moduleTab === mod.id ? "bg-white/10 text-white shadow-lg" : "text-muted hover:text-white"
                              )}
                            >
                              <mod.icon className="w-4 h-4" />
                              {mod.label}
                            </button>
                          ))}
                        </div>

                        {/* Module Content */}
                        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                          <div className="space-y-6">
                            <div className="p-6 rounded-3xl border border-white/5 bg-white/[0.02]">
                              <div className="flex justify-between items-center mb-6">
                                <div>
                                  <h4 className="text-lg font-black uppercase tracking-tight">
                                    {moduleTab === 'malware' ? 'Malware Protection' : 
                                     moduleTab === 'firewall' ? 'Network Security' :
                                     moduleTab === 'edr' ? 'Advanced Detection' : 'Peripheral Control'}
                                  </h4>
                                  <p className="text-[10px] text-muted uppercase font-bold tracking-widest">Configure module-specific settings</p>
                                </div>
                                <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20">
                                  <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                                  <span className="text-[8px] font-black text-green-500 uppercase tracking-widest">Active</span>
                                </div>
                              </div>

                              <div className="space-y-4">
                                {getModuleSettings().map(setting => (
                                  <div key={setting.id} className="flex items-center justify-between p-4 rounded-2xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] transition-all group">
                                    <div className="flex-grow pr-8">
                                      <div className="text-sm font-black uppercase tracking-tight mb-1">{setting.label}</div>
                                      <div className="text-[10px] text-muted font-bold leading-relaxed">{setting.desc}</div>
                                    </div>
                                    <button 
                                      onClick={() => handleToggle(setting.id as any)}
                                      className={cn(
                                        "w-12 h-6 rounded-full transition-all relative shrink-0",
                                        selectedPolicy.settings[setting.id as keyof Policy['settings']] ? "bg-primary" : "bg-white/10"
                                      )}
                                    >
                                      <div className={cn(
                                        "absolute top-1 w-4 h-4 rounded-full bg-white transition-all shadow-lg",
                                        selectedPolicy.settings[setting.id as keyof Policy['settings']] ? "left-7" : "left-1"
                                      )} />
                                    </button>
                                  </div>
                                ))}
                              </div>
                            </div>

                            {moduleTab === 'malware' && (
                              <div className="p-6 rounded-3xl border border-white/5 bg-white/[0.02]">
                                <h4 className="text-lg font-black uppercase tracking-tight mb-6">Scan Sensitivity</h4>
                                <div className="space-y-4">
                                  <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5">
                                    <div className="flex justify-between items-center mb-4">
                                      <span className="text-xs font-black uppercase tracking-widest">Detection Level</span>
                                      <span className="text-xs font-black text-primary uppercase tracking-widest">{selectedPolicy.settings.antiMalwareSensitivity}</span>
                                    </div>
                                    <div className="h-2 bg-white/5 rounded-full overflow-hidden flex cursor-pointer">
                                      {['Low', 'Medium', 'High', 'Aggressive'].map((level, idx) => (
                                        <div 
                                          key={level}
                                          onClick={() => handleValueChange('antiMalwareSensitivity', level)}
                                          className={cn(
                                            "flex-grow h-full border-r border-black/20 transition-all",
                                            ['Low', 'Medium', 'High', 'Aggressive'].indexOf(selectedPolicy.settings.antiMalwareSensitivity) >= idx
                                              ? "bg-primary" : "bg-primary/10 hover:bg-primary/30"
                                          )}
                                        />
                                      ))}
                                    </div>
                                    <div className="flex justify-between mt-2">
                                      <span className="text-[8px] text-muted uppercase font-black tracking-widest">Performance</span>
                                      <span className="text-[8px] text-muted uppercase font-black tracking-widest">Security</span>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            )}

                            {moduleTab === 'firewall' && (
                              <div className="p-6 rounded-3xl border border-white/5 bg-white/[0.02]">
                                <h4 className="text-lg font-black uppercase tracking-tight mb-6">Default Actions</h4>
                                <div className="grid grid-cols-2 gap-4">
                                  <button className="p-4 rounded-2xl bg-primary/10 border border-primary/20 text-left group transition-all hover:bg-primary/20">
                                    <div className="text-[10px] font-black text-primary uppercase tracking-widest mb-1">Inbound</div>
                                    <div className="text-sm font-black uppercase tracking-tight">Deny All</div>
                                  </button>
                                  <button className="p-4 rounded-2xl bg-white/5 border border-white/10 text-left group transition-all hover:bg-white/10">
                                    <div className="text-[10px] font-black text-muted uppercase tracking-widest mb-1">Outbound</div>
                                    <div className="text-sm font-black uppercase tracking-tight">Allow All</div>
                                  </button>
                                </div>
                              </div>
                            )}

                            {moduleTab === 'edr' && (
                              <div className="p-6 rounded-3xl border border-white/5 bg-white/[0.02]">
                                <h4 className="text-lg font-black uppercase tracking-tight mb-6">EDR Intelligence</h4>
                                <div className="space-y-4">
                                  <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5">
                                    <div className="flex justify-between items-center mb-2">
                                      <span className="text-[10px] font-black text-muted uppercase tracking-widest">Telemetry Retention</span>
                                      <span className="text-xs font-black text-primary uppercase tracking-widest">30 Days</span>
                                    </div>
                                    <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                                      <div className="w-1/3 h-full bg-primary" />
                                    </div>
                                  </div>
                                  <div className="flex items-center justify-between p-4 rounded-2xl bg-white/[0.02] border border-white/5">
                                    <span className="text-[10px] font-black text-muted uppercase tracking-widest">Cloud Sandbox Analysis</span>
                                    <div className="px-2 py-1 rounded-lg bg-green-500/10 text-[8px] font-black text-green-500 uppercase tracking-widest">Enabled</div>
                                  </div>
                                </div>
                              </div>
                            )}

                            {moduleTab === 'device' && (
                              <div className="p-6 rounded-3xl border border-white/5 bg-white/[0.02]">
                                <h4 className="text-lg font-black uppercase tracking-tight mb-6">Allowed Peripherals</h4>
                                <div className="space-y-2">
                                  {['Logitech MX Master', 'Apple Magic Keyboard', 'Dell WD19 Dock'].map(device => (
                                    <div key={device} className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5">
                                      <span className="text-[10px] font-bold text-muted">{device}</span>
                                      <CheckCircle2 className="w-3 h-3 text-green-500" />
                                    </div>
                                  ))}
                                  <button className="w-full py-2 border border-dashed border-white/10 rounded-xl text-[8px] font-black uppercase tracking-widest text-muted hover:text-white transition-all">
                                    Whitelist New Device
                                  </button>
                                </div>
                              </div>
                            )}
                          </div>

                          <div className="space-y-6">
                            <div className="p-6 rounded-3xl border border-white/5 bg-white/[0.02]">
                              <h4 className="text-lg font-black uppercase tracking-tight mb-6">Exclusions</h4>
                              <div className="space-y-3">
                                {[
                                  { type: 'Path', value: 'C:\\Program Files\\InternalApp\\*' },
                                  { type: 'Hash', value: 'sha256:e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855' },
                                  { type: 'Process', value: 'backup-service.exe' },
                                ].map((ex, i) => (
                                  <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5 group">
                                    <div className="flex items-center gap-3">
                                      <div className="px-2 py-1 rounded-lg bg-white/5 text-[8px] font-black uppercase tracking-widest text-primary">
                                        {ex.type}
                                      </div>
                                      <span className="text-[10px] font-mono text-muted group-hover:text-white transition-colors">{ex.value}</span>
                                    </div>
                                    <button className="p-1 text-muted hover:text-primary transition-colors opacity-0 group-hover:opacity-100">
                                      <Trash2 className="w-3 h-3" />
                                    </button>
                                  </div>
                                ))}
                                <button className="w-full py-3 border border-dashed border-white/10 rounded-xl text-[10px] font-black uppercase tracking-widest text-muted hover:text-white hover:border-white/20 transition-all flex items-center justify-center gap-2">
                                  <Plus className="w-4 h-4" />
                                  Add Exclusion
                                </button>
                              </div>
                            </div>

                            <div className="p-6 rounded-3xl border border-white/5 bg-white/[0.02]">
                              <h4 className="text-lg font-black uppercase tracking-tight mb-6">Module Status</h4>
                              <div className="grid grid-cols-2 gap-4">
                                <div className="p-4 rounded-2xl bg-green-500/5 border border-green-500/10">
                                  <div className="text-2xl font-black text-green-500">99.8%</div>
                                  <div className="text-[8px] text-muted uppercase font-black tracking-widest">Success Rate</div>
                                </div>
                                <div className="p-4 rounded-2xl bg-primary/5 border border-primary/10">
                                  <div className="text-2xl font-black text-primary">42ms</div>
                                  <div className="text-[8px] text-muted uppercase font-black tracking-widest">Avg Latency</div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {activeTab === 'assignments' && (
                      <motion.div
                        key="assignments"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-8"
                      >
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                          <div className="lg:col-span-2 space-y-6">
                            <div className="p-6 rounded-3xl border border-white/5 bg-white/[0.02]">
                              <div className="flex justify-between items-center mb-6">
                                <h4 className="text-lg font-black uppercase tracking-tight">Assigned Groups</h4>
                                <button className="text-[10px] font-black text-primary uppercase tracking-widest flex items-center gap-1 hover:underline">
                                  <Plus className="w-3 h-3" />
                                  Manage Groups
                                </button>
                              </div>
                              <div className="space-y-3">
                                {[
                                  { name: 'Engineering Dept', count: 45, icon: Users },
                                  { name: 'Marketing Team', count: 22, icon: Users },
                                  { name: 'Remote Workers', count: 57, icon: Globe },
                                ].map((group, i) => (
                                  <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] transition-all">
                                    <div className="flex items-center gap-4">
                                      <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center">
                                        <group.icon className="w-5 h-5 text-muted" />
                                      </div>
                                      <div>
                                        <div className="text-sm font-black uppercase tracking-tight">{group.name}</div>
                                        <div className="text-[10px] text-muted uppercase font-bold tracking-widest">{group.count} Endpoints</div>
                                      </div>
                                    </div>
                                    <button className="p-2 text-muted hover:text-primary transition-colors">
                                      <MoreVertical className="w-4 h-4" />
                                    </button>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>

                          <div className="space-y-6">
                            <div className="p-6 rounded-3xl border border-white/5 bg-white/[0.02]">
                              <h4 className="text-lg font-black uppercase tracking-tight mb-6">Assignment Logic</h4>
                              <div className="space-y-4">
                                <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                                  <div className="text-[10px] font-black text-muted uppercase tracking-widest mb-2">Dynamic Tags</div>
                                  <div className="flex flex-wrap gap-2">
                                    {['OS:Windows', 'Dept:Eng', 'Loc:Remote'].map(tag => (
                                      <span key={tag} className="px-2 py-1 rounded-lg bg-primary/10 border border-primary/20 text-[8px] font-black text-primary uppercase tracking-widest">
                                        {tag}
                                      </span>
                                    ))}
                                  </div>
                                </div>
                                <p className="text-[10px] text-muted leading-relaxed">
                                  This policy is automatically applied to any endpoint matching all of the above tags.
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {activeTab === 'compliance' && (
                      <motion.div
                        key="compliance"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 1.05 }}
                        className="space-y-8"
                      >
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                          {[
                            { label: 'Compliant', value: '94%', color: 'text-green-500', icon: CheckCircle2 },
                            { label: 'Non-Compliant', value: '4%', color: 'text-yellow-500', icon: AlertCircle },
                            { label: 'Error', value: '2%', color: 'text-danger', icon: ShieldAlert },
                          ].map((stat, i) => (
                            <div key={i} className="p-6 rounded-3xl border border-white/5 bg-white/[0.02]">
                              <div className="flex justify-between items-start mb-4">
                                <div className={cn("p-3 rounded-2xl bg-white/5", stat.color)}>
                                  <stat.icon className="w-6 h-6" />
                                </div>
                              </div>
                              <div className="text-4xl font-black mb-1 tracking-tighter">{stat.value}</div>
                              <div className="text-[10px] uppercase tracking-widest text-muted font-black">{stat.label}</div>
                            </div>
                          ))}
                        </div>

                        <div className="p-8 rounded-3xl border border-white/5 bg-white/[0.02]">
                          <h4 className="text-lg font-black uppercase tracking-tight mb-8">Compliance Issues</h4>
                          <div className="space-y-4">
                            {[
                              { endpoint: 'SRV-PROD-01', issue: 'Firewall module disabled by user', severity: 'High' },
                              { endpoint: 'LAPTOP-WKS-42', issue: 'Outdated virus definitions (3 days)', severity: 'Medium' },
                              { endpoint: 'DEV-BOX-BETA', issue: 'EDR agent service not responding', severity: 'Critical' },
                            ].map((issue, i) => (
                              <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-white/[0.01] border border-white/5 hover:bg-white/[0.03] transition-all">
                                <div className="flex items-center gap-4">
                                  <div className={cn("w-1 h-10 rounded-full", 
                                    issue.severity === 'Critical' ? "bg-danger" : 
                                    issue.severity === 'High' ? "bg-orange-500" : "bg-yellow-500"
                                  )} />
                                  <div>
                                    <div className="text-sm font-black uppercase tracking-tight">{issue.endpoint}</div>
                                    <div className="text-[10px] text-muted font-bold">{issue.issue}</div>
                                  </div>
                                </div>
                                <button className="px-4 py-2 rounded-xl bg-white/5 text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-all">
                                  Remediate
                                </button>
                              </div>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </>
            ) : (
              <div className="flex-grow flex flex-col items-center justify-center text-muted">
                <Shield className="w-16 h-16 mb-4 opacity-20" />
                <p className="text-sm font-black uppercase tracking-widest opacity-40">Select a policy to view details</p>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Create Policy Modal */}
      <AnimatePresence>
        {isCreateModalOpen && (
          <CreatePolicyModal 
            onClose={() => setIsCreateModalOpen(false)} 
            onCreate={(p) => {
              createPolicy(p);
              setIsCreateModalOpen(false);
            }} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}

interface CreatePolicyModalProps {
  onClose: () => void;
  onCreate: (policy: Omit<Policy, 'id' | 'lastModified' | 'assignedEndpoints'>) => void;
}

function CreatePolicyModal({ onClose, onCreate }: CreatePolicyModalProps) {
  const [step, setStep] = React.useState(1);
  const [formData, setFormData] = React.useState({
    name: '',
    description: '',
    type: 'Workstation' as Policy['type'],
    status: 'Draft' as Policy['status'],
    settings: {
      antiMalware: true,
      antiMalwareSensitivity: 'High',
      realTimeScan: true,
      heuristicAnalysis: true,
      firewall: true,
      firewallStealthMode: true,
      blockIncoming: false,
      allowCommonPorts: true,
      edr: true,
      behavioralMonitoring: true,
      processIsolation: false,
      networkSandboxing: true,
      deviceControl: false,
      blockUsb: false,
      readOnlyUsb: true,
      allowEncryptedOnly: true,
      webProtection: true,
      phishingProtection: true,
      maliciousUrlBlocking: true,
      downloadScanning: true
    }
  });

  const handleNext = () => setStep(s => s + 1);
  const handleBack = () => setStep(s => s - 1);

  const isStep1Valid = formData.name.length > 0 && formData.description.length > 0;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
      />
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="relative w-full max-w-2xl bg-[#0a0a0a] border border-white/10 rounded-[2.5rem] overflow-hidden shadow-2xl"
      >
        {/* Modal Header */}
        <div className="p-8 border-b border-white/5 bg-white/[0.02] flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-2xl bg-primary/10 text-primary">
              <Plus className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-black uppercase tracking-tight">Create New Policy</h2>
              <div className="flex items-center gap-2 mt-1">
                {[1, 2, 3].map(i => (
                  <div 
                    key={i} 
                    className={cn(
                      "h-1 rounded-full transition-all",
                      step === i ? "w-8 bg-primary" : 
                      step > i ? "w-4 bg-primary/40" : "w-4 bg-white/10"
                    )} 
                  />
                ))}
                <span className="text-[10px] font-black text-muted uppercase tracking-widest ml-2">Step {step} of 3</span>
              </div>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-xl transition-colors">
            <XCircle className="w-6 h-6 text-muted" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-8 min-h-[400px]">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-muted uppercase tracking-widest ml-1">Policy Name</label>
                  <input 
                    type="text" 
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g., Executive Laptop Protection"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm focus:outline-none focus:border-primary transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-muted uppercase tracking-widest ml-1">Description</label>
                  <textarea 
                    value={formData.description}
                    onChange={e => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Describe the purpose and scope of this policy..."
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm focus:outline-none focus:border-primary transition-all min-h-[120px] resize-none"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-muted uppercase tracking-widest ml-1">Target Type</label>
                    <div className="flex gap-2 p-1 bg-white/5 rounded-xl">
                      {['Workstation', 'Server', 'Global'].map(t => (
                        <button
                          key={t}
                          onClick={() => setFormData({ ...formData, type: t as any })}
                          className={cn(
                            "flex-grow py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all",
                            formData.type === t ? "bg-primary text-white shadow-lg shadow-primary/20" : "text-muted hover:text-white"
                          )}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-muted uppercase tracking-widest ml-1">Initial Status</label>
                    <div className="flex gap-2 p-1 bg-white/5 rounded-xl">
                      {['Draft', 'Testing', 'Active'].map(s => (
                        <button
                          key={s}
                          onClick={() => setFormData({ ...formData, status: s as any })}
                          className={cn(
                            "flex-grow py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all",
                            formData.status === s ? "bg-primary text-white shadow-lg shadow-primary/20" : "text-muted hover:text-white"
                          )}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4"
              >
                <div className="text-[10px] font-black text-muted uppercase tracking-widest mb-4 ml-1">Configure Protection Modules</div>
                {[
                  { id: 'antiMalware', label: 'Anti-Malware', icon: Shield, desc: 'Real-time scanning and heuristic analysis' },
                  { id: 'firewall', label: 'Network Firewall', icon: Lock, desc: 'Inbound/Outbound traffic control' },
                  { id: 'edr', label: 'EDR / XDR', icon: Zap, desc: 'Behavioral detection and response' },
                  { id: 'deviceControl', label: 'Device Control', icon: Smartphone, desc: 'USB and peripheral access management' },
                  { id: 'webProtection', label: 'Web Protection', icon: Globe, desc: 'URL filtering and phishing defense' },
                ].map(mod => (
                  <div 
                    key={mod.id} 
                    onClick={() => setFormData({
                      ...formData,
                      settings: { ...formData.settings, [mod.id]: !formData.settings[mod.id as keyof typeof formData.settings] }
                    })}
                    className={cn(
                      "flex items-center justify-between p-4 rounded-2xl border transition-all cursor-pointer group",
                      formData.settings[mod.id as keyof typeof formData.settings] 
                        ? "bg-primary/5 border-primary/30" 
                        : "bg-white/[0.02] border-white/5 hover:bg-white/[0.04]"
                    )}
                  >
                    <div className="flex items-center gap-4">
                      <div className={cn(
                        "p-2.5 rounded-xl transition-colors",
                        formData.settings[mod.id as keyof typeof formData.settings] ? "bg-primary text-white" : "bg-white/5 text-muted"
                      )}>
                        <mod.icon className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-sm font-black uppercase tracking-tight">{mod.label}</div>
                        <div className="text-[10px] text-muted font-bold">{mod.desc}</div>
                      </div>
                    </div>
                    <div className={cn(
                      "w-10 h-5 rounded-full relative transition-all",
                      formData.settings[mod.id as keyof typeof formData.settings] ? "bg-primary" : "bg-white/10"
                    )}>
                      <div className={cn(
                        "absolute top-1 w-3 h-3 rounded-full bg-white transition-all",
                        formData.settings[mod.id as keyof typeof formData.settings] ? "left-6" : "left-1"
                      )} />
                    </div>
                  </div>
                ))}
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <div className="p-8 rounded-3xl bg-primary/5 border border-primary/20 text-center">
                  <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-6">
                    <ShieldCheck className="w-10 h-10 text-primary" />
                  </div>
                  <h3 className="text-2xl font-black uppercase tracking-tight mb-2">Ready to Deploy</h3>
                  <p className="text-sm text-muted max-w-sm mx-auto">Review your policy configuration. Once created, it will be available for assignment to endpoint groups.</p>
                </div>

                <div className="grid grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <h4 className="text-[10px] font-black text-muted uppercase tracking-widest ml-1">Policy Overview</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs">
                        <span className="text-muted">Name:</span>
                        <span className="font-bold text-white">{formData.name}</span>
                      </div>
                      <div className="flex justify-between text-xs">
                        <span className="text-muted">Type:</span>
                        <span className="font-bold text-primary uppercase">{formData.type}</span>
                      </div>
                      <div className="flex justify-between text-xs">
                        <span className="text-muted">Status:</span>
                        <span className="font-bold text-accent uppercase">{formData.status}</span>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <h4 className="text-[10px] font-black text-muted uppercase tracking-widest ml-1">Active Modules</h4>
                    <div className="flex flex-wrap gap-2">
                      {Object.entries(formData.settings).filter(([_, v]) => v).map(([k]) => (
                        <span key={k} className="px-2 py-1 rounded-lg bg-white/5 border border-white/10 text-[8px] font-black text-muted uppercase tracking-widest">
                          {k.replace(/([A-Z])/g, ' $1')}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Modal Footer */}
        <div className="p-8 border-t border-white/5 bg-white/[0.02] flex justify-between items-center">
          <button 
            onClick={step === 1 ? onClose : handleBack}
            className="px-6 py-3 rounded-2xl text-xs font-black uppercase tracking-widest text-muted hover:text-white hover:bg-white/5 transition-all"
          >
            {step === 1 ? 'Cancel' : 'Back'}
          </button>
          
          {step < 3 ? (
            <button 
              onClick={handleNext}
              disabled={step === 1 && !isStep1Valid}
              className={cn(
                "px-8 py-3 bg-primary text-white rounded-2xl text-xs font-black uppercase tracking-widest transition-all flex items-center gap-2 shadow-xl shadow-primary/20",
                step === 1 && !isStep1Valid ? "opacity-50 cursor-not-allowed" : "hover:bg-primary/80"
              )}
            >
              Continue
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button 
              onClick={() => onCreate(formData)}
              className="px-10 py-3 bg-primary text-white rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-primary/80 transition-all shadow-xl shadow-primary/20"
            >
              Create Policy
            </button>
          )}
        </div>
      </motion.div>
    </div>
  );
}
