import type { EstimatorInput, EstimatorResult } from "./pricing";

export interface ContactSubmission {
  name: string;
  email: string;
  company: string;
  projectNotes: string;
}

export interface WebhookConfig {
  url: string;
  authHeader?: string;
}

export interface WebhookPayload {
  event: "agency_lead_submitted";
  timestamp: string;
  source: string;
  contact: ContactSubmission;
  estimator: {
    input: EstimatorInput;
    result: EstimatorResult;
  };
}

export interface WebhookDispatchResult {
  ok: boolean;
  mode: "live" | "demo";
  statusCode: number;
  message: string;
  payload: WebhookPayload;
}

export function isValidWebhookUrl(rawUrl: string): boolean {
  const trimmed = rawUrl.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export function buildWebhookPayload(
  contact: ContactSubmission,
  input: EstimatorInput,
  result: EstimatorResult,
  source = "nextjs-saas-ai-showcase"
): WebhookPayload {
  return {
    event: "agency_lead_submitted",
    timestamp: new Date().toISOString(),
    source,
    contact,
    estimator: {
      input,
      result,
    },
  };
}

/**
 * Dispatches a lead + quote payload to the configured webhook URL.
 * Falls back to a deterministic simulated delivery in demo mode when no URL is set.
 */
export async function dispatchWebhook(
  config: WebhookConfig,
  payload: WebhookPayload,
  fetchImpl: typeof fetch = fetch
): Promise<WebhookDispatchResult> {
  const trimmedUrl = config.url.trim();

  if (!trimmedUrl) {
    return {
      ok: true,
      mode: "demo",
      statusCode: 200,
      message:
        "Demo mode: Payload validated and serialized locally. Add a webhook URL above to send live POST requests.",
      payload,
    };
  }

  if (!isValidWebhookUrl(trimmedUrl)) {
    return {
      ok: false,
      mode: "live",
      statusCode: 400,
      message: "Invalid webhook URL. Please provide an http:// or https:// endpoint.",
      payload,
    };
  }

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };

  if (config.authHeader?.trim()) {
    headers["Authorization"] = config.authHeader.trim();
  }

  try {
    const response = await fetchImpl(trimmedUrl, {
      method: "POST",
      headers,
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      return {
        ok: false,
        mode: "live",
        statusCode: response.status,
        message: `Webhook endpoint returned HTTP ${response.status}.`,
        payload,
      };
    }

    return {
      ok: true,
      mode: "live",
      statusCode: response.status,
      message: `Delivered to webhook (HTTP ${response.status}).`,
      payload,
    };
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : "Network error";
    return {
      ok: false,
      mode: "live",
      statusCode: 0,
      message: `Webhook request failed: ${errorMessage}`,
      payload,
    };
  }
}
