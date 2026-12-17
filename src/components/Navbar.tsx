"use client";

import { ArrowUpRight, Sparkles, Terminal } from "lucide-react";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/8 bg-[#06070a]/75 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <a href="#top" className="group flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-indigo-500/40 bg-indigo-500/15 text-indigo-300 shadow-[0_0_20px_rgba(99,102,241,0.25)] transition group-hover:border-cyan-400/60 group-hover:text-cyan-200">
            <Terminal className="h-4 w-4" />
          </div>
          <div>
            <span className="font-mono text-sm font-bold tracking-wider text-white">
              BERZ<span className="text-indigo-400">{"//"}</span>LABS
            </span>
            <p className="hidden font-mono text-[10px] uppercase tracking-widest text-zinc-400 sm:block">
              Full-Stack &amp; AI Systems
            </p>
          </div>
        </a>

        <nav className="hidden items-center gap-7 text-sm text-zinc-300 md:flex">
          <a href="#packages" className="transition hover:text-white">
            Packages
          </a>
          <a href="#roi-calculator" className="transition hover:text-white">
            ROI &amp; Quote
          </a>
          <a href="#case-studies" className="transition hover:text-white">
            Case Studies
          </a>
          <a href="#contact" className="transition hover:text-white">
            Webhook Brief
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <span className="hidden items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 font-mono text-xs text-emerald-300 lg:inline-flex">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            2 Sprint Slots Open
          </span>
          <a
            href="#roi-calculator"
            className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-indigo-500 to-cyan-500 px-3.5 py-2 text-xs font-semibold text-white shadow-[0_0_24px_rgba(99,102,241,0.35)] transition hover:brightness-110 sm:text-sm"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Estimate Build
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </header>
  );
}
