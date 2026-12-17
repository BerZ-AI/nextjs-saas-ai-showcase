"use client";

import { useState } from "react";
import { Check, Minus, Sparkles } from "lucide-react";
import {
  COMPARISON_ROWS,
  SERVICE_PACKAGES,
  type ComparisonRow,
  type PackageTierId,
} from "@/lib/pricing";

interface PackageComparisonProps {
  selectedTier: PackageTierId;
  onSelectTier: (tier: PackageTierId) => void;
}

const CATEGORIES: Array<"All" | ComparisonRow["category"]> = [
  "All",
  "Architecture",
  "AI & Agents",
  "Automation",
  "Delivery",
];

function CellValue({ value }: { value: string | boolean }) {
  if (typeof value === "boolean") {
    return value ? (
      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-300">
        <Check className="h-3.5 w-3.5" />
      </span>
    ) : (
      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white/5 text-zinc-600">
        <Minus className="h-3.5 w-3.5" />
      </span>
    );
  }
  return <span className="font-mono text-xs font-medium text-zinc-200">{value}</span>;
}

export function PackageComparison({
  selectedTier,
  onSelectTier,
}: PackageComparisonProps) {
  const [activeCategory, setActiveCategory] =
    useState<(typeof CATEGORIES)[number]>("All");

  const filteredRows =
    activeCategory === "All"
      ? COMPARISON_ROWS
      : COMPARISON_ROWS.filter((row) => row.category === activeCategory);

  const handleChoosePackage = (tierId: PackageTierId) => {
    onSelectTier(tierId);
    const calcEl = document.getElementById("roi-calculator");
    if (calcEl && typeof calcEl.scrollIntoView === "function") {
      calcEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="packages" className="border-b border-white/8 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-widest text-indigo-300">
            01 // Fixed-Scope Engineering Sprints
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Transparent $5k–$10k+ Packages Built for Speed
          </h2>
          <p className="mt-4 text-base text-zinc-400">
            Select a sprint tier to pre-configure the live ROI &amp; quote estimator below.
            No hidden hourly billing or endless discovery phases.
          </p>
        </div>

        {/* Tier Cards */}
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {SERVICE_PACKAGES.map((pkg) => {
            const isSelected = selectedTier === pkg.id;
            return (
              <div
                key={pkg.id}
                className={`glass-panel glass-panel-hover relative flex flex-col justify-between rounded-2xl p-6 ${
                  pkg.highlighted
                    ? "border-indigo-500/45 ring-1 ring-indigo-500/30"
                    : ""
                } ${isSelected ? "ring-2 ring-cyan-400/70" : ""}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                      {pkg.deliveryWeeks}
                    </span>
                    {pkg.badge && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-indigo-400/30 bg-indigo-500/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-indigo-200">
                        <Sparkles className="h-3 w-3 text-cyan-300" />
                        {pkg.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-4 text-xl font-bold text-white">{pkg.name}</h3>
                  <p className="mt-1.5 text-sm text-zinc-400">{pkg.tagline}</p>

                  <div className="mt-5 flex items-baseline gap-2 border-b border-white/8 pb-5">
                    <span className="font-mono text-3xl font-bold text-white">
                      {pkg.priceLabel}
                    </span>
                    <span className="text-xs text-zinc-400">USD fixed sprint</span>
                  </div>

                  <p className="mt-4 text-xs font-medium text-cyan-200/90">
                    Ideal for: {pkg.idealFor}
                  </p>

                  <ul className="mt-4 space-y-2.5">
                    {pkg.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-zinc-300"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => handleChoosePackage(pkg.id)}
                  className={`mt-7 w-full rounded-xl px-4 py-3 text-sm font-semibold transition ${
                    isSelected
                      ? "bg-cyan-400 text-zinc-950 shadow-[0_0_24px_rgba(34,211,238,0.35)]"
                      : pkg.highlighted
                      ? "bg-gradient-to-r from-indigo-500 to-cyan-500 text-white hover:brightness-110"
                      : "border border-white/15 bg-white/5 text-white hover:bg-white/10"
                  }`}
                >
                  {isSelected ? "Selected in Estimator" : `Configure ${pkg.name}`}
                </button>
              </div>
            );
          })}
        </div>

        {/* Interactive Comparison Matrix */}
        <div className="glass-panel mt-14 overflow-hidden rounded-2xl">
          <div className="flex flex-col gap-4 border-b border-white/8 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-lg font-semibold text-white">
                Technical Capability Matrix
              </h3>
              <p className="text-xs text-zinc-400">
                Filter deliverables by engineering layer.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-lg px-3 py-1.5 font-mono text-xs transition ${
                    activeCategory === category
                      ? "bg-indigo-500/25 text-indigo-200 ring-1 ring-indigo-400/50"
                      : "bg-white/5 text-zinc-400 hover:bg-white/10 hover:text-zinc-200"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left">
              <thead>
                <tr className="border-b border-white/8 bg-white/[0.02] font-mono text-xs uppercase tracking-wider text-zinc-400">
                  <th className="px-6 py-3.5">Capability</th>
                  <th className="px-4 py-3.5">Layer</th>
                  <th className="px-4 py-3.5 text-center">Launchpad ($5k)</th>
                  <th className="px-4 py-3.5 text-center text-indigo-300">
                    Growth ($7.5k)
                  </th>
                  <th className="px-4 py-3.5 text-center">Enterprise ($10k+)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/6 text-sm">
                {filteredRows.map((row) => (
                  <tr
                    key={row.feature}
                    className="transition hover:bg-white/[0.02]"
                  >
                    <td className="px-6 py-3.5 font-medium text-zinc-200">
                      {row.feature}
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[11px] text-zinc-300">
                        {row.category}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-center">
                      <CellValue value={row.launchpad} />
                    </td>
                    <td className="px-4 py-3.5 text-center">
                      <CellValue value={row.growth} />
                    </td>
                    <td className="px-4 py-3.5 text-center">
                      <CellValue value={row.enterprise} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
