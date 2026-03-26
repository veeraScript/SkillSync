import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Target, Shield, Globe } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0a0f1c] text-white pt-20 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden relative">
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-indigo-600/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-cyan-600/10 blur-[120px] pointer-events-none" />
      
      <div className="relative z-10 max-w-5xl mx-auto text-center">
        <motion.div initial={{opacity: 0, y: 30}} animate={{opacity: 1, y: 0}} transition={{duration: 0.8}}>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6">
            Unlock Your True <br/>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-cyan-400">Market Value.</span>
          </h1>
          <p className="mt-4 text-xl text-slate-400 max-w-2xl mx-auto mb-10">
            Stop guessing your worth. Our AI-powered intelligence engine benchmarks your skills against the Indian market instantly.
          </p>
          <div className="flex justify-center gap-4">
            <Link to="/benchmark" className="bg-gradient-to-r from-indigo-600 to-cyan-500 hover:opacity-90 shadow-lg shadow-indigo-500/20 text-white px-8 py-4 rounded-full font-semibold flex items-center gap-2 transition-all hover:scale-105">
              Start Benchmarking <ChevronRight className="w-5 h-5" />
            </Link>
          </div>
        </motion.div>

        <motion.div initial={{opacity: 0, scale: 0.9}} animate={{opacity: 1, scale: 1}} transition={{duration: 0.8, delay: 0.2}} className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-slate-900/50 backdrop-blur-sm border border-white/5 p-8 rounded-3xl text-left hover:border-white/10 transition-colors">
            <Target className="w-10 h-10 text-indigo-400 mb-6" />
            <h3 className="text-xl font-bold mb-3">Precision AI Estimates</h3>
            <p className="text-slate-400">Receive pinpoint salary estimates adjusted dynamically for your exact level and team scope.</p>
          </div>
          <div className="bg-slate-900/50 backdrop-blur-sm border border-white/5 p-8 rounded-3xl text-left hover:border-white/10 transition-colors">
            <Globe className="w-10 h-10 text-cyan-400 mb-6" />
            <h3 className="text-xl font-bold mb-3">City-wise Analytics</h3>
            <p className="text-slate-400">Determine how relocating from Bengaluru to Pune or Hyderabad changes your compensation scale.</p>
          </div>
          <div className="bg-slate-900/50 backdrop-blur-sm border border-white/5 p-8 rounded-3xl text-left hover:border-white/10 transition-colors">
            <Shield className="w-10 h-10 text-emerald-400 mb-6" />
            <h3 className="text-xl font-bold mb-3">Skill ROI Timelines</h3>
            <p className="text-slate-400">See exactly what learning a new skill (like LLMs or Cloud Architecture) adds to your 5-year ROI.</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
