import { Link } from 'react-router-dom';
import { User } from 'firebase/auth';
import { Heart, Sparkles, Send, ShieldCheck, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

interface HomeProps {
  user: User | null;
}

export default function Home({ user }: HomeProps) {
  return (
    <div className="min-h-screen bg-editorial-bg text-editorial-text selection:bg-editorial-accent/20">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-editorial-bg/80 backdrop-blur-md border-b border-editorial-border">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-editorial-text text-white flex items-center justify-center font-serif-alt italic text-2xl rounded-sm shadow-sm">N</div>
            <span className="text-sm font-bold tracking-[0.2em] uppercase hidden sm:block">NikahYuk <span className="text-editorial-accent italic ml-1">Studio</span></span>
          </div>
          <div className="flex items-center gap-6">
            {user ? (
              <Link 
                to="/dashboard" 
                className="text-xs font-bold uppercase tracking-widest hover:text-editorial-accent transition-colors"
              >
                Dashboard
              </Link>
            ) : (
              <Link 
                to="/login" 
                className="bg-editorial-text text-white px-8 py-3 text-xs font-bold uppercase tracking-widest hover:bg-black transition-all"
              >
                Sign In
              </Link>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-40 pb-24 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-[11px] uppercase tracking-[0.4em] font-bold text-editorial-accent mb-8">Established 2026</p>
            <h1 className="text-6xl lg:text-8xl font-display font-bold leading-[0.95] mb-10">
              The Art of <span className="font-serif-alt italic font-normal text-editorial-accent">Digital</span> Celebration
            </h1>
            <p className="text-lg text-editorial-text/70 mb-12 max-w-md leading-relaxed font-sans font-light">
              Create sophisticated, editorial-style wedding invitations that capture the essence of your love story with timeless elegance.
            </p>
            <div className="flex flex-col sm:flex-row gap-6">
              <Link 
                to={user ? "/create" : "/login"} 
                className="inline-flex items-center justify-center bg-editorial-text text-white px-10 py-5 text-sm font-bold uppercase tracking-[0.2em] hover:bg-black transition-all shadow-xl shadow-black/10"
              >
                Create Invitation
              </Link>
              <div className="flex items-center gap-3 px-8 py-5 border border-editorial-border text-xs font-bold uppercase tracking-widest bg-white">
                <ShieldCheck className="w-4 h-4 text-editorial-accent" />
                Premium Quality
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-[4/5] bg-white p-6 shadow-2xl relative z-10 border border-editorial-border">
              <div className="w-full h-full border border-editorial-card-border p-8 flex flex-col items-center justify-center text-center">
                <img 
                  src="https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1000&auto=format&fit=crop" 
                  alt="Wedding Sample" 
                  className="absolute inset-0 w-full h-full object-cover opacity-20"
                />
                <div className="relative z-10">
                  <p className="text-[10px] uppercase tracking-[0.5em] text-editorial-accent font-bold mb-10">Save the Date</p>
                  <h3 className="text-6xl font-serif-alt italic mb-4">Aditya & Sarah</h3>
                  <div className="h-[1px] w-12 bg-editorial-accent mx-auto mb-6"></div>
                  <p className="text-xs uppercase tracking-widest font-bold">24 August 2026</p>
                </div>
              </div>
            </div>
            {/* Magazine-style decorative elements */}
            <div className="absolute -top-10 -left-10 text-[100px] font-serif-alt italic opacity-5 select-none font-bold">Issue #01</div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
