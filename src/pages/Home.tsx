import React from 'react';
import { motion } from 'motion/react';
import { Shield, Zap, Target, Lock, ChevronRight, Play, CheckCircle2, Activity, Globe, Cpu, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import Logo from '../components/Logo';

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

const stagger = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function Home() {
  return (
    <div className="relative overflow-hidden">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 lg:pt-32 lg:pb-48 tech-grid">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none overflow-hidden">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 blur-[120px] rounded-full" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-accent/10 blur-[120px] rounded-full" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="mb-12 flex justify-center"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full" />
                <Logo size={120} className="relative text-primary drop-shadow-[0_0_15px_rgba(30,64,175,0.5)]" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold tracking-widest uppercase mb-8"
            >
              <Zap className="w-3 h-3" />
              Next-Gen XDR Platform
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-[0.9] mb-8 uppercase"
            >
              Stealth Defense.<br />
              <span className="text-primary">Absolute</span> Visibility.
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-lg md:text-xl text-muted max-w-2xl mx-auto mb-12 leading-relaxed"
            >
              Kurohitsu is the elite XDR and Antivirus platform for enterprises that demand zero-latency protection and deep endpoint intelligence.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link to="/demo" className="w-full sm:w-auto px-8 py-4 bg-primary text-white font-bold rounded-full hover:neon-glow transition-all duration-300 flex items-center justify-center gap-2 group">
                Request Enterprise Demo
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/dashboard" className="w-full sm:w-auto px-8 py-4 bg-white/5 border border-white/10 text-white font-bold rounded-full hover:bg-white/10 transition-all duration-300 flex items-center justify-center gap-2">
                <Play className="w-4 h-4 fill-current" />
                See Live Console
              </Link>
            </motion.div>
          </div>

          {/* Dashboard Preview Mockup */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="mt-24 relative"
          >
            <div className="relative rounded-2xl border border-white/10 bg-black/50 backdrop-blur-xl overflow-hidden shadow-2xl shadow-primary/10">
              <div className="h-12 border-b border-white/10 flex items-center px-6 gap-2">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-white/10" />
                  <div className="w-3 h-3 rounded-full bg-white/10" />
                  <div className="w-3 h-3 rounded-full bg-white/10" />
                </div>
                <div className="ml-4 text-[10px] font-mono text-muted uppercase tracking-widest">Kurohitsu Console v4.2.0 // System Status: Optimal</div>
              </div>
              <img 
                src="https://picsum.photos/seed/cybersecurity/1600/900" 
                alt="Kurohitsu Dashboard" 
                className="w-full opacity-40 grayscale"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-8 w-full max-w-5xl">
                  {[
                    { label: 'Threats Blocked', value: '1.2M+', icon: Shield },
                    { label: 'Avg Response Time', value: '< 2ms', icon: Zap },
                    { label: 'Active Endpoints', value: '450k', icon: Activity },
                    { label: 'Global Nodes', value: '124', icon: Globe },
                  ].map((stat, i) => (
                    <div key={i} className="glass p-6 rounded-xl border-white/5">
                      <stat.icon className="w-5 h-5 text-primary mb-4" />
                      <div className="text-2xl font-black mb-1">{stat.value}</div>
                      <div className="text-[10px] uppercase tracking-widest text-muted font-bold">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust Block */}
      <section className="py-20 border-y border-white/5 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs font-bold uppercase tracking-[0.3em] text-muted mb-12">Trusted by Global Security Leaders</p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-30 grayscale">
            {['FORTUNE 500', 'GLOBAL BANK', 'TECH GIANT', 'GOV AGENCY', 'CYBER UNIT'].map((brand) => (
              <span key={brand} className="text-2xl font-black tracking-tighter">{brand}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Core Benefits */}
      <section className="py-32 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-black tracking-tighter uppercase mb-8">
                Why Security Teams<br />
                <span className="text-primary text-stroke">Choose Kurohitsu</span>
              </h2>
              <div className="space-y-8">
                {[
                  {
                    title: 'Real-Time Behavioral AI',
                    desc: 'Our engine doesn\'t just look for signatures. It analyzes intent, blocking zero-day threats before they execute.',
                    icon: Cpu
                  },
                  {
                    title: 'Zero-Impact Agent',
                    desc: 'A lightweight 5MB agent that consumes less than 1% CPU. Protection that doesn\'t slow down your workforce.',
                    icon: Zap
                  },
                  {
                    title: 'Automated Remediation',
                    desc: 'Self-healing endpoints that automatically isolate threats and roll back unauthorized changes in milliseconds.',
                    icon: Target
                  }
                ].map((benefit, i) => (
                  <motion.div 
                    key={i}
                    variants={fadeIn}
                    initial="initial"
                    whileInView="animate"
                    viewport={{ once: true }}
                    className="flex gap-6"
                  >
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                      <benefit.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-2">{benefit.title}</h3>
                      <p className="text-muted leading-relaxed">{benefit.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-3xl border border-white/10 bg-gradient-to-br from-primary/10 to-transparent p-8">
                <div className="w-full h-full rounded-2xl border border-white/5 bg-black/40 backdrop-blur-sm flex flex-col p-6">
                  <div className="flex justify-between items-center mb-8">
                    <span className="text-xs font-mono text-primary">LIVE_THREAT_FEED</span>
                    <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                  </div>
                  <div className="space-y-4 font-mono text-[10px]">
                    {[
                      { time: '03:22:41', event: 'UNAUTHORIZED_ACCESS_ATTEMPT', status: 'BLOCKED', target: 'EP-4421' },
                      { time: '03:22:43', event: 'MALWARE_SIGNATURE_DETECTED', status: 'QUARANTINED', target: 'EP-9012' },
                      { time: '03:22:45', event: 'BEHAVIORAL_ANOMALY', status: 'ISOLATED', target: 'EP-1102' },
                      { time: '03:22:47', event: 'RANSOMWARE_HEURISTIC', status: 'PREVENTED', target: 'EP-5567' },
                    ].map((log, i) => (
                      <div key={i} className="p-3 rounded border border-white/5 bg-white/[0.02] flex justify-between items-center">
                        <div className="flex gap-4">
                          <span className="text-muted">{log.time}</span>
                          <span className="text-white font-bold">{log.event}</span>
                        </div>
                        <span className="text-primary">{log.status}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Section */}
      <section className="py-32 bg-white/[0.01]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-black tracking-tighter uppercase mb-4">The Evolution of Defense</h2>
            <p className="text-muted">Legacy systems are reactive. Kurohitsu is predictive.</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="p-10 rounded-3xl border border-white/5 bg-white/[0.02]">
              <h3 className="text-2xl font-bold mb-8 text-muted">Legacy Antivirus</h3>
              <ul className="space-y-6">
                {['Signature-based detection', 'High performance overhead', 'Manual incident response', 'Siloed data visibility', 'Reactive to known threats'].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-muted/60">
                    <X className="w-5 h-5 text-red-500/50" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="p-10 rounded-3xl border border-primary/20 bg-primary/5 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4">
                <div className="px-3 py-1 bg-primary text-[10px] font-black uppercase tracking-widest rounded">Superior</div>
              </div>
              <h3 className="text-2xl font-bold mb-8">Kurohitsu XDR</h3>
              <ul className="space-y-6">
                {['Behavioral AI & Heuristics', 'Ultra-lightweight agent', 'Automated self-healing', 'Unified cross-layer visibility', 'Predictive threat hunting'].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-32">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-black tracking-tighter uppercase mb-12 text-center">Frequently Asked</h2>
          <div className="space-y-6">
            {[
              {
                q: "What is the performance impact on endpoints?",
                a: "Kurohitsu uses a proprietary kernel-level scanning engine that consumes less than 1% CPU and under 50MB of RAM, ensuring zero impact on user productivity."
              },
              {
                q: "How does it handle false positives?",
                a: "Our AI is trained on over 500 petabytes of clean and malicious data. We use a multi-stage verification process that reduces false positives by 99.8% compared to legacy EDRs."
              },
              {
                q: "Can it integrate with our existing SIEM?",
                a: "Yes. Kurohitsu provides native connectors for Splunk, Microsoft Sentinel, IBM QRadar, and a robust REST API for custom integrations."
              },
              {
                q: "How long does deployment take?",
                a: "Enterprise-wide deployment typically takes less than 24 hours using our cloud-native orchestration or your existing MDM tools."
              }
            ].map((faq, i) => (
              <div key={i} className="p-6 rounded-2xl border border-white/5 bg-white/[0.02]">
                <h4 className="text-lg font-bold mb-3">{faq.q}</h4>
                <p className="text-muted text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/10 blur-[150px] rounded-full -z-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase mb-8">
            Ready to Secure<br />
            <span className="text-primary">Your Future?</span>
          </h2>
          <p className="text-xl text-muted mb-12 max-w-2xl mx-auto">
            Join 2,000+ enterprises that trust Kurohitsu for their mission-critical defense.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/demo" className="w-full sm:w-auto px-12 py-5 bg-primary text-white font-black rounded-full hover:neon-glow transition-all duration-300 uppercase tracking-widest">
              Book Your Demo
            </Link>
            <Link to="/contact" className="w-full sm:w-auto px-12 py-5 border border-white/10 text-white font-black rounded-full hover:bg-white/5 transition-all duration-300 uppercase tracking-widest">
              Contact Sales
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
