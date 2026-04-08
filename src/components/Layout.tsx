import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Shield, Menu, X, ChevronRight, Github, Twitter, Linkedin } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/src/lib/utils';

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const location = useLocation();
  const isDashboard = location.pathname.startsWith('/dashboard');

  if (isDashboard) {
    return <div className="min-h-screen bg-background">{children}</div>;
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-background/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <div className="flex items-center gap-2">
              <Link to="/" className="flex items-center gap-2 group">
                <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center group-hover:neon-glow transition-all duration-300">
                  <Shield className="text-white w-6 h-6" />
                </div>
                <span className="text-2xl font-bold tracking-tighter uppercase">Kurohitsu</span>
              </Link>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              <Link to="/features" className="text-sm font-medium text-muted hover:text-white transition-colors">Features</Link>
              <Link to="/xdr" className="text-sm font-medium text-muted hover:text-white transition-colors">XDR</Link>
              <Link to="/pricing" className="text-sm font-medium text-muted hover:text-white transition-colors">Pricing</Link>
              <Link to="/dashboard" className="px-5 py-2.5 bg-white text-black text-sm font-bold rounded-full hover:bg-primary hover:text-white transition-all duration-300">
                Launch Console
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 text-muted hover:text-white">
                {isMenuOpen ? <X /> : <Menu />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-white/5 bg-background"
            >
              <div className="px-4 py-6 space-y-4">
                <Link to="/features" className="block text-lg font-medium text-muted" onClick={() => setIsMenuOpen(false)}>Features</Link>
                <Link to="/xdr" className="block text-lg font-medium text-muted" onClick={() => setIsMenuOpen(false)}>XDR</Link>
                <Link to="/pricing" className="block text-lg font-medium text-muted" onClick={() => setIsMenuOpen(false)}>Pricing</Link>
                <Link to="/dashboard" className="block px-6 py-3 bg-primary text-white text-center font-bold rounded-lg" onClick={() => setIsMenuOpen(false)}>
                  Launch Console
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <main className="flex-grow pt-20">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-background border-t border-white/5 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <Shield className="text-primary w-6 h-6" />
                <span className="text-xl font-bold tracking-tighter uppercase">Kurohitsu</span>
              </div>
              <p className="text-muted text-sm leading-relaxed">
                Next-generation XDR and Antivirus platform designed for the modern threat landscape. Stealth, intelligent, and automated.
              </p>
              <div className="flex gap-4">
                <Twitter className="w-5 h-5 text-muted hover:text-primary cursor-pointer transition-colors" />
                <Github className="w-5 h-5 text-muted hover:text-primary cursor-pointer transition-colors" />
                <Linkedin className="w-5 h-5 text-muted hover:text-primary cursor-pointer transition-colors" />
              </div>
            </div>
            
            <div>
              <h4 className="font-bold mb-6 uppercase text-xs tracking-widest text-muted">Platform</h4>
              <ul className="space-y-4 text-sm text-muted">
                <li><Link to="/features" className="hover:text-white transition-colors">Endpoint Security</Link></li>
                <li><Link to="/xdr" className="hover:text-white transition-colors">XDR Engine</Link></li>
                <li><Link to="/architecture" className="hover:text-white transition-colors">Architecture</Link></li>
                <li><Link to="/threat-intel" className="hover:text-white transition-colors">Threat Intelligence</Link></li>
                <li><Link to="/integrations" className="hover:text-white transition-colors">Integrations</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-6 uppercase text-xs tracking-widest text-muted">Company</h4>
              <ul className="space-y-4 text-sm text-muted">
                <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
                <li><Link to="/careers" className="hover:text-white transition-colors">Careers</Link></li>
                <li><Link to="/trust" className="hover:text-white transition-colors">Trust Center</Link></li>
                <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-6 uppercase text-xs tracking-widest text-muted">Newsletter</h4>
              <p className="text-sm text-muted mb-4">Get the latest threat research delivered to your inbox.</p>
              <div className="flex gap-2">
                <input 
                  type="email" 
                  placeholder="email@company.com" 
                  className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-primary w-full"
                />
                <button className="p-2 bg-primary rounded-lg hover:bg-primary/80 transition-colors">
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
          <div className="mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted">
            <p>© 2026 Kurohitsu Security. All rights reserved.</p>
            <div className="flex gap-8">
              <Link to="/privacy" className="hover:text-white">Privacy Policy</Link>
              <Link to="/terms" className="hover:text-white">Terms of Service</Link>
              <Link to="/cookies" className="hover:text-white">Cookie Policy</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
