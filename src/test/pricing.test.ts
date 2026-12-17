import { describe, expect, it, vi } from "vitest";
import { calculateEstimate } from "@/lib/pricing";
import {
  buildWebhookPayload,
  dispatchWebhook,
  isValidWebhookUrl,
} from "@/lib/webhook";

describe("calculateEstimate", () => {
  it("computes accurate baseline estimate and ROI for Launchpad Sprint", () => {
    const result = calculateEstimate({
      tier: "launchpad",
      aiWorkflows: 1,
      integrations: 1,
      speed: "standard",
      hoursSavedPerWeek: 20,
      hourlyRate: 50,
      replacedToolSpendMonthly: 200,
    });

    expect(result.midpointCost).toBe(5000);
    expect(result.minCost).toBe(4600);
    expect(result.maxCost).toBe(5600);
    expect(result.deliveryWeeks).toBe(3);
    expect(result.monthlyLaborSavings).toBe(4330);
    expect(result.monthlyTotalSavings).toBe(4530);
    expect(result.paybackMonths).toBe(1.1);
    expect(result.annualRoiPercent).toBeGreaterThan(900);
  });

  it("applies accelerated speed multiplier and reduces delivery weeks", () => {
    const standard = calculateEstimate({
      tier: "growth",
      aiWorkflows: 3,
      integrations: 4,
      speed: "standard",
      hoursSavedPerWeek: 25,
      hourlyRate: 75,
      replacedToolSpendMonthly: 400,
    });

    const accelerated = calculateEstimate({
      tier: "growth",
      aiWorkflows: 3,
      integrations: 4,
      speed: "accelerated",
      hoursSavedPerWeek: 25,
      hourlyRate: 75,
      replacedToolSpendMonthly: 400,
    });

    expect(accelerated.midpointCost).toBeGreaterThan(standard.midpointCost);
    expect(accelerated.deliveryWeeks).toBeLessThan(standard.deliveryWeeks);
  });
});

describe("webhook utilities", () => {
  const sampleInput = {
    tier: "growth" as const,
    aiWorkflows: 2,
    integrations: 3,
    speed: "standard" as const,
    hoursSavedPerWeek: 20,
    hourlyRate: 80,
    replacedToolSpendMonthly: 300,
  };
  const sampleResult = calculateEstimate(sampleInput);
  const samplePayload = buildWebhookPayload(
    {
      name: "Jordan Lee",
      email: "jordan@acme.io",
      company: "Acme AI",
      projectNotes: "Automate onboarding and support triage",
    },
    sampleInput,
    sampleResult
  );

  it("validates http/https webhook URLs", () => {
    expect(isValidWebhookUrl("https://hooks.example.com/123")).toBe(true);
    expect(isValidWebhookUrl("http://localhost:3000/webhook")).toBe(true);
    expect(isValidWebhookUrl("ftp://invalid.com")).toBe(false);
    expect(isValidWebhookUrl("not-a-url")).toBe(false);
  });

  it("dispatches in demo mode when URL is empty", async () => {
    const res = await dispatchWebhook({ url: "" }, samplePayload);
    expect(res.ok).toBe(true);
    expect(res.mode).toBe("demo");
    expect(res.statusCode).toBe(200);
    expect(res.payload.contact.email).toBe("jordan@acme.io");
  });

  it("sends live POST request with auth header when URL is configured", async () => {
    const mockFetch = vi.fn().mockResolvedValue({
      ok: true,
      status: 202,
    });

    const res = await dispatchWebhook(
      { url: "https://hooks.example.com/intake", authHeader: "Bearer secret" },
      samplePayload,
      mockFetch as unknown as typeof fetch
    );

    expect(mockFetch).toHaveBeenCalledTimes(1);
    expect(mockFetch).toHaveBeenCalledWith(
      "https://hooks.example.com/intake",
      expect.objectContaining({
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer secret",
        },
      })
    );
    expect(res.ok).toBe(true);
    expect(res.mode).toBe("live");
    expect(res.statusCode).toBe(202);
  });
});
