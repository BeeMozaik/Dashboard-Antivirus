import React, { createContext, useContext, useState, useEffect } from 'react';

// Types
export interface Incident {
  id: string;
  title: string;
  severity: 'Critical' | 'High' | 'Medium' | 'Low';
  status: 'Investigating' | 'Resolved' | 'Open' | 'Mitigated';
  target: string;
  time: string;
  analyst: string;
  description?: string;
}

export interface Endpoint {
  id: string;
  name: string;
  type: 'Server' | 'Workstation' | 'Network' | 'Mobile';
  os: string;
  ip: string;
  status: 'Online' | 'Offline';
  security: 'Secure' | 'Warning' | 'At Risk' | 'Compromised';
  cpu: string;
  ram: string;
  lastSeen: string;
  domain: string;
  agent: string;
}

export interface Pipeline {
  id: string;
  name: string;
  status: 'Active' | 'Warning' | 'Paused';
  rate: string;
  latency: string;
  source: 'Cloud' | 'On-Prem' | 'Network' | 'Agent';
}

export interface Policy {
  id: string;
  name: string;
  description: string;
  type: 'Workstation' | 'Server' | 'Global';
  status: 'Active' | 'Draft' | 'Testing';
  lastModified: string;
  assignedEndpoints: number;
  settings: {
    antiMalware: boolean;
    antiMalwareSensitivity: 'Low' | 'Medium' | 'High' | 'Aggressive';
    realTimeScan: boolean;
    heuristicAnalysis: boolean;
    
    firewall: boolean;
    firewallStealthMode: boolean;
    blockIncoming: boolean;
    allowCommonPorts: boolean;
    
    edr: boolean;
    behavioralMonitoring: boolean;
    processIsolation: boolean;
    networkSandboxing: boolean;
    
    deviceControl: boolean;
    blockUsb: boolean;
    readOnlyUsb: boolean;
    allowEncryptedOnly: boolean;
    
    webProtection: boolean;
    phishingProtection: boolean;
    maliciousUrlBlocking: boolean;
    downloadScanning: boolean;
  };
}

interface AppContextType {
  incidents: Incident[];
  endpoints: Endpoint[];
  pipelines: Pipeline[];
  policies: Policy[];
  resolveIncident: (id: string) => void;
  isolateEndpoint: (id: string) => void;
  addPipeline: (pipeline: Omit<Pipeline, 'id'>) => void;
  togglePipeline: (id: string) => void;
  updatePolicy: (id: string, updates: Partial<Policy>) => void;
  createPolicy: (policy: Omit<Policy, 'id' | 'lastModified' | 'assignedEndpoints'>) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [incidents, setIncidents] = useState<Incident[]>([
    { id: 'INC-2026-8842', title: 'Ransomware Heuristic Detected', severity: 'Critical', status: 'Investigating', target: 'SRV-PROD-01', time: '2m ago', analyst: 'Hari Prasetyo' },
    { id: 'INC-2026-8841', title: 'Suspicious PowerShell Execution', severity: 'High', status: 'Open', target: 'LAPTOP-WKS-99', time: '15m ago', analyst: 'Unassigned' },
    { id: 'INC-2026-8840', title: 'Brute Force Attempt', severity: 'Medium', status: 'Mitigated', target: 'GATEWAY-04', time: '1h ago', analyst: 'System' },
    { id: 'INC-2026-8839', title: 'Unauthorized API Access', severity: 'High', status: 'Investigating', target: 'CLOUD-API-01', time: '2h ago', analyst: 'Hari Prasetyo' },
  ]);

  const [endpoints, setEndpoints] = useState<Endpoint[]>([
    { id: 'EP-PROD-01', name: 'SRV-PROD-01', type: 'Server', os: 'Ubuntu 22.04 LTS', ip: '10.0.4.10', status: 'Online', security: 'At Risk', cpu: '42%', ram: '8.2GB', lastSeen: 'Just now', domain: 'PROD.LOCAL', agent: 'v2.4.1' },
    { id: 'EP-USER-99', name: 'LAPTOP-WKS-99', type: 'Workstation', os: 'Windows 11 Pro', ip: '192.168.1.44', status: 'Online', security: 'Compromised', cpu: '88%', ram: '14.5GB', lastSeen: '2m ago', domain: 'CORP.LOCAL', agent: 'v2.3.9' },
    { id: 'EP-GATE-04', name: 'GATEWAY-04', type: 'Network', os: 'KuroOS Core', ip: '10.0.0.1', status: 'Online', security: 'Secure', cpu: '12%', ram: '2.1GB', lastSeen: 'Just now', domain: 'NET.LOCAL', agent: 'v2.4.1' },
    { id: 'EP-DEV-02', name: 'DEV-BOX-ALPHA', type: 'Workstation', os: 'macOS Sonoma', ip: '172.16.0.5', status: 'Online', security: 'Secure', cpu: '24%', ram: '16.0GB', lastSeen: '5m ago', domain: 'DEV.LOCAL', agent: 'v2.4.0' },
    { id: 'EP-DB-PRIM', name: 'DC-PRIMARY', type: 'Server', os: 'Windows Server 2022', ip: '10.0.4.5', status: 'Offline', security: 'Secure', cpu: '0%', ram: '0GB', lastSeen: '2h ago', domain: 'PROD.LOCAL', agent: 'v2.4.1' },
  ]);

  const [pipelines, setPipelines] = useState<Pipeline[]>([
    { id: 'PIPE-01', name: 'AWS CloudTrail', status: 'Active', rate: '4.2k eps', latency: '12ms', source: 'Cloud' },
    { id: 'PIPE-02', name: 'Corporate Syslog', status: 'Active', rate: '12.8k eps', latency: '45ms', source: 'On-Prem' },
    { id: 'PIPE-03', name: 'Netflow V9', status: 'Warning', rate: '2.1k eps', latency: '850ms', source: 'Network' },
  ]);

  const [policies, setPolicies] = useState<Policy[]>([
    { 
      id: 'POL-01', 
      name: 'Standard Workstation Policy', 
      description: 'Default protection for all corporate laptops and desktops.',
      type: 'Workstation',
      status: 'Active',
      lastModified: '2026-04-01',
      assignedEndpoints: 124,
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
    },
    { 
      id: 'POL-02', 
      name: 'High-Security Server Policy', 
      description: 'Strict enforcement for production servers and domain controllers.',
      type: 'Server',
      status: 'Active',
      lastModified: '2026-03-15',
      assignedEndpoints: 12,
      settings: { 
        antiMalware: true, 
        antiMalwareSensitivity: 'Aggressive',
        realTimeScan: true,
        heuristicAnalysis: true,
        firewall: true, 
        firewallStealthMode: true,
        blockIncoming: true,
        allowCommonPorts: false,
        edr: true, 
        behavioralMonitoring: true,
        processIsolation: true,
        networkSandboxing: true,
        deviceControl: true, 
        blockUsb: true,
        readOnlyUsb: false,
        allowEncryptedOnly: true,
        webProtection: false,
        phishingProtection: false,
        maliciousUrlBlocking: false,
        downloadScanning: false
      }
    },
    { 
      id: 'POL-03', 
      name: 'Legacy System Policy', 
      description: 'Reduced enforcement for older systems requiring compatibility.',
      type: 'Global',
      status: 'Testing',
      lastModified: '2026-04-05',
      assignedEndpoints: 5,
      settings: { 
        antiMalware: true, 
        antiMalwareSensitivity: 'Low',
        realTimeScan: true,
        heuristicAnalysis: false,
        firewall: false, 
        firewallStealthMode: false,
        blockIncoming: false,
        allowCommonPorts: true,
        edr: true, 
        behavioralMonitoring: false,
        processIsolation: false,
        networkSandboxing: false,
        deviceControl: false, 
        blockUsb: false,
        readOnlyUsb: false,
        allowEncryptedOnly: false,
        webProtection: false,
        phishingProtection: false,
        maliciousUrlBlocking: false,
        downloadScanning: false
      }
    },
  ]);

  const resolveIncident = (id: string) => {
    setIncidents(prev => prev.map(inc => inc.id === id ? { ...inc, status: 'Resolved' } : inc));
  };

  const isolateEndpoint = (id: string) => {
    setEndpoints(prev => prev.map(ep => ep.id === id ? { ...ep, security: 'Compromised', status: 'Offline' } : ep));
  };

  const addPipeline = (pipeline: Omit<Pipeline, 'id'>) => {
    const newPipe = { ...pipeline, id: `PIPE-0${pipelines.length + 1}` };
    setPipelines(prev => [...prev, newPipe]);
  };

  const togglePipeline = (id: string) => {
    setPipelines(prev => prev.map(p => p.id === id ? { ...p, status: p.status === 'Paused' ? 'Active' : 'Paused' } : p));
  };

  const updatePolicy = (id: string, updates: Partial<Policy>) => {
    setPolicies(prev => prev.map(p => p.id === id ? { ...p, ...updates } : p));
  };

  const createPolicy = (policy: Omit<Policy, 'id' | 'lastModified' | 'assignedEndpoints'>) => {
    const newPolicy: Policy = {
      ...policy,
      id: `POL-0${policies.length + 1}`,
      lastModified: new Date().toISOString().split('T')[0],
      assignedEndpoints: 0
    };
    setPolicies(prev => [...prev, newPolicy]);
  };

  return (
    <AppContext.Provider value={{ incidents, endpoints, pipelines, policies, resolveIncident, isolateEndpoint, addPipeline, togglePipeline, updatePolicy, createPolicy }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
