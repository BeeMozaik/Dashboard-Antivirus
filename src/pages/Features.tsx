import React from 'react';
import { motion } from 'motion/react';
import { 
  Shield, Zap, Target, Lock, Activity, 
  Cpu, Database, Globe, Terminal, 
  Search, Fingerprint, Radar, Layers,
  CheckCircle2, ArrowRight
} from 'lucide-react';
import { Link } from 'react-router-dom';

const features = [
  {
    title: "Endpoint Detection & Response (EDR)",
    desc: "Continuous monitoring and response to advanced threats at the endpoint level. Full visibility into process execution, network connections, and file system changes.",
    icon: Target,
    details: ["Kernel-level monitoring", "Process behavior analysis", "Memory forensics", "Automated isolation"]
  },
  {
    title: "Extended Detection (XDR)",
    desc: "Cross-layer correlation that unifies endpoint, network, and cloud telemetry into a single attack story. Break down silos and see the full kill chain.",
    icon: Layers,
    details: ["Cross-domain correlation", "Identity integration", "Cloud workload protection", "Network traffic analysis"]
  },
  {
    title: "Behavioral AI Engine",
    desc: "Our proprietary AI doesn't rely on signatures. It models normal behavior and detects anomalies in real-time, stopping zero-day exploits before they can execute.",
    icon: Cpu,
    details: ["Deep learning models", "Heuristic analysis", "Zero-day prevention", "Exploit protection"]
  },
  {
    title: "Automated Remediation",
    desc: "Reduce Mean Time to Respond (MTTR) with automated playbooks. Isolate infected hosts, kill malicious processes, and roll back changes automatically.",
    icon: Zap,
    details: ["One-click rollback", "Automated playbooks", "Host isolation", "Process termination"]
  },
  {
    title: "Threat Hunting Tools",
    desc: "Proactively search for hidden threats across your entire environment with a powerful query language and historical data lake.",
    icon: Search,
    details: ["Kurohitsu Query Language", "1-year data retention", "Indicator of Compromise (IoC) search", "Custom alerting"]
  },
  {
    title: "Global Threat Intelligence",
    desc: "Benefit from the Kurohitsu Global Network. Every threat detected globally strengthens your defense instantly through our cloud-native intelligence hub.",
    icon: Globe,
    details: ["Real-time intel sharing", "Community-driven data", "Dark web monitoring", "Vulnerability mapping"]
  }
];

export default function Features() {
  return (
    <div className="bg-background">
      {/* Hero */}
      <section className="pt-32 pb-20 border-b border-white/5 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[50%] h-[50%] bg-primary/10 blur-[120px] rounded-full" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter uppercase mb-8 leading-[0.9]">
              The Core of<br />
              <span className="text-primary">Elite Defense</span>
            </h1>
            <p className="text-xl text-muted leading-relaxed">
              Kurohitsu isn't just another security tool. It's a complete, intelligent ecosystem designed to outpace modern adversaries.
            </p>
          </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 rounded-3xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-all group"
              >
                <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-8 group-hover:neon-glow transition-all">
                  <feature.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
                <p className="text-muted text-sm leading-relaxed mb-8">{feature.desc}</p>
                <ul className="space-y-3">
                  {feature.details.map((detail, j) => (
                    <li key={j} className="flex items-center gap-2 text-xs font-bold text-muted/80">
                      <CheckCircle2 className="w-4 h-4 text-primary" />
                      {detail}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Deep Dive */}
      <section className="py-32 bg-white/[0.01] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="order-2 lg:order-1">
              <div className="p-8 rounded-3xl border border-white/10 bg-black/40 backdrop-blur-xl">
                <div className="flex items-center gap-2 mb-8">
                  <Terminal className="w-4 h-4 text-primary" />
                  <span className="text-[10px] font-bold uppercase tracking-widest text-muted">Kurohitsu_Architecture.sys</span>
                </div>
                <div className="space-y-6">
                  <div className="p-4 rounded-xl border border-white/5 bg-white/[0.02]">
                    <div className="text-xs font-bold text-primary mb-2 uppercase">Layer 0: Kernel Protection</div>
                    <p className="text-xs text-muted leading-relaxed">Direct integration with OS kernel for zero-latency monitoring and tamper-proof protection.</p>
                  </div>
                  <div className="p-4 rounded-xl border border-white/5 bg-white/[0.02]">
                    <div className="text-xs font-bold text-accent mb-2 uppercase">Layer 1: Behavioral AI</div>
                    <p className="text-xs text-muted leading-relaxed">Real-time analysis of process intent using local deep-learning models optimized for performance.</p>
                  </div>
                  <div className="p-4 rounded-xl border border-white/5 bg-white/[0.02]">
                    <div className="text-xs font-bold text-orange-500 mb-2 uppercase">Layer 2: Cloud Correlation</div>
                    <p className="text-xs text-muted leading-relaxed">Global telemetry correlation to identify distributed attack patterns across your entire infrastructure.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-4xl md:text-5xl font-black tracking-tighter uppercase mb-8">
                Built for<br />
                <span className="text-primary">Extreme Performance</span>
              </h2>
              <p className="text-lg text-muted leading-relaxed mb-8">
                Most security platforms slow down your business. Kurohitsu is built from the ground up in Rust and C++ for maximum efficiency.
              </p>
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <div className="text-4xl font-black mb-1">5MB</div>
                  <div className="text-[10px] uppercase tracking-widest text-muted font-bold">Agent Size</div>
                </div>
                <div>
                  <div className="text-4xl font-black mb-1">{'<'}1%</div>
                  <div className="text-[10px] uppercase tracking-widest text-muted font-bold">CPU Overhead</div>
                </div>
                <div>
                  <div className="text-4xl font-black mb-1">2ms</div>
                  <div className="text-[10px] uppercase tracking-widest text-muted font-bold">Detection Latency</div>
                </div>
                <div>
                  <div className="text-4xl font-black mb-1">100%</div>
                  <div className="text-[10px] uppercase tracking-widest text-muted font-bold">Offline Protection</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-6xl font-black tracking-tighter uppercase mb-8">Ready to see it in action?</h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/demo" className="w-full sm:w-auto px-12 py-5 bg-primary text-white font-black rounded-full hover:neon-glow transition-all uppercase tracking-widest">
              Request Demo
            </Link>
            <Link to="/pricing" className="w-full sm:w-auto px-12 py-5 border border-white/10 text-white font-black rounded-full hover:bg-white/5 transition-all uppercase tracking-widest">
              View Pricing
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
