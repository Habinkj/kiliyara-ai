'use client';

import React, { useState } from 'react';
import { Server, Cpu, Database, Activity, ShieldCheck, Zap, AlertTriangle, RefreshCw } from 'lucide-react';

type WorkloadType = 'rag' | 'finance' | 'lightweight' | 'ratelimit';

interface WorkloadDetails {
  id: WorkloadType;
  label: string;
  desc: string;
  latency: string;
  efficiency: string;
  status: string;
  activeNodes: string[];
}

export default function ArchitectureDiagram() {
  const [activeWorkload, setActiveWorkload] = useState<WorkloadType>('rag');

  const workloads: Record<WorkloadType, WorkloadDetails> = {
    rag: {
      id: 'rag',
      label: 'Unstructured Catalog Processing',
      desc: 'Complex heavy RAG parsing of dense industrial specs via semantic chunking.',
      latency: '340ms',
      efficiency: '94%',
      status: 'Verified Intent Match',
      activeNodes: ['edge', 'gateway', 'langgraph', 'chromadb', 'postgres']
    },
    finance: {
      id: 'finance',
      label: 'Real-Time Financial Sentiment',
      desc: 'Asynchronous market execution executing via trained FinBERT weights and Dhan API.',
      latency: '45ms',
      efficiency: '99%',
      status: 'Sub-second Order Emitted',
      activeNodes: ['edge', 'gateway', 'langgraph', 'dhan', 'postgres']
    },
    lightweight: {
      id: 'lightweight',
      label: 'General Account Query',
      desc: 'Lightweight, direct LLM routing fallback to optimize total API token burn.',
      latency: '110ms',
      efficiency: '60%',
      status: 'Direct Route Cleared',
      activeNodes: ['edge', 'gateway', 'langgraph', 'postgres']
    },
    ratelimit: {
      id: 'ratelimit',
      label: 'System Rate Limit Event',
      desc: 'Simulated 3rd-party HTTP 429 trigger activating isolation fallback loops.',
      latency: '890ms (Retry)',
      efficiency: '100% Retained',
      status: 'Fallback Circuit Active',
      activeNodes: ['edge', 'gateway', 'postgres']
    }
  };

  const current = workloads[activeWorkload];
  const isNodeActive = (nodeId: string) => current.activeNodes.includes(nodeId);

  return (
    <div className="w-full max-w-5xl mx-auto mt-12 bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden font-sans">
      
      {/* This style block powers the "Stripe-style" flowing data lines.
        It moves the stroke dashoffset to create a continuous flow effect. 
      */}
      <style>{`
        .flow-line {
          stroke-dasharray: 8 8;
          animation: data-flow 1s linear infinite;
        }
        @keyframes data-flow {
          from { stroke-dashoffset: 16; }
          to { stroke-dashoffset: 0; }
        }
      `}</style>

      {/* Dynamic Header */}
      <div className="p-6 border-b border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold text-slate-900 tracking-tight">
            Deterministic Execution Topology
          </h3>
          <p className="text-sm text-slate-600 mt-0.5">
            Select a workload to view active intent-routing pathways.
          </p>
        </div>
        <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-100 px-3 py-1.5 rounded-lg text-xs font-semibold text-emerald-800">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          Enterprise State: Active
        </div>
      </div>

      {/* Control Navigation Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 border-b border-slate-100 bg-white p-2 gap-1 relative z-20">
        {(Object.keys(workloads) as WorkloadType[]).map((key) => (
          <button
            key={key}
            onClick={() => setActiveWorkload(key)}
            className={`px-4 py-3 text-left rounded-xl transition text-xs font-bold tracking-tight border ${
              activeWorkload === key
                ? 'bg-blue-600 text-white border-blue-600 shadow-md'
                : 'bg-white text-slate-600 border-transparent hover:bg-slate-50 hover:border-slate-200'
            }`}
          >
            {workloads[key].label}
          </button>
        ))}
      </div>

      {/* Core Architectural Board with SVG Data Flow Overlay */}
      <div className="p-8 md:p-12 bg-white relative">
        
        {/* THE PIPELINE SVG:
          This draws the physical wires between the centers of your grid columns.
          z-0 keeps it under the boxes.
        */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none hidden md:block z-0" preserveAspectRatio="none">
          {/* L1 to L2: Edge to Gateway */}
          <line x1="12.5%" y1="50%" x2="37.5%" y2="50%" strokeWidth="3" 
            className={`${isNodeActive('gateway') ? 'stroke-blue-500 flow-line' : 'stroke-slate-100'}`} />
          
          {/* L2 to L3: Gateway to LangGraph */}
          <line x1="37.5%" y1="50%" x2="62.5%" y2="50%" strokeWidth="3" 
            className={`${isNodeActive('langgraph') ? 'stroke-blue-500 flow-line' : 'stroke-slate-100'}`} />

          {/* L3 to L4 (Top): LangGraph to ChromaDB */}
          <path d="M 62.5% 50% C 75% 50%, 75% 20%, 87.5% 20%" fill="none" strokeWidth="3" 
            className={`${isNodeActive('chromadb') ? 'stroke-blue-500 flow-line' : 'stroke-slate-100'}`} />

          {/* L3 to L4 (Middle): LangGraph to Dhan API */}
          <line x1="62.5%" y1="50%" x2="87.5%" y2="50%" strokeWidth="3" 
            className={`${isNodeActive('dhan') ? 'stroke-blue-500 flow-line' : 'stroke-slate-100'}`} />

          {/* L3 to L4 (Bottom): LangGraph/Gateway to Postgres */}
          <path d="M 62.5% 50% C 75% 50%, 75% 80%, 87.5% 80%" fill="none" strokeWidth="3" 
            className={`${isNodeActive('postgres') && activeWorkload !== 'ratelimit' ? 'stroke-blue-500 flow-line' : 'stroke-slate-100'}`} />
            
          {/* Rate Limit Fallback Bypass: Gateway directly to Postgres */}
          <path d="M 37.5% 50% C 37.5% 90%, 75% 90%, 87.5% 80%" fill="none" strokeWidth="3" 
            className={`${activeWorkload === 'ratelimit' ? 'stroke-amber-400 flow-line' : 'hidden'}`} />
        </svg>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 items-stretch relative z-10">
          
          {/* Layer 1: Next.js Client */}
          <div className={`flex flex-col justify-between border bg-white p-5 rounded-2xl transition duration-300 shadow-sm ${
            isNodeActive('edge') ? 'border-blue-500 ring-4 ring-blue-50' : 'border-slate-200 opacity-60'
          }`}>
            <div>
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">L01 // Client Edge</span>
                <Activity className={`w-4 h-4 ${isNodeActive('edge') ? 'text-blue-600' : 'text-slate-300'}`} />
              </div>
              <h4 className="text-sm font-black text-slate-900 mt-3">Next.js Client</h4>
              <p className="text-xs text-slate-500 mt-1">Vercel Global Edge</p>
            </div>
            <div className={`mt-6 pt-3 border-t text-[11px] font-medium ${isNodeActive('edge') ? 'border-blue-100 text-blue-700' : 'border-slate-100 text-slate-500'}`}>
              Input Emitted
            </div>
          </div>

          {/* Layer 2: FastAPI Gateway */}
          <div className={`flex flex-col justify-between border bg-white p-5 rounded-2xl transition duration-300 shadow-sm ${
            isNodeActive('gateway') ? 'border-blue-500 ring-4 ring-blue-50' : 'border-slate-200 opacity-60'
          }`}>
            <div>
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">L02 // Gateway</span>
                <Server className={`w-4 h-4 ${isNodeActive('gateway') ? 'text-blue-600' : 'text-slate-300'}`} />
              </div>
              <h4 className="text-sm font-black text-slate-900 mt-3">FastAPI Engine</h4>
              <p className="text-xs text-slate-500 mt-1">Render Uvicorn</p>
            </div>
            <div className={`mt-6 pt-3 border-t text-[11px] font-medium ${isNodeActive('gateway') ? 'border-blue-100 text-blue-700' : 'border-slate-100 text-slate-500'}`}>
              Pydantic Verified
            </div>
          </div>

          {/* Layer 3: LangGraph State Machine */}
          <div className={`flex flex-col justify-between border bg-white p-5 rounded-2xl transition duration-300 shadow-sm ${
            isNodeActive('langgraph') ? 'border-blue-500 ring-4 ring-blue-50' : 'border-slate-200 opacity-60'
          }`}>
            <div>
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">L03 // Logic Frame</span>
                <Cpu className={`w-4 h-4 ${isNodeActive('langgraph') ? 'text-blue-600' : 'text-slate-300'}`} />
              </div>
              <h4 className="text-sm font-black text-slate-900 mt-3">LangGraph</h4>
              <p className="text-xs text-slate-500 mt-1">Intent Classification</p>
            </div>
            <div className={`mt-6 pt-3 border-t text-[11px] font-medium ${isNodeActive('langgraph') ? 'border-blue-100 text-blue-700' : 'border-slate-100 text-slate-500'}`}>
              Routing Intent
            </div>
          </div>

          {/* Layer 4: Infrastructure Clusters */}
          <div className="space-y-4 flex flex-col justify-between py-2">
            {/* ChromaDB Node */}
            <div className={`border bg-white p-3.5 rounded-xl transition duration-300 shadow-sm flex items-center justify-between ${
              isNodeActive('chromadb') ? 'border-blue-500 ring-4 ring-blue-50' : 'border-slate-200 opacity-60'
            }`}>
              <div className="flex items-center gap-3">
                <Database className={`w-4 h-4 ${isNodeActive('chromadb') ? 'text-blue-600' : 'text-slate-400'}`} />
                <div>
                  <h5 className="text-xs font-bold text-slate-900">ChromaDB</h5>
                  <p className="text-[10px] text-slate-500">Vector Matrix</p>
                </div>
              </div>
              <span className={`text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded font-mono ${isNodeActive('chromadb') ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-500'}`}>RAG</span>
            </div>

            {/* Financial Target Node */}
            <div className={`border bg-white p-3.5 rounded-xl transition duration-300 shadow-sm flex items-center justify-between ${
              isNodeActive('dhan') ? 'border-blue-500 ring-4 ring-blue-50' : 'border-slate-200 opacity-60'
            }`}>
              <div className="flex items-center gap-3">
                <Zap className={`w-4 h-4 ${isNodeActive('dhan') ? 'text-blue-600' : 'text-slate-400'}`} />
                <div>
                  <h5 className="text-xs font-bold text-slate-900">Dhan API</h5>
                  <p className="text-[10px] text-slate-500">FinBERT Feed</p>
                </div>
              </div>
              <span className={`text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded font-mono ${isNodeActive('dhan') ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-500'}`}>EXEC</span>
            </div>

            {/* PostgreSQL Audit Node */}
            <div className={`border bg-white p-3.5 rounded-xl transition duration-300 shadow-sm flex items-center justify-between ${
              isNodeActive('postgres') ? activeWorkload === 'ratelimit' ? 'border-amber-500 ring-4 ring-amber-50' : 'border-blue-500 ring-4 ring-blue-50' : 'border-slate-200 opacity-60'
            }`}>
              <div className="flex items-center gap-3">
                <ShieldCheck className={`w-4 h-4 ${isNodeActive('postgres') ? activeWorkload === 'ratelimit' ? 'text-amber-600' : 'text-blue-600' : 'text-slate-400'}`} />
                <div>
                  <h5 className="text-xs font-bold text-slate-900">PostgreSQL</h5>
                  <p className="text-[10px] text-slate-500">Audit Ledger</p>
                </div>
              </div>
              <span className={`text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded font-mono ${isNodeActive('postgres') ? activeWorkload === 'ratelimit' ? 'bg-amber-100 text-amber-700' : 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-500'}`}>DB</span>
            </div>
          </div>
        </div>

        {/* Rate Limit Fallback Warning */}
        {activeWorkload === 'ratelimit' && (
          <div className="mt-8 flex items-center gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900 relative z-20">
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />
            <div>
              <span className="font-bold">HTTP 429 Intercepted:</span> External API spiked. The gateway bypassed the routing logic and wrote the failed telemetry directly to the Postgres ledger to prevent data loss.
            </div>
          </div>
        )}
      </div>

      {/* Real-time Telemetry Footer */}
      <div className="grid grid-cols-1 sm:grid-cols-3 border-t border-slate-200 bg-slate-50 px-6 py-4 gap-4 text-center sm:text-left relative z-20">
        <div className="border-b sm:border-b-0 sm:border-r border-slate-200 pb-3 sm:pb-0 sm:pr-4">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Current Intent Action</span>
          <p className="text-xs font-bold text-slate-900 mt-1 truncate">{current.desc}</p>
        </div>
        <div className="border-b sm:border-b-0 sm:border-r border-slate-200 pb-3 sm:pb-0 sm:pr-4">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Dynamic Pipeline Metrics</span>
          <div className="flex items-center justify-center sm:justify-start gap-4 mt-1 font-mono text-xs text-slate-700">
            <span>Latency: <strong className="text-slate-900 font-bold">{current.latency}</strong></span>
            <span>Efficiency: <strong className="text-slate-900 font-bold">{current.efficiency}</strong></span>
          </div>
        </div>
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Transaction Status</span>
          <p className={`text-xs font-mono font-bold mt-1 flex items-center justify-center sm:justify-start gap-1.5 ${activeWorkload === 'ratelimit' ? 'text-amber-600' : 'text-blue-600'}`}>
            <RefreshCw className={`w-3 h-3 ${activeWorkload === 'ratelimit' ? '' : 'animate-spin'}`} />
            {current.status}
          </p>
        </div>
      </div>
    </div>
  );
}