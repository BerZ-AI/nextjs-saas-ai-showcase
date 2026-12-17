"use client";

import { useState } from "react";
import {
  CheckCircle2,
  Code2,
  Send,
  Settings2,
  Webhook,
  AlertCircle,
} from "lucide-react";
import type { EstimatorInput, EstimatorResult } from "@/lib/pricing";
import {
  buildWebhookPayload,
  dispatchWebhook,
  type WebhookDispatchResult,
} from "@/lib/webhook";

interface WebhookContactFormProps {
  estimatorInput: EstimatorInput;
  estimatorResult: EstimatorResult;
}

const DEFAULT_WEBHOOK_URL = process.env.NEXT_PUBLIC_WEBHOOK_URL || "";

export function WebhookContactForm({
  estimatorInput,
  estimatorResult,
}: WebhookContactFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [projectNotes, setProjectNotes] = useState("");

  const [showWebhookConfig, setShowWebhookConfig] = useState(false);
  const [webhookUrl, setWebhookUrl] = useState(DEFAULT_WEBHOOK_URL);
  const [authHeader, setAuthHeader] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<WebhookDispatchResult | null>(null);
  const [showPayload, setShowPayload] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setResult(null);

    const payload = buildWebhookPayload(
      { name, email, company, projectNotes },
      estimatorInput,
      estimatorResult
    );

    const dispatchResult = await dispatchWebhook(
      { url: webhookUrl, authHeader },
      payload
    );

    setResult(dispatchResult);
    setSubmitting(false);
  };

  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left Column: Brief Context + Webhook Config */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-widest text-indigo-300">
              04 // Webhook-Connected Intake
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Ship Your Project Brief
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
              Submit your inquiry with your live quote &amp; ROI model attached. Connect
              any Zapier, Make, n8n, Slack, or custom REST webhook endpoint—or test
              immediately in local demo mode.
            </p>

            {/* Attached Quote Summary */}
            <div className="glass-panel mt-7 rounded-2xl p-5">
              <div className="flex items-center justify-between border-b border-white/8 pb-3">
                <span className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                  Attached Estimator Snapshot
                </span>
                <span className="rounded-md bg-indigo-500/15 px-2 py-0.5 font-mono text-[11px] font-semibold uppercase text-indigo-300">
                  {estimatorInput.tier}
                </span>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-xs text-zinc-400">Investment Range</span>
                  <p className="font-mono font-bold text-white">
                    ${estimatorResult.minCost.toLocaleString()} – $
                    {estimatorResult.maxCost.toLocaleString()}
                  </p>
                </div>
                <div>
                  <span className="text-xs text-zinc-400">Projected ROI</span>
                  <p className="font-mono font-bold text-emerald-300">
                    +{estimatorResult.annualRoiPercent}% / yr
                  </p>
                </div>
                <div>
                  <span className="text-xs text-zinc-400">AI Workflows</span>
                  <p className="font-mono text-zinc-200">
                    {estimatorInput.aiWorkflows} agents
                  </p>
                </div>
                <div>
                  <span className="text-xs text-zinc-400">Timeline</span>
                  <p className="font-mono text-zinc-200">
                    {estimatorResult.deliveryWeeks} weeks
                  </p>
                </div>
              </div>
            </div>

            {/* Configurable Webhook Drawer */}
            <div className="mt-4 rounded-2xl border border-white/10 bg-white/[0.02] p-4">
              <button
                type="button"
                onClick={() => setShowWebhookConfig((prev) => !prev)}
                className="flex w-full items-center justify-between text-left text-xs font-semibold text-zinc-200"
              >
                <span className="inline-flex items-center gap-2">
                  <Settings2 className="h-4 w-4 text-cyan-300" />
                  Configure Webhook Endpoint
                </span>
                <span className="font-mono text-[11px] text-zinc-400">
                  {webhookUrl.trim() ? "Live URL Set" : "Demo Mode"}
                </span>
              </button>

              {showWebhookConfig && (
                <div className="mt-4 space-y-3 border-t border-white/8 pt-4">
                  <div>
                    <label
                      htmlFor="webhook-url"
                      className="block font-mono text-[11px] uppercase text-zinc-400"
                    >
                      Webhook POST URL
                    </label>
                    <input
                      id="webhook-url"
                      type="url"
                      value={webhookUrl}
                      onChange={(e) => setWebhookUrl(e.target.value)}
                      placeholder="https://hooks.zapier.com/hooks/catch/..."
                      className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#06070a] px-3 py-2 font-mono text-xs text-white placeholder:text-zinc-600 focus:border-cyan-400 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="webhook-auth"
                      className="block font-mono text-[11px] uppercase text-zinc-400"
                    >
                      Optional Authorization Header
                    </label>
                    <input
                      id="webhook-auth"
                      type="text"
                      value={authHeader}
                      onChange={(e) => setAuthHeader(e.target.value)}
                      placeholder="Bearer your-secret-token"
                      className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#06070a] px-3 py-2 font-mono text-xs text-white placeholder:text-zinc-600 focus:border-cyan-400 focus:outline-none"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Form */}
          <div className="glass-panel rounded-2xl p-6 sm:p-8 lg:col-span-7">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="lead-name"
                    className="block text-xs font-medium text-zinc-300"
                  >
                    Full Name *
                  </label>
                  <input
                    id="lead-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Rivera"
                    className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#06070a]/80 px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:border-indigo-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="lead-email"
                    className="block text-xs font-medium text-zinc-300"
                  >
                    Work Email *
                  </label>
                  <input
                    id="lead-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@company.com"
                    className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#06070a]/80 px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:border-indigo-400 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="lead-company"
                  className="block text-xs font-medium text-zinc-300"
                >
                  Company / Product URL
                </label>
                <input
                  id="lead-company"
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Acme AI Labs"
                  className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#06070a]/80 px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:border-indigo-400 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="lead-notes"
                  className="block text-xs font-medium text-zinc-300"
                >
                  Core Bottleneck or Target Launch Goal *
                </label>
                <textarea
                  id="lead-notes"
                  required
                  rows={4}
                  value={projectNotes}
                  onChange={(e) => setProjectNotes(e.target.value)}
                  placeholder="Describe your current workflow, target integrations, and what success looks like in 30 days..."
                  className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#06070a]/80 px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:border-indigo-400 focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-400">
                  <Webhook className="h-3.5 w-3.5 text-cyan-300" />
                  {webhookUrl.trim()
                    ? "Target: Custom Webhook Endpoint"
                    : "Target: Local Demo Mode"}
                </span>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 px-6 py-3 text-sm font-semibold text-white shadow-[0_0_24px_rgba(99,102,241,0.35)] transition hover:brightness-110 disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  {submitting ? "Dispatching..." : "Send Brief & Quote"}
                </button>
              </div>
            </form>

            {result && (
              <div
                role="status"
                className={`mt-6 rounded-xl border p-4 ${
                  result.ok
                    ? "border-emerald-500/35 bg-emerald-500/10 text-emerald-200"
                    : "border-rose-500/35 bg-rose-500/10 text-rose-200"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-2.5">
                    {result.ok ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
                    ) : (
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-300" />
                    )}
                    <div>
                      <p className="text-sm font-semibold">
                        {result.ok
                          ? `Brief Dispatched (${result.mode.toUpperCase()} • HTTP ${result.statusCode})`
                          : "Webhook Delivery Failed"}
                      </p>
                      <p className="mt-1 text-xs opacity-90">{result.message}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowPayload((prev) => !prev)}
                    className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-black/25 px-2.5 py-1 font-mono text-[11px] text-white hover:bg-black/40"
                  >
                    <Code2 className="h-3 w-3" />
                    {showPayload ? "Hide JSON" : "Inspect JSON"}
                  </button>
                </div>

                {showPayload && (
                  <pre className="mt-3 max-h-60 overflow-auto rounded-lg bg-[#06070a] p-3 font-mono text-[11px] text-zinc-300">
                    {JSON.stringify(result.payload, null, 2)}
                  </pre>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
