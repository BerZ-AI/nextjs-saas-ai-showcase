import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ShowcaseApp } from "@/components/ShowcaseApp";

describe("ShowcaseApp integration", () => {
  it("updates estimator when selecting a package tier", () => {
    render(<ShowcaseApp />);

    const launchpadBtn = screen.getByRole("button", {
      name: /Configure Launchpad Sprint/i,
    });
    fireEvent.click(launchpadBtn);

    expect(
      screen.getByRole("button", { name: /Selected in Estimator/i })
    ).toBeInTheDocument();
    expect(screen.getByTestId("estimate-range")).toHaveTextContent("$5,100 – $6,200");
  });

  it("switches case study view between KPIs and Architecture Flow", () => {
    render(<ShowcaseApp />);

    fireEvent.click(screen.getByRole("button", { name: /Architecture Flow/i }));
    expect(screen.getByText(/^Ingestion$/i)).toBeInTheDocument();
    expect(screen.getByText(/Next.js Upload Portal/i)).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole("button", { name: /Multi-Tenant Knowledge Graph/i })
    );
    expect(screen.getByText(/Hybrid pgvector/i)).toBeInTheDocument();
  });

  it("submits webhook brief in demo mode and reveals JSON payload", async () => {
    render(<ShowcaseApp />);

    fireEvent.change(screen.getByLabelText(/Full Name/i), {
      target: { value: "Taylor Morgan" },
    });
    fireEvent.change(screen.getByLabelText(/Work Email/i), {
      target: { value: "taylor@studio.dev" },
    });
    fireEvent.change(screen.getByLabelText(/Core Bottleneck/i), {
      target: { value: "Need an AI customer triage portal in 4 weeks." },
    });

    fireEvent.click(screen.getByRole("button", { name: /Send Brief & Quote/i }));

    await waitFor(() => {
      expect(screen.getByRole("status")).toHaveTextContent(
        /Brief Dispatched \(DEMO • HTTP 200\)/i
      );
    });

    fireEvent.click(screen.getByRole("button", { name: /Inspect JSON/i }));
    expect(screen.getByText(/"taylor@studio.dev"/)).toBeInTheDocument();
  });
});
