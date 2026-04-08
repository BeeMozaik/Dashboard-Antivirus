import React from 'react';
import { motion } from 'motion/react';
import { 
  Shield, Cpu, Database, Globe, Zap, 
  Layers, Server, Share2, ArrowRight,
  Lock, Activity, Terminal, Search
} from 'lucide-react';
import { Link } from 'react-router-dom';

const components = [
  {
    title: "1. Edge Collection (Kurohitsu Agent)",
    desc: "Lightweight Rust-based agents deployed on endpoints. Collects process telemetry, network flows, and file events.",
    tech: "Rust, Protobuf, mTLS",
    icon: Cpu
  },
  {
    title: "2. Ingestion Gateway",
    desc: "High-throughput Go-based collectors that validate, de-duplicate, and normalize incoming telemetry at the edge.",
    tech: "Go, gRPC, Load Balancers",
    icon: Server
  },
  {
    title: "3. Message Bus (The Buffer)",
    desc: "Distributed message queue to decouple ingestion from processing, ensuring zero data loss during traffic spikes.",
    tech: "Apache Kafka / Redpanda",
    icon: Share2
  },
  {
    title: "4. Stream Processing & Enrichment",
    desc: "Real-time enrichment of telemetry with GeoIP, Threat Intel (STIX/TAXII), and Asset Metadata.",
    tech: "Apache Flink / Spark Streaming",
    icon: Activity
  },
  {
    title: "5. Detection Engine (The Brain)",
    desc: "Multi-stage detection: Rule-based (Sigma/YARA), Behavioral AI, and Complex Event Correlation (CEP).",
    tech: "Python (PyTorch), Flink CEP",
    icon: Zap
  },
  {
    title: "6. Multi-Tier Storage (The Lake)",
    desc: "Hybrid storage strategy for search, analytics, and long-term compliance retention.",
    tech: "OpenSearch, ClickHouse, S3",
    icon: Database
  }
];

export default function Architecture() {
  return (
    <div className="bg-background min-h-screen">
      {/* Hero */}
      <section className="pt-32 pb-20 border-b border-white/5 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full tech-grid opacity-20" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-bold tracking-widest uppercase mb-6">
              System Design
            </div>
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter uppercase mb-8 leading-[0.9]">
              Scalable <span className="text-primary">XDR</span><br />
              Ingestion Pipeline
            </h1>
            <p className="text-xl text-muted leading-relaxed">
              Designed to ingest, process, and analyze petabytes of security telemetry with sub-second latency.
            </p>
          </div>
        </div>
      </section>

      {/* Architecture Diagram (Visual Representation) */}
      <section className="py-32 bg-white/[0.01]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative p-12 rounded-3xl border border-white/5 bg-black/40 backdrop-blur-xl overflow-hidden">
            <div className="absolute top-0 right-0 p-8">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-[10px] font-bold text-muted uppercase tracking-widest">Live Pipeline Status</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4 relative z-10">
              {components.map((comp, i) => (
                <div key={i} className="relative group">
                  <div className="p-6 rounded-2xl border border-white/5 bg-white/[0.02] h-full flex flex-col items-center text-center group-hover:border-primary/30 transition-all">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:neon-glow transition-all">
                      <comp.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-xs font-bold mb-2 uppercase tracking-tight leading-tight">{comp.title.split('(')[0]}</h3>
                    <div className="text-[8px] font-mono text-muted uppercase tracking-widest mt-auto">{comp.tech.split(',')[0]}</div>
                  </div>
                  {i < components.length - 1 && (
                    <div className="hidden lg:block absolute top-1/2 -right-2 -translate-y-1/2 z-20">
                      <ArrowRight className="w-4 h-4 text-primary/40" />
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Data Flow Description */}
            <div className="mt-20 grid lg:grid-cols-2 gap-20">
              <div className="space-y-12">
                {components.map((comp, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="flex gap-6"
                  >
                    <div className="text-2xl font-black text-primary/20">{String(i + 1).padStart(2, '0')}</div>
                    <div>
                      <h3 className="text-xl font-bold mb-2">{comp.title}</h3>
                      <p className="text-muted text-sm leading-relaxed mb-4">{comp.desc}</p>
                      <div className="inline-flex items-center gap-2 px-2 py-1 rounded bg-white/5 border border-white/10 text-[10px] font-mono text-accent">
                        <Terminal className="w-3 h-3" />
                        {comp.tech}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="space-y-8">
                <div className="p-8 rounded-3xl border border-white/10 bg-primary/5">
                  <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                    <Lock className="w-6 h-6 text-primary" />
                    Security & Compliance
                  </h3>
                  <ul className="space-y-4">
                    {[
                      { label: "End-to-End Encryption", desc: "mTLS for all agent-to-collector communication." },
                      { label: "Data Isolation", desc: "Multi-tenant architecture with logical data separation." },
                      { label: "Audit Logging", desc: "Full traceability of all access and configuration changes." },
                      { label: "Zero Trust Access", desc: "Identity-aware proxy for all internal service communication." }
                    ].map((item, i) => (
                      <li key={i} className="flex gap-4">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                        <div>
                          <div className="text-sm font-bold">{item.label}</div>
                          <div className="text-xs text-muted">{item.desc}</div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-8 rounded-3xl border border-white/10 bg-accent/5">
                  <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                    <Zap className="w-6 h-6 text-accent" />
                    Performance Targets
                  </h3>
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <div className="text-3xl font-black text-accent mb-1">10M+</div>
                      <div className="text-[10px] uppercase tracking-widest text-muted font-bold">Events / Sec</div>
                    </div>
                    <div>
                      <div className="text-3xl font-black text-accent mb-1">{'<'}500ms</div>
                      <div className="text-[10px] uppercase tracking-widest text-muted font-bold">End-to-End Latency</div>
                    </div>
                    <div>
                      <div className="text-3xl font-black text-accent mb-1">99.99%</div>
                      <div className="text-[10px] uppercase tracking-widest text-muted font-bold">Uptime SLA</div>
                    </div>
                    <div>
                      <div className="text-3xl font-black text-accent mb-1">PB Scale</div>
                      <div className="text-[10px] uppercase tracking-widest text-muted font-bold">Daily Ingestion</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-black tracking-tighter uppercase mb-8">Ready to build the future of security?</h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/contact" className="w-full sm:w-auto px-12 py-5 bg-primary text-white font-black rounded-full hover:neon-glow transition-all uppercase tracking-widest">
              Talk to an Architect
            </Link>
            <Link to="/demo" className="w-full sm:w-auto px-12 py-5 border border-white/10 text-white font-black rounded-full hover:bg-white/5 transition-all uppercase tracking-widest">
              Request Demo
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
