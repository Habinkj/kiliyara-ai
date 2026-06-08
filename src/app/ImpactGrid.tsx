import React from 'react';
import { Clock, Zap, Lock } from 'lucide-react';

export default function ImpactGrid() {
  return (
    <div className="w-full max-w-7xl mx-auto px-6 py-12">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Metric Card 1: The Time Save (DocuRoute) */}
        <div className="group relative overflow-hidden rounded-3xl bg-slate-50 border border-slate-200 p-8 hover:bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
          <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
            <Clock className="w-24 h-24 text-blue-600" />
          </div>
          <div className="relative z-10">
            <p className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-2">Projected Efficiency</p>
            <h3 className="text-5xl md:text-6xl font-black text-slate-900 tracking-tighter mb-4">
              20<span className="text-blue-600">+</span><span className="text-2xl text-slate-500 font-bold ml-1">hrs</span>
            </h3>
            <p className="text-lg font-bold text-slate-900 mb-2">Operational Drag Eliminated</p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Autonomous extraction of dense manufacturing schema completely bypasses manual procurement search cycles per operator, per week.
            </p>
          </div>
        </div>

        {/* Metric Card 2: The Speed (Market Engine) */}
        <div className="group relative overflow-hidden rounded-3xl bg-slate-50 border border-slate-200 p-8 hover:bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
          <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
            <Zap className="w-24 h-24 text-blue-600" />
          </div>
          <div className="relative z-10">
            <p className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-2">Systemic Latency</p>
            <h3 className="text-5xl md:text-6xl font-black text-slate-900 tracking-tighter mb-4">
              &lt;45<span className="text-2xl text-slate-500 font-bold ml-1">ms</span>
            </h3>
            <p className="text-lg font-bold text-slate-900 mb-2">Algorithmic Execution</p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Deterministic routing logic and trained FinBERT weights ensure immediate market API triggers without computational hesitation.
            </p>
          </div>
        </div>

        {/* Metric Card 3: The Security (Architecture) */}
        <div className="group relative overflow-hidden rounded-3xl bg-slate-950 border border-slate-800 p-8 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
          <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
            <Lock className="w-24 h-24 text-white" />
          </div>
          <div className="relative z-10">
            <p className="text-sm font-bold uppercase tracking-widest text-blue-400 mb-2">Data Sovereignty</p>
            <h3 className="text-5xl md:text-6xl font-black text-white tracking-tighter mb-4">
              100<span className="text-blue-500">%</span>
            </h3>
            <p className="text-lg font-bold text-white mb-2">On-Premise Privacy</p>
            <p className="text-sm text-slate-400 leading-relaxed">
              Local vector indexing guarantees absolute data isolation. Your institutional knowledge never touches public LLM training sets.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}