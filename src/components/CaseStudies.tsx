"use client";

import { useState } from "react";
import { Activity, ArrowRight, Cpu, Layers } from "lucide-react";
import { CASE_STUDIES } from "@/lib/pricing";

export function CaseStudies() {
  const [activeStudyId, setActiveStudyId] = useState(CASE_STUDIES[0].id);
  const [viewMode, setViewMode] = useState<"impact" | "architecture">("impact");

  const activeStudy =
    CASE_STUDIES.find((study) => study.id === activeStudyId) ?? CASE_STUDIES[0];

  return (
    <section id="case-studies" className="border-b border-white/8 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-widest text-emerald-300">
              03 // Proven Production Systems
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Interactive Case Studies &amp; Blueprints
            </h2>
            <p className="mt-4 text-base text-zinc-400">
              Inspect verified client outcomes and toggle between business KPIs and
              underlying system architecture.
            </p>
          </div>

          <div className="inline-flex rounded-xl border border-white/10 bg-white/[0.03] p-1">
            <button
              type="button"
              onClick={() => setViewMode("impact")}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
                viewMode === "impact"
                  ? "bg-indigo-500 text-white shadow"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              <Activity className="h-3.5 w-3.5" />
              Business KPIs
            </button>
            <button
              type="button"
              onClick={() => setViewMode("architecture")}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
                viewMode === "architecture"
                  ? "bg-cyan-500 text-zinc-950 shadow"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              <Cpu className="h-3.5 w-3.5" />
              Architecture Flow
            </button>
          </div>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* Selector Tabs */}
          <div className="space-y-3 lg:col-span-4">
            {CASE_STUDIES.map((study) => {
              const isSelected = study.id === activeStudy.id;
              return (
                <button
                  key={study.id}
                  type="button"
                  onClick={() => setActiveStudyId(study.id)}
                  className={`w-full rounded-2xl border p-5 text-left transition ${
                    isSelected
                      ? "glass-panel border-indigo-400/50 ring-1 ring-indigo-500/30"
                      : "border-white/8 bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.04]"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-cyan-300">
                      {study.clientType}
                    </span>
                    <span className="font-mono text-xs text-zinc-400">
                      {study.timeline}
                    </span>
                  </div>
                  <h3 className="mt-2 text-base font-semibold text-white">
                    {study.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-zinc-400">{study.tierUsed}</p>
                </button>
              );
            })}
          </div>

          {/* Detail Panel */}
          <div className="glass-panel rounded-2xl p-6 sm:p-8 lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/8 pb-5">
              <div>
                <span className="font-mono text-xs uppercase tracking-wider text-indigo-300">
                  {activeStudy.clientType} • {activeStudy.tierUsed}
                </span>
                <h3 className="mt-1 text-2xl font-bold text-white">
                  {activeStudy.title}
                </h3>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2 text-right">
                <div className="font-mono text-[10px] uppercase text-zinc-400">
                  Sprint Investment
                </div>
                <div className="font-mono text-base font-bold text-emerald-300">
                  {activeStudy.investment}
                </div>
              </div>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-zinc-300 sm:text-base">
              {activeStudy.summary}
            </p>

            {viewMode === "impact" ? (
              <div className="mt-7 grid gap-4 sm:grid-cols-3">
                {activeStudy.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-xl border border-white/8 bg-white/[0.03] p-4"
                  >
                    <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                      {metric.label}
                    </p>
                    <p className="mt-2 font-mono text-2xl font-bold text-white">
                      {metric.value}
                    </p>
                    <p className="mt-1 font-mono text-xs text-emerald-300">
                      {metric.delta}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                {activeStudy.architectureNodes.map((node, index) => (
                  <div
                    key={node.step}
                    className="flex items-start gap-3 rounded-xl border border-white/8 bg-white/[0.03] p-4"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-cyan-500/15 font-mono text-xs font-bold text-cyan-300">
                      {node.step}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-white">
                        <span>{node.layer}</span>
                        {index < activeStudy.architectureNodes.length - 1 && (
                          <ArrowRight className="h-3 w-3 text-zinc-500" />
                        )}
                      </div>
                      <p className="mt-1 text-xs text-zinc-400">{node.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-7 flex flex-wrap items-center gap-2 border-t border-white/8 pt-5">
              <span className="mr-1 inline-flex items-center gap-1 font-mono text-xs text-zinc-400">
                <Layers className="h-3.5 w-3.5" /> Stack:
              </span>
              {activeStudy.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-xs text-zinc-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
