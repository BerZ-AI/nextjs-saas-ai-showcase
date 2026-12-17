"use client";

import { ArrowDownRight, Calculator, Clock, DollarSign, TrendingUp } from "lucide-react";
import {
  SERVICE_PACKAGES,
  type DeliverySpeed,
  type EstimatorInput,
  type EstimatorResult,
  type PackageTierId,
} from "@/lib/pricing";

interface RoiCalculatorProps {
  input: EstimatorInput;
  result: EstimatorResult;
  onChange: (next: EstimatorInput) => void;
}

function formatCurrency(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

export function RoiCalculator({ input, result, onChange }: RoiCalculatorProps) {
  const updateField = <K extends keyof EstimatorInput>(
    key: K,
    value: EstimatorInput[K]
  ) => {
    onChange({ ...input, [key]: value });
  };

  const handleAttachQuote = () => {
    const contactEl = document.getElementById("contact");
    if (contactEl && typeof contactEl.scrollIntoView === "function") {
      contactEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  const roiBarPercent = Math.min(100, Math.max(8, Math.round(result.annualRoiPercent / 6)));

  return (
    <section id="roi-calculator" className="border-b border-white/8 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-widest text-cyan-300">
            02 // Interactive Quote &amp; ROI Engine
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Real-Time Project Estimator &amp; Payback Calculator
          </h2>
          <p className="mt-4 text-base text-zinc-400">
            Model your Web + AI build scope and quantify operational savings before
            booking a call. Your configuration attaches directly to the webhook brief.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Controls Panel */}
          <div className="glass-panel rounded-2xl p-6 sm:p-8 lg:col-span-7">
            <div className="flex items-center gap-2 border-b border-white/8 pb-4">
              <Calculator className="h-4 w-4 text-indigo-300" />
              <h3 className="text-base font-semibold text-white">
                Scope &amp; Operational Parameters
              </h3>
            </div>

            <div className="mt-6 space-y-6">
              {/* Base Tier */}
              <div>
                <label className="block font-mono text-xs uppercase tracking-wider text-zinc-400">
                  Architecture Tier
                </label>
                <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  {SERVICE_PACKAGES.map((pkg) => (
                    <button
                      key={pkg.id}
                      type="button"
                      onClick={() => updateField("tier", pkg.id as PackageTierId)}
                      className={`rounded-xl border px-3.5 py-2.5 text-left transition ${
                        input.tier === pkg.id
                          ? "border-cyan-400/70 bg-cyan-500/15 text-white"
                          : "border-white/10 bg-white/[0.03] text-zinc-300 hover:border-white/25"
                      }`}
                    >
                      <div className="text-xs font-semibold">{pkg.name}</div>
                      <div className="mt-0.5 font-mono text-[11px] text-zinc-400">
                        Base {pkg.priceLabel}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* AI Workflows & Integrations Sliders */}
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <div className="flex items-center justify-between text-xs">
                    <label
                      htmlFor="ai-workflows"
                      className="font-mono uppercase tracking-wider text-zinc-400"
                    >
                      AI Agents / RAG Pipelines
                    </label>
                    <span className="font-mono font-bold text-cyan-300">
                      {input.aiWorkflows}
                    </span>
                  </div>
                  <input
                    id="ai-workflows"
                    type="range"
                    min={1}
                    max={6}
                    value={input.aiWorkflows}
                    onChange={(e) => updateField("aiWorkflows", Number(e.target.value))}
                    className="studio-slider mt-3 w-full"
                  />
                  <div className="mt-1 flex justify-between font-mono text-[10px] text-zinc-500">
                    <span>1 core</span>
                    <span>6 orchestrated</span>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs">
                    <label
                      htmlFor="integrations"
                      className="font-mono uppercase tracking-wider text-zinc-400"
                    >
                      API &amp; Webhook Syncs
                    </label>
                    <span className="font-mono font-bold text-indigo-300">
                      {input.integrations}
                    </span>
                  </div>
                  <input
                    id="integrations"
                    type="range"
                    min={1}
                    max={10}
                    value={input.integrations}
                    onChange={(e) => updateField("integrations", Number(e.target.value))}
                    className="studio-slider mt-3 w-full"
                  />
                  <div className="mt-1 flex justify-between font-mono text-[10px] text-zinc-500">
                    <span>1 webhook</span>
                    <span>10 systems</span>
                  </div>
                </div>
              </div>

              {/* Delivery Speed */}
              <div>
                <span className="block font-mono text-xs uppercase tracking-wider text-zinc-400">
                  Delivery Cadence
                </span>
                <div className="mt-2.5 grid grid-cols-2 gap-3">
                  {(
                    [
                      {
                        id: "standard",
                        title: "Standard Sprint",
                        sub: "Optimal cost efficiency",
                      },
                      {
                        id: "accelerated",
                        title: "Accelerated (+20%)",
                        sub: "Priority 30% faster ship",
                      },
                    ] as { id: DeliverySpeed; title: string; sub: string }[]
                  ).map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => updateField("speed", option.id)}
                      className={`rounded-xl border px-4 py-2.5 text-left transition ${
                        input.speed === option.id
                          ? "border-indigo-400/70 bg-indigo-500/15 text-white"
                          : "border-white/10 bg-white/[0.03] text-zinc-300 hover:border-white/25"
                      }`}
                    >
                      <div className="text-xs font-semibold">{option.title}</div>
                      <div className="text-[11px] text-zinc-400">{option.sub}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* ROI Assumptions */}
              <div className="border-t border-white/8 pt-5">
                <p className="font-mono text-xs uppercase tracking-wider text-emerald-300">
                  ROI Assumptions (Team Impact)
                </p>
                <div className="mt-4 grid gap-5 sm:grid-cols-3">
                  <div>
                    <div className="flex justify-between text-xs">
                      <label htmlFor="hours-saved" className="text-zinc-300">
                        Hours Saved / wk
                      </label>
                      <span className="font-mono font-bold text-white">
                        {input.hoursSavedPerWeek}h
                      </span>
                    </div>
                    <input
                      id="hours-saved"
                      type="range"
                      min={5}
                      max={80}
                      step={5}
                      value={input.hoursSavedPerWeek}
                      onChange={(e) =>
                        updateField("hoursSavedPerWeek", Number(e.target.value))
                      }
                      className="studio-slider mt-2.5 w-full"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs">
                      <label htmlFor="hourly-rate" className="text-zinc-300">
                        Team Rate ($/hr)
                      </label>
                      <span className="font-mono font-bold text-white">
                        ${input.hourlyRate}
                      </span>
                    </div>
                    <input
                      id="hourly-rate"
                      type="range"
                      min={25}
                      max={180}
                      step={5}
                      value={input.hourlyRate}
                      onChange={(e) => updateField("hourlyRate", Number(e.target.value))}
                      className="studio-slider mt-2.5 w-full"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs">
                      <label htmlFor="tool-spend" className="text-zinc-300">
                        SaaS Replaced/mo
                      </label>
                      <span className="font-mono font-bold text-white">
                        ${input.replacedToolSpendMonthly}
                      </span>
                    </div>
                    <input
                      id="tool-spend"
                      type="range"
                      min={0}
                      max={2500}
                      step={100}
                      value={input.replacedToolSpendMonthly}
                      onChange={(e) =>
                        updateField("replacedToolSpendMonthly", Number(e.target.value))
                      }
                      className="studio-slider mt-2.5 w-full"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Live Output Panel */}
          <div className="glass-panel flex flex-col justify-between rounded-2xl border-indigo-500/30 p-6 sm:p-8 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                  Estimated Investment
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-300">
                  <Clock className="h-3 w-3" />
                  {result.deliveryWeeks} Weeks Delivery
                </span>
              </div>

              <div
                data-testid="estimate-range"
                className="mt-3 font-mono text-3xl font-bold tracking-tight text-white sm:text-4xl"
              >
                {formatCurrency(result.minCost)} – {formatCurrency(result.maxCost)}
              </div>
              <p className="mt-1 text-xs text-zinc-400">
                Midpoint fixed-sprint target:{" "}
                <span className="font-mono text-zinc-200">
                  {formatCurrency(result.midpointCost)}
                </span>
              </p>

              <div className="mt-6 grid grid-cols-2 gap-3.5">
                <div className="rounded-xl border border-white/8 bg-white/[0.03] p-4">
                  <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase text-zinc-400">
                    <DollarSign className="h-3.5 w-3.5 text-emerald-400" />
                    Monthly Savings
                  </div>
                  <div
                    data-testid="monthly-savings"
                    className="mt-1.5 font-mono text-xl font-bold text-emerald-300"
                  >
                    {formatCurrency(result.monthlyTotalSavings)}
                  </div>
                </div>

                <div className="rounded-xl border border-white/8 bg-white/[0.03] p-4">
                  <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase text-zinc-400">
                    <Clock className="h-3.5 w-3.5 text-cyan-400" />
                    Payback Period
                  </div>
                  <div
                    data-testid="payback-months"
                    className="mt-1.5 font-mono text-xl font-bold text-cyan-300"
                  >
                    {result.paybackMonths} mo
                  </div>
                </div>
              </div>

              {/* 12-Month ROI Bar */}
              <div className="mt-5 rounded-xl border border-white/8 bg-white/[0.03] p-4">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-xs font-medium text-zinc-300">
                    <TrendingUp className="h-4 w-4 text-indigo-300" />
                    12-Month Net ROI
                  </span>
                  <span
                    data-testid="annual-roi"
                    className="font-mono text-lg font-bold text-indigo-300"
                  >
                    {result.annualRoiPercent > 0 ? `+${result.annualRoiPercent}%` : `${result.annualRoiPercent}%`}
                  </span>
                </div>
                <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-cyan-400 to-emerald-400 transition-all duration-300"
                    style={{ width: `${roiBarPercent}%` }}
                  />
                </div>
                <div className="mt-2.5 flex justify-between text-xs text-zinc-400">
                  <span>12-Mo Net Value:</span>
                  <span className="font-mono font-semibold text-white">
                    {formatCurrency(result.twelveMonthNetValue)}
                  </span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleAttachQuote}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 px-5 py-3.5 text-sm font-semibold text-white shadow-[0_0_28px_rgba(99,102,241,0.35)] transition hover:brightness-110"
            >
              Attach Quote to Webhook Brief
              <ArrowDownRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
