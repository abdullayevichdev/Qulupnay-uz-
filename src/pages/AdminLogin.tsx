import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Lock, ArrowRight, ShieldCheck } from 'lucide-react';

export const AdminLogin = ({ onLogin }: { onLogin: () => void }) => {
  const [code, setCode] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (code === '1980') {
      onLogin();
    } else {
      setError(true);
      setTimeout(() => setError(false), 2000);
      setCode('');
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-strawberry/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-chocolate/40 rounded-full blur-[120px] pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full bg-[#141414] border border-white/10 rounded-3xl p-10 shadow-2xl text-center relative z-10"
      >
        <div className="w-16 h-16 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center text-white mx-auto mb-8 shadow-inner">
          <ShieldCheck size={32} className="text-strawberry" />
        </div>
        
        <h1 className="text-2xl font-sans font-semibold text-white mb-2 tracking-tight">Admin Authentication</h1>
        <p className="text-white/40 text-sm mb-10 font-sans">Enter your secure access code to continue.</p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="relative">
            <input 
              type="password" 
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="••••"
              className={`w-full bg-[#0A0A0A] rounded-xl p-5 text-center text-3xl tracking-[1em] text-white border transition-all focus:outline-none ${error ? 'border-red-500/50 shadow-[0_0_15px_rgba(239,68,68,0.2)] animate-shake' : 'border-white/10 focus:border-strawberry/50 focus:shadow-[0_0_20px_rgba(220,38,38,0.15)]'}`}
              maxLength={4}
              autoFocus
            />
          </div>
          
          <button 
            type="submit"
            className="w-full bg-white text-black hover:bg-white/90 py-4 rounded-xl font-medium flex items-center justify-center gap-2 transition-all duration-300"
          >
            Authenticate
            <ArrowRight size={18} />
          </button>
        </form>

        <div className="mt-10 pt-6 border-t border-white/10">
          <p className="text-[10px] text-white/30 uppercase tracking-widest font-semibold font-mono">qulupnay.uz secure system</p>
        </div>
      </motion.div>
    </div>
  );
};
