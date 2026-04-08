import React from 'react';
import { motion } from 'motion/react';
import { Check, Shield, Zap, Target, Globe, Cpu, Layers, Database } from 'lucide-react';
import { Link } from 'react-router-dom';

const tiers = [
  {
    name: "Starter",
    price: "$49",
    description: "Essential protection for growing businesses and SMBs.",
    features: [
      "Next-Gen Antivirus (NGAV)",
      "Basic Behavioral Detection",
      "Up to 100 Endpoints",
      "7-Day Data Retention",
      "Email Support",
      "Standard Remediation"
    ],
    cta: "Start Trial",
    popular: false
  },
  {
    name: "Professional",
    price: "$199",
    description: "Advanced EDR and XDR capabilities for mid-market enterprises.",
    features: [
      "Full EDR Capabilities",
      "Cross-Layer XDR Engine",
      "Up to 1,000 Endpoints",
      "30-Day Data Retention",
      "24/7 Priority Support",
      "Automated Remediation",
      "Threat Hunting Console",
      "SIEM/SOAR Integrations"
    ],
    cta: "Get Started",
    popular: true
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "Unlimited scale and elite defense for global organizations.",
    features: [
      "Unlimited Endpoints",
      "1-Year Data Retention",
      "Dedicated Security Analyst",
      "Custom AI Model Training",
      "On-Premise Deployment Option",
      "Full API Access",
      "White-Glove Onboarding",
      "MSSP Multi-Tenant Support"
    ],
    cta: "Contact Sales",
    popular: false
  }
];

export default function Pricing() {
  return (
    <div className="bg-background">
      <section className="pt-32 pb-20 text-center relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 blur-[120px] rounded-full" />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter uppercase mb-8">
            Simple, Scalable<br />
            <span className="text-primary">Pricing</span>
          </h1>
          <p className="text-xl text-muted max-w-2xl mx-auto">
            Choose the level of protection that fits your organization. No hidden fees, no complex licensing.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {tiers.map((tier, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className={`p-10 rounded-3xl border ${tier.popular ? 'border-primary bg-primary/5' : 'border-white/5 bg-white/[0.02]'} relative flex flex-col`}
              >
                {tier.popular && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 px-4 py-1 bg-primary text-[10px] font-black uppercase tracking-widest rounded-full">
                    Most Popular
                  </div>
                )}
                
                <div className="mb-8">
                  <h3 className="text-2xl font-bold mb-2">{tier.name}</h3>
                  <p className="text-muted text-sm leading-relaxed">{tier.description}</p>
                </div>

                <div className="mb-8">
                  <div className="flex items-baseline gap-1">
                    <span className="text-5xl font-black">{tier.price}</span>
                    {tier.price !== "Custom" && <span className="text-muted text-sm">/endpoint/yr</span>}
                  </div>
                </div>

                <ul className="space-y-4 mb-12 flex-grow">
                  {tier.features.map((feature, j) => (
                    <li key={j} className="flex items-start gap-3 text-sm text-muted">
                      <Check className="w-5 h-5 text-primary flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <Link 
                  to={tier.name === "Enterprise" ? "/contact" : "/signup"}
                  className={`w-full py-4 rounded-full font-black uppercase tracking-widest text-center transition-all ${
                    tier.popular 
                      ? 'bg-primary text-white hover:neon-glow' 
                      : 'bg-white/5 text-white hover:bg-white/10'
                  }`}
                >
                  {tier.cta}
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ROI Section */}
      <section className="py-32 bg-white/[0.01] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-black tracking-tighter uppercase mb-4">The Kurohitsu ROI</h2>
            <p className="text-muted">Security is an investment, not a cost. See the impact on your bottom line.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-12">
            {[
              { label: 'Reduction in MTTR', value: '85%', desc: 'Automated remediation slashes response times from hours to milliseconds.' },
              { label: 'Cost Savings', value: '40%', desc: 'Consolidate AV, EDR, and XDR into a single, efficient platform.' },
              { label: 'Productivity Gain', value: '99%', desc: 'Ultra-lightweight agent ensures zero impact on workforce performance.' }
            ].map((roi, i) => (
              <div key={i} className="text-center">
                <div className="text-6xl font-black text-primary mb-4">{roi.value}</div>
                <h4 className="text-xl font-bold mb-4">{roi.label}</h4>
                <p className="text-muted text-sm leading-relaxed">{roi.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ CTA */}
      <section className="py-32 text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-8">Need a custom solution for your enterprise?</h2>
          <Link to="/contact" className="inline-flex items-center gap-2 text-primary font-black uppercase tracking-widest hover:gap-4 transition-all">
            Talk to our security architects <Zap className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
