import ImpactGrid from './ImpactGrid';
import React from 'react';
import ArchitectureDiagram from './ArchitectureDiagram';
import FloatingWhatsApp from './components/FloatingWhatsApp';

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 antialiased">
      {/* Navigation Header */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-slate-200 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl h-16 items-center justify-between px-6">
          <div className="text-xl font-black tracking-tight text-slate-900">
            KILIYARA <span className="text-blue-600">AI</span>
          </div>
          <nav className="hidden md:flex space-x-8 text-sm font-medium text-slate-600">
            <a href="#capabilities" className="hover:text-slate-900 transition">Capabilities</a>
            <a href="#cases" className="hover:text-slate-900 transition">Proven Cases</a>
            <a href="#approach" className="hover:text-slate-900 transition">Our Approach</a>
          </nav>
          <a 
            href="#contact" 
            className="rounded-lg bg-slate-950 px-4 py-2 text-sm font-bold text-white hover:bg-slate-800 transition"
          >
            REQUEST AUDIT
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <div className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-blue-700">
            Enterprise Grade AI Systems
          </div>
          <h1 className="mt-6 text-4xl font-extrabold tracking-tighter text-slate-900 sm:text-5xl md:text-6xl leading-[1.15]">
            Autonomous AI Infrastructure <br />
            For Heavy Industry &amp; Finance.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base md:text-lg leading-relaxed text-slate-600">
            We architect and deploy private, deterministic LLM agents that secure 
            institutional knowledge, automate legacy workflows, and accelerate commercial execution.
          </p>
          
          {/* FIXED: Buttons pulled cleanly inside the Hero container */}
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a 
              href="#contact" 
              className="rounded-xl bg-blue-600 px-6 py-3.5 text-base font-bold text-white shadow-sm hover:bg-blue-700 transition"
            >
              Book a Technical Audit
            </a>
            <a 
              href="#cases" 
              className="rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-base font-bold text-slate-700 shadow-sm hover:bg-slate-50 transition"
            >
              View Case Studies
            </a>
          </div>
        </div>
      </section>
      {/* ========================================= */}
      {/* THIS IS THE NEW LINE YOU ARE ADDING */}
      <ImpactGrid />
      {/* ========================================= */}
      {/* Production Stack Marquee / Trust Banner */}
      <section className="border-b border-slate-200 bg-slate-50 py-8">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-slate-400">
            Production Stack Architecture
          </p>
          <div className="mt-4 flex flex-wrap justify-center items-center gap-8 md:gap-16 text-sm font-black tracking-wider text-slate-400">
            <span>AWS ENTERPRISE</span>
            <span>CHROMADB</span>
            <span>FASTAPI / PYTHON</span>
            <span>POSTGRESQL</span>
            <span>OPENAI API</span>
          </div>
        </div>
      </section>

      {/* Case Deployments Section */}
      <section id="cases" className="py-20 md:py-28 border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-600">
              01 // Case Deployments
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Proven Operational Architectures
            </h2>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-2">
            {/* DocuRoute Case */}
            <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div>
                <div className="aspect-video w-full rounded-xl bg-slate-100 flex items-center justify-center border border-slate-200">
                  <span className="text-xs font-mono tracking-wider text-slate-400 uppercase">
                    [ Loom Facade: DocuRoute Demo ]
                  </span>
                </div>
                <h3 className="mt-6 text-xl font-extrabold text-slate-900">
                  DocuRoute: Industrial Catalog Copilot
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  A secure semantic processing pipeline engineered to parse unstructured multi-page 
                  industrial logs and equipment schema.
                </p>
                <ul className="mt-6 space-y-3 text-sm text-slate-700">
                  <li className="flex items-center gap-2">
                    <span className="text-blue-600 font-bold">✓</span> Optimized context windows using high-density vector indexing
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-blue-600 font-bold">✓</span> Strict on-premise privacy configuration ensuring total compliance
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-blue-600 font-bold">✓</span> Zero-hallucination guardrails engineered for exact operations
                  </li>
                </ul>
              </div>
            </div>

            {/* Market Engine Case */}
            <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div>
                <div className="aspect-video w-full rounded-xl bg-slate-100 flex items-center justify-center border border-slate-200">
                  <span className="text-xs font-mono tracking-wider text-slate-400 uppercase">
                    [ Loom Facade: Market Engine Demo ]
                  </span>
                </div>
                <h3 className="mt-6 text-xl font-extrabold text-slate-900">
                  Market Engine: Real-Time Intelligence
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  Automated market ingestion pipeline streaming active data metrics directly to 
                  execution engines without operational latency.
                </p>
                <ul className="mt-6 space-y-3 text-sm text-slate-700">
                  <li className="flex items-center gap-2">
                    <span className="text-blue-600 font-bold">✓</span> Sub-second textual analysis utilizing trained FinBERT weights
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-blue-600 font-bold">✓</span> Direct production API routing for absolute structural uptime
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-blue-600 font-bold">✓</span> Rule-bounded algorithmic safety logic operating 24/7
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Architecture Section */}
      <section id="capabilities" className="py-20 md:py-28 bg-slate-50 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-600">
              02 // System Architecture
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Deterministic Execution Pipelines
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm md:text-base text-slate-600">
              We avoid standard black-box wrappers. Every system is built on auditable, horizontally 
              scalable microservices designed for enterprise deployment.
            </p>
          </div>

          {/* MOUNTED COMPONENT: Placed right here replacing the gap */}
          <div className="mt-12">
            <ArchitectureDiagram />
          </div>
        </div>
      </section>

      {/* Footer / Final CTA Section */}
      <section id="contact" className="bg-slate-950 py-20 text-white">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-blue-400">
            System Assessment
          </p>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl">
            Ready to eliminate your core <br />
            operational dependencies?
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-sm md:text-base text-slate-400 leading-relaxed">
            Schedule an introductory structural infrastructure evaluation. We identify bottlenecks, 
            audit security parameters, and blueprint integration points.
          </p>
          <div className="mt-10">
            <a 
              href="https://calendly.com" 
              target="_blank" 
              rel="noreferrer"
              className="inline-block rounded-xl bg-white px-8 py-4 text-base font-bold text-slate-950 shadow-md hover:bg-slate-100 transition"
            >
              Schedule Infrastructure Call
            </a>
          </div>
          <div className="mt-20 flex flex-wrap justify-between items-center border-t border-slate-800 pt-8 text-xs text-slate-500">
            <p>&copy; {new Date().getFullYear()} Kiliyara AI. All rights reserved.</p>
            <div className="flex space-x-6 mt-4 sm:mt-0">
              <a href="https://github.com" className="hover:text-white transition">GitHub</a>
              <a href="https://linkedin.com" className="hover:text-white transition">LinkedIn</a>
              <a href="https://x.com" className="hover:text-white transition">X (Twitter)</a>
            </div>
          </div>
        </div>
      </section>
      <FloatingWhatsApp />
    </div>
  );
}