"use client";

import { ArrowRight, Bot, Cpu, Layers, ShieldCheck, Zap } from "lucide-react";

const TELEMETRY_ITEMS = [
  { label: "Median Build Velocity", value: "3–5 Weeks", accent: "text-cyan-300" },
  { label: "Avg. Client Payback", value: "2.4 Months", accent: "text-emerald-300" },
  { label: "Engagement Range", value: "$5k – $10k+", accent: "text-indigo-300" },
  { label: "Lighthouse & Uptime", value: "98+ / 99.9%", accent: "text-zinc-100" },
];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden border-b border-white/8 pt-16 pb-20 sm:pt-24 sm:pb-28">
      {/* Ambient Radial Glows */}
      <div
        aria-hidden="true"
        className="animate-pulse-glow pointer-events-none absolute -top-36 left-1/2 h-[440px] w-[780px] -translate-x-1/2 rounded-full bg-gradient-to-r from-indigo-600/25 via-cyan-500/15 to-emerald-500/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Column */}
          <div className="lg:col-span-7">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-400/25 bg-indigo-500/10 px-3.5 py-1.5 font-mono text-xs text-indigo-200">
              <Zap className="h-3.5 w-3.5 text-cyan-300" />
              <span>AGENCY-GRADE NEXT.JS + AI + AUTOMATION SYSTEMS</span>
            </div>

            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl sm:leading-[1.06]">
              We engineer{" "}
              <span className="bg-gradient-to-r from-indigo-300 via-cyan-300 to-emerald-300 bg-clip-text text-transparent">
                autonomous SaaS
              </span>{" "}
              that pays for itself in weeks.
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
              Skip bloated 6-month retainers. We ship production Next.js platforms,
              deterministic AI agents, and webhook-driven operations for{" "}
              <span className="font-semibold text-white">$5,000–$10,000+</span> fixed-scope
              sprints—complete with automated tests and measurable ROI.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#roi-calculator"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-zinc-950 shadow-[0_0_30px_rgba(255,255,255,0.2)] transition hover:bg-zinc-200"
              >
                Launch ROI &amp; Quote Calculator
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#packages"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition hover:border-white/30 hover:bg-white/10"
              >
                Compare Packages
              </a>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {TELEMETRY_ITEMS.map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-white/8 bg-white/[0.025] px-3.5 py-3 backdrop-blur-md"
                >
                  <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                    {item.label}
                  </p>
                  <p className={`mt-1 font-mono text-base font-bold ${item.accent}`}>
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Live Architecture Preview Card */}
          <div className="lg:col-span-5">
            <div className="glass-panel relative overflow-hidden rounded-2xl p-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                  <span className="ml-2 font-mono text-xs text-zinc-400">
                    system-blueprint.ts
                  </span>
                </div>
                <span className="rounded-md border border-emerald-400/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase text-emerald-300">
                  Production Ready
                </span>
              </div>

              <div className="mt-5 space-y-3.5">
                <div className="flex items-start gap-3 rounded-xl border border-white/8 bg-white/[0.03] p-3.5">
                  <div className="rounded-lg bg-indigo-500/20 p-2 text-indigo-300">
                    <Layers className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-semibold text-white">
                        Next.js 16 + Edge UI
                      </p>
                      <span className="font-mono text-xs text-indigo-300">12ms TTFB</span>
                    </div>
                    <p className="mt-0.5 text-xs text-zinc-400">
                      App Router, TypeScript strict mode, glassmorphic design tokens.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-xl border border-white/8 bg-white/[0.03] p-3.5">
                  <div className="rounded-lg bg-cyan-500/20 p-2 text-cyan-300">
                    <Bot className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-semibold text-white">
                        Deterministic AI Agents
                      </p>
                      <span className="font-mono text-xs text-cyan-300">99.2% Schema</span>
                    </div>
                    <p className="mt-0.5 text-xs text-zinc-400">
                      Hybrid RAG retrieval, structured outputs &amp; automated evals.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-xl border border-white/8 bg-white/[0.03] p-3.5">
                  <div className="rounded-lg bg-emerald-500/20 p-2 text-emerald-300">
                    <Cpu className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-semibold text-white">
                        Webhook Event Bus
                      </p>
                      <span className="font-mono text-xs text-emerald-300">Idempotent</span>
                    </div>
                    <p className="mt-0.5 text-xs text-zinc-400">
                      Stripe, HubSpot, Slack &amp; custom REST/GraphQL orchestration.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between rounded-xl border border-indigo-400/20 bg-indigo-500/10 px-4 py-3">
                <div className="flex items-center gap-2 text-xs text-indigo-200">
                  <ShieldCheck className="h-4 w-4 text-emerald-300" />
                  <span>Full IP Ownership &amp; CI Test Suite Included</span>
                </div>
                <span className="font-mono text-xs font-semibold text-white">100%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Visual Product Showcase Mockup */}
        <div className="mt-14 overflow-hidden rounded-2xl border border-white/10 bg-zinc-950/60 p-2 shadow-[0_24px_80px_rgba(56,189,248,0.14)] backdrop-blur-md">
          <img
            src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/saas-hero.jpg`}
            alt="Autonomous SaaS & AI Lead Pipeline Dashboard Preview"
            className="h-auto w-full rounded-xl object-cover"
          />
        </div>
      </div>
    </section>
  );
}
