export type PackageTierId = "launchpad" | "growth" | "enterprise";

export type DeliverySpeed = "standard" | "accelerated";

export interface ServicePackage {
  id: PackageTierId;
  name: string;
  tagline: string;
  priceLabel: string;
  basePrice: number;
  deliveryWeeks: string;
  highlighted?: boolean;
  badge?: string;
  idealFor: string;
  deliverables: string[];
}

export interface ComparisonRow {
  feature: string;
  category: "Architecture" | "AI & Agents" | "Automation" | "Delivery";
  launchpad: string | boolean;
  growth: string | boolean;
  enterprise: string | boolean;
}

export interface EstimatorInput {
  tier: PackageTierId;
  aiWorkflows: number;
  integrations: number;
  speed: DeliverySpeed;
  hoursSavedPerWeek: number;
  hourlyRate: number;
  replacedToolSpendMonthly: number;
}

export interface EstimatorResult {
  minCost: number;
  maxCost: number;
  midpointCost: number;
  deliveryWeeks: number;
  monthlyLaborSavings: number;
  monthlyTotalSavings: number;
  annualSavings: number;
  paybackMonths: number;
  annualRoiPercent: number;
  twelveMonthNetValue: number;
}

export interface CaseStudy {
  id: string;
  clientType: string;
  title: string;
  summary: string;
  tierUsed: string;
  timeline: string;
  investment: string;
  metrics: {
    label: string;
    value: string;
    delta: string;
  }[];
  architectureNodes: {
    step: string;
    layer: string;
    detail: string;
  }[];
  stack: string[];
}

export const SERVICE_PACKAGES: ServicePackage[] = [
  {
    id: "launchpad",
    name: "Launchpad Sprint",
    tagline: "High-converting SaaS web app + core AI workflow in 3 weeks.",
    priceLabel: "$5,000",
    basePrice: 5000,
    deliveryWeeks: "2–3 Weeks",
    idealFor: "Seed startups & founders validating a flagship AI product.",
    deliverables: [
      "Next.js App Router + TypeScript + Tailwind UI",
      "1 production AI workflow (RAG or structured agent)",
      "Auth, Stripe billing & webhook event ingestion",
      "Responsive design system + Lighthouse 95+ optimization",
      "CI/CD pipeline, Playwright/Vitest smoke suite & docs",
    ],
  },
  {
    id: "growth",
    name: "AI Growth Engine",
    tagline: "Full-stack multi-tenant SaaS with autonomous AI pipelines.",
    priceLabel: "$7,500",
    basePrice: 7500,
    deliveryWeeks: "4–5 Weeks",
    highlighted: true,
    badge: "Most Popular",
    idealFor: "Scaling B2B teams automating ops & customer workflows.",
    deliverables: [
      "Everything in Launchpad + multi-tenant RBAC architecture",
      "Up to 3 chained AI agents with tool calling & evals",
      "CRM, Slack, Notion & custom REST/GraphQL webhook sync",
      "Real-time analytics dashboard & streaming AI UX",
      "Observability, rate limiting & automated regression tests",
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise Automation",
    tagline: "Bespoke internal AI platform & mission-critical orchestration.",
    priceLabel: "$10,000+",
    basePrice: 10000,
    deliveryWeeks: "6–8 Weeks",
    badge: "Full Autonomy",
    idealFor: "High-volume operations replacing manual back-office teams.",
    deliverables: [
      "Dedicated full-stack & AI systems architecture",
      "5+ orchestrated agents with human-in-the-loop approvals",
      "SOC2-ready audit logs, PII redaction & VPC deployment",
      "Custom ERP/warehouse/webhook event bus & retry queues",
      "30-day post-launch SLA, load testing & team handoff",
    ],
  },
];

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    feature: "Next.js / React Full-Stack Architecture",
    category: "Architecture",
    launchpad: true,
    growth: true,
    enterprise: true,
  },
  {
    feature: "Custom Glassmorphic Design System",
    category: "Architecture",
    launchpad: "Core UI",
    growth: "Full System",
    enterprise: "Multi-Brand",
  },
  {
    feature: "Multi-Tenant RBAC & Auth",
    category: "Architecture",
    launchpad: false,
    growth: true,
    enterprise: true,
  },
  {
    feature: "Production AI / RAG Workflows",
    category: "AI & Agents",
    launchpad: "1 Workflow",
    growth: "Up to 3",
    enterprise: "5+ Orchestrated",
  },
  {
    feature: "Structured Tool-Calling & Guardrails",
    category: "AI & Agents",
    launchpad: true,
    growth: true,
    enterprise: true,
  },
  {
    feature: "LLM Evaluation & Latency Telemetry",
    category: "AI & Agents",
    launchpad: false,
    growth: true,
    enterprise: true,
  },
  {
    feature: "Webhook & API Integrations",
    category: "Automation",
    launchpad: "Up to 2",
    growth: "Up to 6",
    enterprise: "Unlimited",
  },
  {
    feature: "Async Queue & Retry Orchestration",
    category: "Automation",
    launchpad: false,
    growth: true,
    enterprise: true,
  },
  {
    feature: "Automated Test Suite (Unit + E2E)",
    category: "Delivery",
    launchpad: "Smoke",
    growth: "Full Suite",
    enterprise: "Full + Load",
  },
  {
    feature: "Post-Launch Support & SLA",
    category: "Delivery",
    launchpad: "14 Days",
    growth: "30 Days",
    enterprise: "60 Days SLA",
  },
];

const TIER_BASE_WEEKS: Record<PackageTierId, number> = {
  launchpad: 3,
  growth: 5,
  enterprise: 7,
};

const TIER_BASE_COST: Record<PackageTierId, number> = {
  launchpad: 5000,
  growth: 7500,
  enterprise: 10000,
};

/**
 * Calculates real-time project investment range, delivery timeline, and 12-month ROI metrics.
 */
export function calculateEstimate(input: EstimatorInput): EstimatorResult {
  const baseCost = TIER_BASE_COST[input.tier];
  const aiAddon = Math.max(0, input.aiWorkflows - 1) * 900;
  const integrationAddon = Math.max(0, input.integrations - 1) * 450;
  const subtotal = baseCost + aiAddon + integrationAddon;

  const speedMultiplier = input.speed === "accelerated" ? 1.2 : 1;
  const midpointCost = Math.round((subtotal * speedMultiplier) / 100) * 100;
  const minCost = Math.round((midpointCost * 0.92) / 100) * 100;
  const maxCost = Math.round((midpointCost * 1.12) / 100) * 100;

  const baseWeeks = TIER_BASE_WEEKS[input.tier] + Math.floor(input.aiWorkflows / 3);
  const deliveryWeeks =
    input.speed === "accelerated" ? Math.max(2, Math.ceil(baseWeeks * 0.7)) : baseWeeks;

  const monthlyLaborSavings = Math.round(input.hoursSavedPerWeek * 4.33 * input.hourlyRate);
  const monthlyTotalSavings = monthlyLaborSavings + Math.max(0, input.replacedToolSpendMonthly);
  const annualSavings = monthlyTotalSavings * 12;
  const twelveMonthNetValue = annualSavings - midpointCost;
  const paybackMonths =
    monthlyTotalSavings > 0 ? Number((midpointCost / monthlyTotalSavings).toFixed(1)) : 0;
  const annualRoiPercent =
    midpointCost > 0 ? Math.round(((annualSavings - midpointCost) / midpointCost) * 100) : 0;

  return {
    minCost,
    maxCost,
    midpointCost,
    deliveryWeeks,
    monthlyLaborSavings,
    monthlyTotalSavings,
    annualSavings,
    paybackMonths,
    annualRoiPercent,
    twelveMonthNetValue,
  };
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "fintech-underwriting",
    clientType: "FinTech SaaS",
    title: "Autonomous Underwriting & Document Copilot",
    summary:
      "Replaced 45-minute manual bank-statement reviews with a deterministic extraction pipeline, RAG risk scoring, and instant Slack/CRM webhook approvals.",
    tierUsed: "AI Growth Engine ($7,500)",
    timeline: "4 Weeks",
    investment: "$7,800",
    metrics: [
      { label: "Review Time", value: "38 sec", delta: "-98.5% vs manual" },
      { label: "Monthly Ops Saved", value: "$14,200", delta: "2.1x payback in 3 wks" },
      { label: "Extraction Accuracy", value: "99.2%", delta: "Validated on 12k docs" },
    ],
    architectureNodes: [
      { step: "01", layer: "Ingestion", detail: "Next.js Upload Portal + Signed S3 Webhook" },
      { step: "02", layer: "AI Pipeline", detail: "Structured OCR + Parallel LLM Risk Scorer" },
      { step: "03", layer: "Verification", detail: "Deterministic Schema Guardrails + Audit Log" },
      { step: "04", layer: "Dispatch", detail: "HubSpot Deal Sync + Slack Approval Trigger" },
    ],
    stack: ["Next.js", "TypeScript", "OpenAI Structured Outputs", "PostgreSQL", "Webhook Bus"],
  },
  {
    id: "b2b-support-rag",
    clientType: "B2B DevTools",
    title: "Multi-Tenant Knowledge Graph & Triage Agent",
    summary:
      "Built a white-label customer portal with hybrid vector + keyword retrieval, automated Linear ticket creation, and real-time streaming citations.",
    tierUsed: "Enterprise Automation ($10,000+)",
    timeline: "6 Weeks",
    investment: "$10,500",
    metrics: [
      { label: "Ticket Deflection", value: "64%", delta: "Zero-touch resolution" },
      { label: "Median Latency", value: "410ms", delta: "Edge-cached embeddings" },
      { label: "Annualized ROI", value: "430%", delta: "$55k+ net year-1 value" },
    ],
    architectureNodes: [
      { step: "01", layer: "Edge UI", detail: "Streaming React Copilot + Tenant RBAC" },
      { step: "02", layer: "Retrieval", detail: "Hybrid pgvector + BM25 Reranking" },
      { step: "03", layer: "Tooling", detail: "Linear & GitHub Issue Auto-Triage" },
      { step: "04", layer: "Telemetry", detail: "Token Cost & Hallucination Eval Dashboard" },
    ],
    stack: ["Next.js App Router", "pgvector", "Tailwind CSS", "Linear API", "Vitest"],
  },
  {
    id: "revops-automation",
    clientType: "E-Commerce Ops",
    title: "Real-Time RevOps & Lead Qualification Engine",
    summary:
      "Unified fragmented Typeform, Stripe, and ERP webhooks into a single Next.js command center with AI lead enrichment and instant proposal generation.",
    tierUsed: "Launchpad Sprint ($5,000)",
    timeline: "2.5 Weeks",
    investment: "$5,400",
    metrics: [
      { label: "Lead Response", value: "< 12 sec", delta: "Down from 6 hours" },
      { label: "Pipeline Conversion", value: "+34%", delta: "Qualified AI briefs" },
      { label: "Manual Data Entry", value: "0 hrs/wk", delta: "100% webhook-driven" },
    ],
    architectureNodes: [
      { step: "01", layer: "Capture", detail: "Interactive Estimator + Stripe Checkout" },
      { step: "02", layer: "Enrichment", detail: "Domain Intelligence + ICP Scoring Agent" },
      { step: "03", layer: "Orchestration", detail: "Idempotent Webhook Queue + Dead-Letter" },
      { step: "04", layer: "Notification", detail: "Instant Notion Brief + Slack Alert" },
    ],
    stack: ["Next.js", "TypeScript", "Stripe Webhooks", "Vercel Edge", "REST API"],
  },
];
